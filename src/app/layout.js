import "./globals.css";

export const metadata = {
  title: "Austin Techno Sign | Industrial Machinery & Tekbond Solutions",
  description: "Austin Techno Sign — [One sentence on what the company does]",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
