'use server';

import { prisma } from '../lib/prisma';

export type SqlQueryState = {
  columns: string[];
  rows: Record<string, unknown>[];
  error: string | null;
};

let history:string[] = [];

export async function executeSqlAction(_: SqlQueryState | undefined, formData: FormData): Promise<SqlQueryState> {
  const sql = String(formData.get('sql') ?? '').trim();
  history.push(sql);

  if (!sql) {
    return { columns: [], rows: [], error: 'Bitte gib einen SQL-Befehl ein.' };
  }

  const normalizedSql = sql.replace(/;\s*$/, '');

  const sqlCommand = normalizedSql.trimStart().toUpperCase();
  const allowedPrefixes = [
    'SELECT', 'WITH', 'PRAGMA', 'SHOW'
  ];

  if (!allowedPrefixes.some((prefix) => sqlCommand.startsWith(prefix))) {
    return {
      columns: [],
      rows: [],
      error: 'Dieser SQL-Befehl ist nicht erlaubt.',
    };
  }

  try {
    const rows = await prisma.$queryRawUnsafe<Record<string, unknown>[]>(normalizedSql);
    const columns = rows && rows.length > 0 ? Object.keys(rows[0]) : [];

    return { columns, rows, error: null };
  } catch (error) {
    return {
      columns: [],
      rows: [],
      error: error instanceof Error ? error.message : 'Unbekannter SQL-Fehler.',
    };
  }
}
