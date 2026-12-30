import { SqlMcqItem, SqlMcqKind, SQL_MCQS_PART1 } from './sqlMcqsPart1';
import { SQL_MCQS_PART2 } from './sqlMcqsPart2';
import { SQL_MCQS_PART3 } from './sqlMcqsPart3';

export type { SqlMcqItem, SqlMcqKind };

export const SQL_MCQS_300: SqlMcqItem[] = [
  ...SQL_MCQS_PART1,
  ...SQL_MCQS_PART2,
  ...SQL_MCQS_PART3,
];
