import "./globals.css";

export const metadata = {
  title: "Seepco HR — AI Recruitment Platform",
  description: "AI-powered recruitment platform — proof of concept",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
