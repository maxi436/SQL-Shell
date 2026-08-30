import './sql-console.css';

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
      <body>{children}</body>
    </html>
  );
}
