'use client';

import { useActionState, useMemo, useState } from 'react';
import { executeSqlAction, type SqlQueryState } from './actions';

const initialState: SqlQueryState = {
  columns: [],
  rows: [],
  error: null,
};

const defaultHistory = [
  "SELECT name, type, sql FROM sqlite_master WHERE type IN ('table', 'view') ORDER BY name;",
  'SELECT * FROM sqlite_master;',
];

export function SqlConsole() {
  const [sql, setSql] = useState('');
  const [history, setHistory] = useState<string[]>(defaultHistory);
  const [state, formAction, isPending] = useActionState(executeSqlAction, initialState);

  const resultSummary = useMemo(() => {
    if (state.error) return `Fehler: ${state.error}`;
    if (state.rows.length === 0) return 'Keine Zeilen zurückgegeben.';
    return `${state.rows.length} Zeile(n) gefunden.`;
  }, [state]);

  const saveToHistory = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;

    setHistory((prev) => {
      const next = [trimmed, ...prev.filter((entry) => entry !== trimmed)];
      return next.slice(0, 6);
    });
  };

  const reversedHistory = [...history].reverse();

  return (
    <form action={formAction} className="sql-console">

          {reversedHistory.map((entry) => (
            <button
              key={`${entry}-${Math.random()}`}
              type="button"
              className="sql-history-item"
              onClick={() => setSql(entry)}
            >
              {entry}
            </button>
          ))}

      <input
        id="sql"
        name="sql"
        value={sql}
        onChange={(event) => setSql(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            saveToHistory(sql);
            event.currentTarget.form?.requestSubmit();
          }
        }}
        className="sql-textarea"
        placeholder="SELECT * FROM Todo;"
      />

      {state.error && <div className="sql-error">{state.error}</div>}

      {!state.error && state.columns.length > 0 && (
        <div className="sql-result">
          <table className="sql-table">
            <thead>
              <tr>
                {state.columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {state.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {state.columns.map((column) => (
                    <td key={`${rowIndex}-${column}`}>{String(row[column] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </form>
  );
}
