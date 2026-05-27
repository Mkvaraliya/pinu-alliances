import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Pinu Alliances — Outsourcing & HR Services",
  description:
    "Pinu Alliances provides outsourcing and HR services to US clients. Reliable staffing, HR management, and business process solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <nav className="nav-bar">
          <Link href="/" className="logo">
            Pinu Alliances
          </Link>
          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/blogs">Blog</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
