'use client';

import { useActionState, useMemo, useState } from 'react';
import { executeSqlAction, type SqlQueryState } from './actions';

const initialState: SqlQueryState = {
  columns: [],
  rows: [],
  error: null,
};

export function SqlConsole() {
  const [sql, setSql] = useState('SELECT name, type, sql FROM sqlite_master WHERE type IN (\'table\', \'view\') ORDER BY name;');
  const [state, formAction, isPending] = useActionState(executeSqlAction, initialState);

  const resultSummary = useMemo(() => {
    if (state.error) return `Fehler: ${state.error}`;
    if (state.rows.length === 0) return 'Keine Zeilen zurückgegeben.';
    return `${state.rows.length} Zeile(n) gefunden.`;
  }, [state]);

  return (
    <form action={formAction} className="sql-console">
      <div className="sql-editor-shell">
        <div className="sql-editor-header">
          <span>SQL Editor</span>
        </div>

        <input
          id="sql"
          name="sql"
          value={sql}
          onChange={(event) => setSql(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          className="sql-textarea"
          placeholder="SELECT * FROM Todo;"
        />
      </div>

      {state.error && <div className="sql-error">{state.error}</div>}

      {!state.error && state.columns.length > 0 && (
        <div className="sql-result">
          <div style={{ overflowX: 'auto' }}>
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
        </div>
      )}
    </form>
  );
}
