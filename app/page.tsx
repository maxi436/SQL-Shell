import { SqlConsole } from './sql-console';

export default function HomePage() {
  return (
    <main className="sql-page">
      <div className="sql-page-inner">
        <SqlConsole />
      </div>
    </main>
  );
}
