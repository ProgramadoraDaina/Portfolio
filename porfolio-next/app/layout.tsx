import "./globals.css";
import Navtab from "./components/Navtab";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <Navtab />
        {children}
      </body>
    </html>
  );
}