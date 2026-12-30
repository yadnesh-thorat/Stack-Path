import { SqlMcqItem, SqlMcqKind, SQL_MCQS_PART1 } from './sqlMcqsPart1';
import { SQL_MCQS_PART2 } from './sqlMcqsPart2';
import { SQL_MCQS_PART3 } from './sqlMcqsPart3';
import { SQL_MCQS_PART4 } from './sqlMcqsPart4';
import { SQL_MCQS_PART5 } from './sqlMcqsPart5';

export type { SqlMcqItem, SqlMcqKind };

export const SQL_MCQS_300: SqlMcqItem[] = [
  ...SQL_MCQS_PART1,
  ...SQL_MCQS_PART2,
  ...SQL_MCQS_PART3,
  ...SQL_MCQS_PART4,
  ...SQL_MCQS_PART5,
];
