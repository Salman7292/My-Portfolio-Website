"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function BibTeXCopyButton({ bibtex }: { bibtex: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal hover:text-teal dark:border-slate-700 dark:text-slate-200 dark:hover:border-teal dark:hover:text-teal"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-teal" />
          <span>Copied BibTeX</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>Copy BibTeX</span>
        </>
      )}
    </button>
  );
}
