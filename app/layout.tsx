import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Oussama Portfolio",
  description: "My Next.js portfolio website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
