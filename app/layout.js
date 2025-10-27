import "../styles/globals.css"; // Import global styles (including Bulma)
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}