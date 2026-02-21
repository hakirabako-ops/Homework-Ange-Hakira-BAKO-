'use client';
import Navbar from "@/Components/NavBar";
import Footer from "@/Components/Footer";

export default function withNavbar({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="cupcake">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}