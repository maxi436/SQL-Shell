import './sql-console.css';
import { SqlConsole } from './sql-console';

export const metadata = {
  title: 'SQL Console',
  description: 'SQL Eingabe und Ausgabe',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        <title>Chinook Database</title>
      </head>
      <body>
        <SqlConsole/>
      </body>
    </html>
  );
}
