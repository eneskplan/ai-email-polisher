// src/lib/polish.ts

export type Action = "polish" | "formalize" | "shorten" | "fix_grammar";

export async function mockPolish(
  input: string,
  action: Action
): Promise<string> {
  // minik bekleme efekti (AI düşünüyormuş gibi)
  await new Promise((r) => setTimeout(r, 800));

  if (!input.trim()) return "Lütfen bir metin girin.";

  // işlem türüne göre farklı sonuç üret
  switch (action) {
    case "formalize":
      return `Resmi versiyon:\n${input
        .replace(/selam/gi, "Merhaba")
        .replace(/kanka|dostum/gi, "")
        .replace(/attım/gi, "ilettim")}`;

    case "shorten":
      return `Kısaltılmış hali:\n${input.slice(0, 80)}...`;

    case "fix_grammar":
      return `Düzeltilmiş hali:\n${input.replace(/\s+/g, " ").trim()}`;

    case "polish":
    default:
      return `Parlatılmış versiyon:\n${input
        .replace(/\. /g, "! ")
        .replace(/merhaba/gi, "Merhaba")}`;
  }
}
