import EmailPolisher from "./components/EmailPolisher";

export default function Page() {
  return (
    <main className="container mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-4">AI Email Polisher</h1>
      <p className="text-gray-600 mb-8">
        Yazdığın e-postayı daha profesyonel, net veya kısa hale getir.
      </p>
      <EmailPolisher />
    </main>
  );
}
