import { SQL_TABLES, SqlCell, SqlTableDef, extractReferencedTables } from '../data/sqlTables';
import { SqlQuestion } from '../data/sqlQuestions';

export interface SqlResult {
  cols: string[];
  rows: (string | number)[][];
  note?: string;
  isErr?: boolean;
  isFallback?: boolean;
}

type RowObj = Record<string, SqlCell>;

function formatCell(val: SqlCell): string | number {
  if (val === null || val === undefined || val === '') return 'NULL';
  return val;
}

function isNullish(val: SqlCell | undefined): boolean {
  return val === null || val === undefined || val === '' || String(val).toUpperCase() === 'NULL';
}

function parseSqlLiteral(raw: string): SqlCell {
  const t = raw.trim();
  if (/^null$/i.test(t)) return null;
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  const n = Number(t);
  return Number.isNaN(n) ? t : n;
}

function splitTopLevelCommas(str: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let cur = '';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      cur += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function makeRowObj(def: SqlTableDef, alias: string, row: SqlCell[]): RowObj {
  const obj: RowObj = {};
  const aLow = alias.toLowerCase();
  def.cols.forEach((col, i) => {
    const cLow = col.toLowerCase();
    const val = row[i] === '' ? null : row[i];
    obj[`${aLow}.${cLow}`] = val;
    if (!(cLow in obj)) {
      obj[cLow] = val;
    }
  });
  return obj;
}

function makeNullRowObj(def: SqlTableDef, alias: string): RowObj {
  return makeRowObj(
    def,
    alias,
    def.cols.map(() => null)
  );
}

function mergeRows(left: RowObj, right: RowObj): RowObj {
  const merged: RowObj = { ...left };
  for (const [k, v] of Object.entries(right)) {
    if (k.includes('.')) {
      merged[k] = v;
    } else if (!(k in merged)) {
      merged[k] = v;
    }
  }
  return merged;
}

function resolveColValue(row: RowObj, ref: string): SqlCell | undefined {
  const trimmed = ref.trim();
  const low = trimmed.toLowerCase();
  if (low in row) return row[low];
  // Check unqualified match if prefixed wasn't found
  if (!low.includes('.')) {
    const suffix = '.' + low;
    const hit = Object.keys(row).find((k) => k.endsWith(suffix));
    if (hit) return row[hit];
  }
  return undefined;
}

function hasCol(row: RowObj, ref: string): boolean {
  const low = ref.trim().toLowerCase();
  if (low in row) return true;
  if (!low.includes('.')) {
    const suffix = '.' + low;
    return Object.keys(row).some((k) => k.endsWith(suffix));
  }
  return false;
}

function compareValues(a: SqlCell | undefined, b: SqlCell | undefined, op: string): boolean {
  if (isNullish(a) || isNullish(b)) return false;
  const na = Number(a);
  const nb = Number(b);
  const bothNum =
    !Number.isNaN(na) &&
    !Number.isNaN(nb) &&
    String(a).trim() !== '' &&
    String(b).trim() !== '';
  const left = bothNum ? na : String(a).toLowerCase();
  const right = bothNum ? nb : String(b).toLowerCase();
  if (op === '=') return left === right;
  if (op === '!=' || op === '<>') return left !== right;
  if (op === '>') return left > right;
  if (op === '<') return left < right;
  if (op === '>=') return left >= right;
  if (op === '<=') return left <= right;
  return false;
}

function evalSimpleCondition(cond: string, row: RowObj): boolean {
  const c = cond.trim();
  if (!c) return true;

  // Strip wrapping parens if balanced
  if (c.startsWith('(') && c.endsWith(')')) {
    let depth = 0;
    let wrapsAll = true;
    for (let i = 0; i < c.length - 1; i++) {
      if (c[i] === '(') depth++;
      if (c[i] === ')') depth--;
      if (depth === 0) {
        wrapsAll = false;
        break;
      }
    }
    if (wrapsAll) return evalCondition(c.slice(1, -1), row);
  }

  // IS [NOT] NULL
  const isNullMatch = c.match(/^([A-Za-z_][A-Za-z0-9_.]*)\s+IS\s+(NOT\s+)?NULL$/i);
  if (isNullMatch) {
    const val = resolveColValue(row, isNullMatch[1]);
    const isN = isNullish(val);
    return isNullMatch[2] ? !isN : isN;
  }

  // [NOT] BETWEEN
  const betweenMatch = c.match(/^([A-Za-z_][A-Za-z0-9_.]*)\s+(NOT\s+)?BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
  if (betweenMatch) {
    const v = Number(resolveColValue(row, betweenMatch[1]));
    const lo = Number(parseSqlLiteral(betweenMatch[3]));
    const hi = Number(parseSqlLiteral(betweenMatch[4]));
    const ok = !Number.isNaN(v) && v >= lo && v <= hi;
    return betweenMatch[2] ? !ok : ok;
  }

  // [NOT] IN (...)
  const inMatch = c.match(/^([A-Za-z_][A-Za-z0-9_.]*)\s+(NOT\s+)?IN\s*\((.+)\)$/i);
  if (inMatch) {
    const val = resolveColValue(row, inMatch[1]);
    const list = splitTopLevelCommas(inMatch[3]).map((s) =>
      String(parseSqlLiteral(s) ?? '').toLowerCase()
    );
    const ok = !isNullish(val) && list.includes(String(val).toLowerCase());
    return inMatch[2] ? !ok : ok;
  }

  // [NOT] LIKE '...'
  const likeMatch = c.match(/^([A-Za-z_][A-Za-z0-9_.]*)\s+(NOT\s+)?LIKE\s+['"](.*)['"]$/i);
  if (likeMatch) {
    const val = resolveColValue(row, likeMatch[1]);
    const pattern = '^' + likeMatch[3].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$';
    const ok = !isNullish(val) && new RegExp(pattern, 'i').test(String(val));
    return likeMatch[2] ? !ok : ok;
  }

  // Binary comparison: col/expr OP col/literal
  const cmpMatch = c.match(/^([A-Za-z_][A-Za-z0-9_.]*)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (cmpMatch) {
    const leftVal = resolveColValue(row, cmpMatch[1]);
    const op = cmpMatch[2];
    const rhsRaw = cmpMatch[3].trim();
    const isQuoted =
      (rhsRaw.startsWith("'") && rhsRaw.endsWith("'")) ||
      (rhsRaw.startsWith('"') && rhsRaw.endsWith('"'));
    const rightVal =
      !isQuoted && /^[A-Za-z_][A-Za-z0-9_.]*$/.test(rhsRaw) && hasCol(row, rhsRaw)
        ? resolveColValue(row, rhsRaw)
        : parseSqlLiteral(rhsRaw);
    return compareValues(leftVal, rightVal, op);
  }

  return true;
}

function evalCondition(expr: string, row: RowObj): boolean {
  const e = expr.trim();
  if (!e) return true;
  // Split on top-level OR (ignoring BETWEEN ... AND ... by protecting AND)
  const orParts = e.split(/\s+OR\s+/i);
  if (orParts.length > 1) {
    return orParts.some((p) => evalCondition(p, row));
  }
  // Split on AND while keeping BETWEEN x AND y intact
  const tokens = e.split(/\s+AND\s+/i);
  const clauses: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    if (/\bBETWEEN\s+\S+$/i.test(tokens[i]) && i + 1 < tokens.length) {
      clauses.push(`${tokens[i]} AND ${tokens[i + 1]}`);
      i++;
    } else {
      clauses.push(tokens[i]);
    }
  }
  return clauses.every((cl) => evalSimpleCondition(cl, row));
}

function evalAggregate(expr: string, rows: RowObj[]): SqlCell {
  const m = expr.trim().match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(DISTINCT\s+)?(.+?)\s*\)$/i);
  if (!m) return null;
  const fn = m[1].toUpperCase();
  const isDistinct = Boolean(m[2]);
  const arg = m[3].trim();

  if (fn === 'COUNT') {
    if (arg === '*') return rows.length;
    const vals = rows
      .map((r) => resolveColValue(r, arg))
      .filter((v): v is string | number => !isNullish(v));
    if (isDistinct) return new Set(vals.map((v) => String(v))).size;
    return vals.length;
  }

  let vals = rows
    .map((r) => resolveColValue(r, arg))
    .filter((v): v is string | number => !isNullish(v))
    .map((v) => Number(v))
    .filter((n) => !Number.isNaN(n));
  if (isDistinct) vals = Array.from(new Set(vals));
  if (vals.length === 0) return null;
  if (fn === 'SUM') return Number(vals.reduce((a, b) => a + b, 0).toFixed(2));
  if (fn === 'AVG') return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
  if (fn === 'MIN') return Math.min(...vals);
  if (fn === 'MAX') return Math.max(...vals);
  return null;
}

function evalRowExpr(expr: string, row: RowObj): SqlCell {
  const t = expr.trim();
  // COALESCE(a, b, ...)
  const coalMatch = t.match(/^COALESCE\s*\((.+)\)$/i);
  if (coalMatch) {
    const args = splitTopLevelCommas(coalMatch[1]);
    for (const a of args) {
      const isLit =
        (a.startsWith("'") && a.endsWith("'")) ||
        (a.startsWith('"') && a.endsWith('"')) ||
        /^-?\d+(\.\d+)?$/.test(a);
      const val = isLit ? parseSqlLiteral(a) : resolveColValue(row, a);
      if (!isNullish(val)) return val ?? null;
    }
    return null;
  }
  const lit =
    (t.startsWith("'") && t.endsWith("'")) ||
    (t.startsWith('"') && t.endsWith('"')) ||
    /^-?\d+(\.\d+)?$/.test(t);
  if (lit) return parseSqlLiteral(t);
  const v = resolveColValue(row, t);
  return v === undefined ? null : v;
}

function parseSelectItem(raw: string): { expr: string; alias: string; isAgg: boolean } {
  const t = raw.trim();
  const asMatch = t.match(/^(.+?)\s+AS\s+([A-Za-z_][A-Za-z0-9_]*)$/i);
  const expr = asMatch ? asMatch[1].trim() : t;
  const fallbackAlias = expr.includes('.') && !expr.includes('(') ? expr.split('.')[1] : expr;
  const alias = asMatch ? asMatch[2].trim() : fallbackAlias;
  const isAgg = /^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(expr);
  return { expr, alias, isAgg };
}

function evalHavingCondition(cond: string, groupRows: RowObj[], aliasMap: Record<string, SqlCell>): boolean {
  const m = cond.trim().match(/^(.+?)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (!m) return true;
  const lhsRaw = m[1].trim();
  const op = m[2];
  const rhs = parseSqlLiteral(m[3]);
  let lhsVal: SqlCell = null;
  if (/^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(lhsRaw)) {
    lhsVal = evalAggregate(lhsRaw, groupRows);
  } else if (lhsRaw.toLowerCase() in aliasMap) {
    lhsVal = aliasMap[lhsRaw.toLowerCase()];
  } else if (groupRows[0]) {
    lhsVal = resolveColValue(groupRows[0], lhsRaw) ?? null;
  }
  return compareValues(lhsVal, rhs, op);
}

/**
 * Executes a SQL query live against the in-browser SQL_TABLES dataset.
 * Supports SELECT, DISTINCT, aliases, INNER/LEFT/RIGHT/FULL OUTER/CROSS/Self/Multi-table JOINs,
 * WHERE (AND/OR, IS NULL, IN, BETWEEN, LIKE), GROUP BY, HAVING, aggregates, COALESCE, ORDER BY, LIMIT/OFFSET.
 */
export function executeSqlInBrowser(sql: string, question: SqlQuestion): SqlResult {
  const cleaned = sql.replace(/--.*$/gm, '').replace(/\s+/g, ' ').trim().replace(/;$/, '');
  if (!cleaned) {
    return { cols: [], rows: [], note: 'Write a SQL query above and click Run SQL.', isErr: true };
  }

  const firstStep = question.steps[0];
  const lastStep = question.steps[question.steps.length - 1];

  // If the query uses CTEs (WITH), Window functions (OVER), UNION, or DELETE/INSERT/UPDATE:
  // show verified expected output if it matches the starter query, otherwise explain clearly.
  const isAdvancedUnmodeled = /^\s*(WITH|DELETE|UPDATE|INSERT|CREATE|ALTER|DROP)\b|\b(OVER\s*\(|UNION\b|INTERVAL\b)/i.test(cleaned);
  if (isAdvancedUnmodeled) {
    const starterClean = (question.sql || '').replace(/--.*$/gm, '').replace(/\s+/g, ' ').trim().replace(/;$/, '');
    if (lastStep?.resultCols && cleaned.toLowerCase() === starterClean.toLowerCase()) {
      return {
        cols: lastStep.resultCols,
        rows: lastStep.resultRows || [],
        note: 'Verified dataset output (CTE / Window / DML query). Try editing SELECT, WHERE, JOIN, GROUP BY, ORDER BY, or LIMIT queries to run live!',
        isFallback: true,
      };
    }
    return {
      cols: lastStep?.resultCols || [],
      rows: lastStep?.resultRows || [],
      note: 'CTEs / Window functions / DML run in verified preview mode. For live execution, write a SELECT / JOIN / GROUP BY / ORDER BY query.',
      isFallback: true,
    };
  }

  // Parse SELECT ... FROM ... [JOIN ...] [WHERE ...] [GROUP BY ...] [HAVING ...] [ORDER BY ...] [LIMIT n [OFFSET m]]
  const selectMatch = cleaned.match(/^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+(.+)$/i);
  if (!selectMatch) {
    return {
      cols: [],
      rows: [],
      note: 'Syntax error: query must start with SELECT <columns> FROM <table>.',
      isErr: true,
    };
  }

  const isDistinct = Boolean(selectMatch[1]);
  const selectClause = selectMatch[2].trim();
  const rest = selectMatch[3].trim();

  // Extract trailing LIMIT / OFFSET
  let limitNum: number | null = null;
  let offsetNum = 0;
  let body = rest;
  const limitMatch = body.match(/\s+LIMIT\s+(\d+)(?:\s+OFFSET\s+(\d+))?$/i);
  if (limitMatch) {
    limitNum = parseInt(limitMatch[1], 10);
    offsetNum = limitMatch[2] ? parseInt(limitMatch[2], 10) : 0;
    body = body.slice(0, limitMatch.index).trim();
  }

  // Extract ORDER BY
  let orderClause: string | null = null;
  const orderMatch = body.match(/\s+ORDER\s+BY\s+(.+)$/i);
  if (orderMatch) {
    orderClause = orderMatch[1].trim();
    body = body.slice(0, orderMatch.index).trim();
  }

  // Extract HAVING
  let havingClause: string | null = null;
  const havingMatch = body.match(/\s+HAVING\s+(.+)$/i);
  if (havingMatch) {
    havingClause = havingMatch[1].trim();
    body = body.slice(0, havingMatch.index).trim();
  }

  // Extract GROUP BY
  let groupClause: string | null = null;
  const groupMatch = body.match(/\s+GROUP\s+BY\s+(.+)$/i);
  if (groupMatch) {
    groupClause = groupMatch[1].trim();
    body = body.slice(0, groupMatch.index).trim();
  }

  // Extract WHERE
  let whereClause: string | null = null;
  const whereMatch = body.match(/\s+WHERE\s+(.+)$/i);
  if (whereMatch) {
    whereClause = whereMatch[1].trim();
    body = body.slice(0, whereMatch.index).trim();
  }

  // Parse FROM + JOIN tables
  const refs = extractReferencedTables('SELECT * FROM ' + body);
  if (refs.length === 0) {
    const rawTable = body.split(/\s+/)[0];
    const available = Object.values(SQL_TABLES)
      .map((t) => t.name)
      .join(', ');
    return {
      cols: [],
      rows: [],
      note: `Unknown table "${rawTable}". Available tables: ${available}.`,
      isErr: true,
    };
  }

  // Build base rows from FROM table
  const baseRef = refs[0];
  const baseDef = SQL_TABLES[baseRef.tableKey];
  // Remember ordered list of columns for SELECT *
  let orderedCols: { key: string; display: string }[] = baseDef.cols.map((c) => ({
    key: `${baseRef.alias.toLowerCase()}.${c.toLowerCase()}`,
    display: c,
  }));
  let workingRows: RowObj[] = baseDef.rows.map((r) => makeRowObj(baseDef, baseRef.alias, r));

  // Execute each JOIN step live!
  for (let i = 1; i < refs.length; i++) {
    const jRef = refs[i];
    const jDef = SQL_TABLES[jRef.tableKey];
    const rightRows = jDef.rows.map((r) => makeRowObj(jDef, jRef.alias, r));
    const rightNull = makeNullRowObj(jDef, jRef.alias);
    const leftNull: RowObj = {};
    for (const oc of orderedCols) leftNull[oc.key] = null;
    if (workingRows[0]) {
      for (const k of Object.keys(workingRows[0])) leftNull[k] = null;
    }

    const jType = jRef.joinType || 'INNER';
    const nextRows: RowObj[] = [];
    const matchedRightIdxs = new Set<number>();

    if (jType === 'CROSS') {
      for (const lr of workingRows) {
        for (const rr of rightRows) {
          nextRows.push(mergeRows(lr, rr));
        }
      }
    } else {
      for (const lr of workingRows) {
        let matched = false;
        rightRows.forEach((rr, ri) => {
          const combined = mergeRows(lr, rr);
          const ok = !jRef.onClause || evalCondition(jRef.onClause, combined);
          if (ok) {
            matched = true;
            matchedRightIdxs.add(ri);
            nextRows.push(combined);
          }
        });
        if (!matched && (jType === 'LEFT' || jType === 'FULL')) {
          nextRows.push(mergeRows(lr, rightNull));
        }
      }
      if (jType === 'RIGHT' || jType === 'FULL') {
        rightRows.forEach((rr, ri) => {
          if (!matchedRightIdxs.has(ri)) {
            nextRows.push(mergeRows(leftNull, rr));
          }
        });
      }
    }

    workingRows = nextRows;
    orderedCols = [
      ...orderedCols,
      ...jDef.cols.map((c) => ({
        key: `${jRef.alias.toLowerCase()}.${c.toLowerCase()}`,
        display: c,
      })),
    ];
  }

  // WHERE filter
  if (whereClause) {
    workingRows = workingRows.filter((row) => evalCondition(whereClause!, row));
  }

  // Determine SELECT items
  const isStar = selectClause === '*';
  const selectItems = isStar ? [] : splitTopLevelCommas(selectClause).map(parseSelectItem);
  const hasAnyAgg = selectItems.some((it) => it.isAgg);

  // Build grouped or flat result rows with alias map for ORDER BY
  let outCols: string[] = [];
  let projected: { display: (string | number)[]; rawMap: Record<string, SqlCell> }[] = [];

  if (groupClause || hasAnyAgg) {
    const groupCols = groupClause ? splitTopLevelCommas(groupClause) : [];
    const groups = new Map<string, RowObj[]>();
    if (groupCols.length === 0) {
      groups.set('__ALL__', workingRows);
    } else {
      for (const r of workingRows) {
        const key = JSON.stringify(groupCols.map((gc) => resolveColValue(r, gc) ?? null));
        const arr = groups.get(key) || [];
        arr.push(r);
        groups.set(key, arr);
      }
    }

    outCols = selectItems.map((it) => it.alias);
    for (const gRows of groups.values()) {
      const sample = gRows[0] || {};
      const aliasMap: Record<string, SqlCell> = {};
      const display: (string | number)[] = selectItems.map((it) => {
        const val = it.isAgg ? evalAggregate(it.expr, gRows) : evalRowExpr(it.expr, sample);
        aliasMap[it.alias.toLowerCase()] = val;
        aliasMap[it.expr.toLowerCase()] = val;
        return formatCell(val);
      });
      if (havingClause && !evalHavingCondition(havingClause, gRows, aliasMap)) {
        continue;
      }
      projected.push({ display, rawMap: aliasMap });
    }
  } else if (isStar) {
    outCols = orderedCols.map((c) => c.display);
    projected = workingRows.map((r) => {
      const rawMap: Record<string, SqlCell> = { ...r };
      const display = orderedCols.map((c) => formatCell(r[c.key] ?? null));
      return { display, rawMap };
    });
  } else {
    // Validate simple column references exist on at least the table schema
    const schemaRow =
      workingRows[0] ||
      makeRowObj(baseDef, baseRef.alias, baseDef.cols.map(() => null));
    for (const it of selectItems) {
      const isSimpleRef = /^[A-Za-z_][A-Za-z0-9_.]*$/.test(it.expr);
      if (isSimpleRef && !hasCol(schemaRow, it.expr)) {
        // Fallback hint when question uses different column names (e.g. Q76)
        const starterNote = firstStep
          ? ` Available columns: ${orderedCols.map((c) => c.key).slice(0, 8).join(', ')}${orderedCols.length > 8 ? '...' : ''}`
          : '';
        return {
          cols: [],
          rows: [],
          note: `Unknown column "${it.expr}".${starterNote}`,
          isErr: true,
        };
      }
    }
    outCols = selectItems.map((it) => it.alias);
    projected = workingRows.map((r) => {
      const rawMap: Record<string, SqlCell> = { ...r };
      const display = selectItems.map((it) => {
        const val = evalRowExpr(it.expr, r);
        rawMap[it.alias.toLowerCase()] = val;
        rawMap[it.expr.toLowerCase()] = val;
        return formatCell(val);
      });
      return { display, rawMap };
    });
  }

  // ORDER BY
  if (orderClause) {
    const specs = splitTopLevelCommas(orderClause).map((s) => {
      const parts = s.trim().split(/\s+/);
      return { col: parts[0], desc: /^DESC$/i.test(parts[1] || '') };
    });
    projected.sort((a, b) => {
      for (const sp of specs) {
        const av = a.rawMap[sp.col.toLowerCase()] ?? resolveColValue(a.rawMap, sp.col);
        const bv = b.rawMap[sp.col.toLowerCase()] ?? resolveColValue(b.rawMap, sp.col);
        const na = Number(av);
        const nb = Number(bv);
        let cmp = 0;
        if (isNullish(av) && isNullish(bv)) cmp = 0;
        else if (isNullish(av)) cmp = 1;
        else if (isNullish(bv)) cmp = -1;
        else if (!Number.isNaN(na) && !Number.isNaN(nb)) cmp = na - nb;
        else cmp = String(av).localeCompare(String(bv));
        if (cmp !== 0) return sp.desc ? -cmp : cmp;
      }
      return 0;
    });
  }

  let outRows = projected.map((p) => p.display);

  // DISTINCT
  if (isDistinct) {
    const seen = new Set<string>();
    outRows = outRows.filter((r) => {
      const k = JSON.stringify(r);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  // LIMIT / OFFSET
  if (limitNum !== null && !Number.isNaN(limitNum)) {
    outRows = outRows.slice(offsetNum, offsetNum + limitNum);
  }

  const joinedLabel = refs.length > 1 ? ` · ${refs.length} tables joined` : '';
  return {
    cols: outCols,
    rows: outRows,
    note: `Executed live${joinedLabel} · ${outRows.length} row${outRows.length === 1 ? '' : 's'} returned`,
  };
}
