import "./globals.css";

export const metadata = {
  title: "AI Email Polisher",
  description: "Polish your emails with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased flex justify-center">
        <div className="w-full max-w-5xl p-6">{children}</div>
      </body>
    </html>
  );
}
