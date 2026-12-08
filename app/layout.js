import "./globals.css";

export const metadata = {
  title: "Lumi, the campus notch companion: plan, focus, and find peers",
  description: "Lumi is a floating desktop notch that unites campus matchmaking, study planning, focus sessions, and single-hint AI help so students plan, study, and find peers without leaving their screen.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preload" href="/fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip">{children}</body>
    </html>
  );
}
