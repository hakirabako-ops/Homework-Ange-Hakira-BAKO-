'use client';
import "../globals.css"

export default function withoutNavbar({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="cupcake">
      <body>
        {children}
      </body>
    </html>
  );
}