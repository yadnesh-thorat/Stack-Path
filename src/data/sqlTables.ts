export type SqlCell = string | number | null;

export interface SqlTableDef {
  name: string;
  cols: string[];
  rows: SqlCell[][];
}

export const SQL_TABLES: Record<string, SqlTableDef> = {
  employees: {
    name: 'Employees',
    cols: ['id', 'name', 'email', 'dept_id', 'salary', 'manager_id', 'hire_date'],
    rows: [
      [1, 'Alice', 'alice@co.io', 1, 95000, null, '2022-01-10'],
      [2, 'Bob', 'bob@co.io', 1, 82000, 1, '2022-05-15'],
      [3, 'Charlie', 'charlie@co.io', 3, 72000, 1, '2023-02-01'],
      [4, 'Diana', 'diana@co.io', 2, 61000, 3, '2023-07-20'],
      [5, 'Evan', 'evan@co.io', 3, 55000, 3, '2024-01-05'],
    ],
  },
  departments: {
    name: 'Departments',
    cols: ['id', 'dept_name'],
    rows: [
      [1, 'Engineering'],
      [2, 'Sales'],
      [3, 'Product'],
      [4, 'Design'],
    ],
  },
  customers: {
    name: 'Customers',
    cols: ['id', 'name'],
    rows: [
      [1, 'Acme'],
      [2, 'Beta'],
      [3, 'Gamma'],
    ],
  },
  orders: {
    name: 'Orders',
    cols: ['id', 'customer_id', 'product_id', 'order_date', 'amount'],
    rows: [
      [101, 1, 1, '2026-01-05', 1200],
      [102, 1, 2, '2026-01-06', 45],
      [103, 2, 1, '2026-01-10', 1200],
      [104, 2, 3, '2026-02-01', 150],
    ],
  },
  products: {
    name: 'Products',
    cols: ['id', 'product_name'],
    rows: [
      [1, 'Laptop'],
      [2, 'Mouse'],
      [3, 'Keyboard'],
    ],
  },
  sizes: {
    name: 'Sizes',
    cols: ['size'],
    rows: [['S'], ['M'], ['L']],
  },
  colors: {
    name: 'Colors',
    cols: ['color'],
    rows: [['Red'], ['Blue']],
  },
  logins: {
    name: 'Logins',
    cols: ['user_id', 'login_date'],
    rows: [
      [1, '2026-01-01'],
      [1, '2026-01-02'],
      [1, '2026-01-03'],
      [2, '2026-01-05'],
    ],
  },
};

export interface ParsedTableRef {
  tableKey: string;
  tableName: string;
  alias: string;
  joinType?: 'FROM' | 'INNER' | 'LEFT' | 'RIGHT' | 'FULL' | 'CROSS';
  onClause?: string;
}

const RESERVED_ALIAS_WORDS = new Set([
  'on',
  'where',
  'group',
  'order',
  'having',
  'limit',
  'offset',
  'inner',
  'left',
  'right',
  'full',
  'outer',
  'cross',
  'join',
  'union',
  'set',
]);

/**
 * Extracts all tables referenced in FROM / JOIN clauses (preserving duplicates for self-joins!).
 */
export function extractReferencedTables(sql: string): ParsedTableRef[] {
  if (!sql) return [];
  const cleaned = sql.replace(/--.*$/gm, '').replace(/\s+/g, ' ').trim().replace(/;$/, '');
  const refs: ParsedTableRef[] = [];

  // Match FROM <table> [alias]
  const fromMatch = cleaned.match(/\bFROM\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+(?:AS\s+)?([A-Za-z_][A-Za-z0-9_]*))?/i);
  if (fromMatch) {
    const rawTable = fromMatch[1];
    const maybeAlias = fromMatch[2];
    const alias =
      maybeAlias && !RESERVED_ALIAS_WORDS.has(maybeAlias.toLowerCase()) ? maybeAlias : rawTable;
    const def = SQL_TABLES[rawTable.toLowerCase()];
    if (def) {
      refs.push({
        tableKey: rawTable.toLowerCase(),
        tableName: def.name,
        alias,
        joinType: 'FROM',
      });
    }
  }

  // Match every [INNER|LEFT|RIGHT|FULL [OUTER]|CROSS] JOIN <table> [alias] [ON ...]
  const joinRegex =
    /\b(INNER|LEFT(?:\s+OUTER)?|RIGHT(?:\s+OUTER)?|FULL(?:\s+OUTER)?|CROSS)?\s*JOIN\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+(?:AS\s+)?([A-Za-z_][A-Za-z0-9_]*))?(?:\s+ON\s+(.+?))?(?=\s+(?:INNER|LEFT|RIGHT|FULL|CROSS)?\s*JOIN\b|\s+WHERE\b|\s+GROUP\s+BY\b|\s+HAVING\b|\s+ORDER\s+BY\b|\s+LIMIT\b|\s+UNION\b|$)/gi;

  let m: RegExpExecArray | null;
  while ((m = joinRegex.exec(cleaned)) !== null) {
    const rawType = (m[1] || 'INNER').toUpperCase();
    let joinType: ParsedTableRef['joinType'] = 'INNER';
    if (rawType.startsWith('LEFT')) joinType = 'LEFT';
    else if (rawType.startsWith('RIGHT')) joinType = 'RIGHT';
    else if (rawType.startsWith('FULL')) joinType = 'FULL';
    else if (rawType.startsWith('CROSS')) joinType = 'CROSS';

    const rawTable = m[2];
    const maybeAlias = m[3];
    const alias =
      maybeAlias && !RESERVED_ALIAS_WORDS.has(maybeAlias.toLowerCase()) ? maybeAlias : rawTable;
    const onClause = m[4]?.trim();
    const def = SQL_TABLES[rawTable.toLowerCase()];
    if (def) {
      refs.push({
        tableKey: rawTable.toLowerCase(),
        tableName: def.name,
        alias,
        joinType,
        onClause,
      });
    }
  }

  return refs;
}

export function getTableByName(name: string): SqlTableDef | undefined {
  return SQL_TABLES[name.toLowerCase()];
}
