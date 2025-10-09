"use client";
import { useState } from "react";
import { mockPolish, type Action } from "../lib/polish";

export default function EmailPolisher() {

    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [tone, setTone] = useState("neutral");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const run = async (action: Action) => {
        try {
            setIsLoading(true);
            setError(null);

            const result = await mockPolish(input, action);
            setOutput(result);
        } catch (e) {
            setError("Bir hata oluştu, lütfen tekrar deneyin.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <label className="text-lg font-semibold">Orijinal E-posta</label>
            <textarea
                className="w-full h-40 border rounded-lg p-3 text-sm"
                placeholder="Buraya e-postanı yaz..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            <label className="text-lg font-semibold">Çıktı (AI)</label>
            <textarea
                className="w-full h-40 border rounded-lg p-3 text-sm bg-gray-100"
                placeholder="AI tarafından düzenlenmiş metin..."
                value={output}
                readOnly
            />

            <div className="flex flex-wrap gap-2 mt-2">
                <button onClick={() => run("polish")}
                    disabled={isLoading || !input.trim()}
                    className="bg-black text-white px-4 py-2 rounded-md disabled:opacity-50">
                    {isLoading ? "Çalışıyor..." : "Parlat"}
                </button>

                <button onClick={() => run("formalize")}
                    disabled={isLoading || !input.trim()}
                    className="bg-black text-white px-4 py-2 rounded-md">
                    {isLoading ? "Çalışıyor..." : "Resmi Yap"}
                </button>

                <button onClick={() => run("shorten")}
                    disabled={isLoading || !input.trim()}
                    className="bg-black text-white px-4 py-2 rounded-md">
                    {isLoading ? "Çalışıyor..." : "Kısalt"}
                </button>

                <button onClick={() => run("fix_grammar")}
                    disabled={isLoading || !input.trim()}
                    className="bg-black text-white px-4 py-2 rounded-md">
                    {isLoading ? "Çalışıyor" : "İmla Düzelt"}
                </button>
            </div>
            {error && (
                <p className="text-red-600 text-sm mt-2">{error}</p>
            )}

        </div>
    );

}