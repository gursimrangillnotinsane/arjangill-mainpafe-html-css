"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Link2, Loader2, Plus, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { htmlToSpecs, specsToHtml, type SpecRow } from "@/lib/specs";

export type ImportedProduct = {
  name: string;
  brand: string;
  model: string;
  power: string;
  category: "amplifier" | "mixer" | "manufactured" | "other";
  summary: string;
  specifications: SpecRow[];
  sourceUrl: string;
};

/**
 * Paste a product page link (or its text) and let the AI read the
 * specifications. `onImported` receives everything that was found.
 */
export function ProductImport({ onImported }: { onImported: (product: ImportedProduct) => void }) {
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [showText, setShowText] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (source: { url: string } | { text: string }) => {
    setBusy(true);
    setError("");
    const response = await fetch("/api/products/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(source),
    }).catch(() => null);
    const data = (await response?.json().catch(() => ({}))) as {
      product?: ImportedProduct;
      error?: string;
    };
    setBusy(false);
    if (!response?.ok || !data?.product) {
      setError(data?.error ?? "Could not read that page.");
      setShowText(true);
      return;
    }
    onImported(data.product);
    toast.success(`Imported ${data.product.specifications.length} specifications. Check them before saving.`);
    setUrl("");
    setText("");
    setShowText(false);
  };

  return (
    <div className="rounded-xl border border-dashed border-red-200 bg-red-50/40 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Sparkles className="size-4 text-red-600" />
        Fill in from the maker&apos;s product page
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        Paste the link to the product on the manufacturer&apos;s website. The specifications, brand, model,
        power and a short description are filled in for you.
      </p>
      <form
        className="mt-3 flex flex-col gap-2 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          if (url.trim()) void run({ url: url.trim() });
        }}
      >
        <div className="relative flex-1">
          <Link2 className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="url"
            inputMode="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://www.crownaudio.com/en/products/xti-4002"
            className="bg-background pl-9"
            disabled={busy}
          />
        </div>
        <Button type="submit" disabled={busy || !url.trim()}>
          {busy ? <Loader2 className="animate-spin" /> : <Sparkles />}
          {busy ? "Reading page…" : "Import"}
        </Button>
      </form>
      {busy ? (
        <p className="mt-2 text-xs text-muted-foreground">This usually takes 10 to 20 seconds.</p>
      ) : null}
      {error ? <p className="mt-2 text-sm text-destructive">{error}</p> : null}

      {showText ? (
        <div className="mt-3 space-y-2">
          <p className="text-xs text-muted-foreground">
            Some websites block automatic reading. Open the page, select the specifications, copy them and
            paste here instead.
          </p>
          <Textarea
            rows={5}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Paste the specifications text from the product page"
            className="bg-background"
            disabled={busy}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => void run({ text })}
            disabled={busy || text.trim().length < 20}
          >
            {busy ? <Loader2 className="animate-spin" /> : <Sparkles />}
            Read pasted text
          </Button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowText(true)}
          className="mt-2 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Or paste the text instead
        </button>
      )}
    </div>
  );
}

/**
 * Specifications as label / value rows, saved as the HTML table the product
 * page renders. Content that is not a simple table is kept as raw HTML.
 */
export function SpecsEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const [rows, setRows] = useState<SpecRow[] | null>(() => htmlToSpecs(value));

  const update = (next: SpecRow[]) => {
    setRows(next);
    onChange(specsToHtml(next));
  };

  if (rows === null) {
    return (
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">
          These specifications use custom HTML, so they are shown as code. Import from a product page, or
          start a simple table, to replace them.
        </p>
        <Textarea
          rows={6}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="font-mono text-[0.85rem]"
          aria-label="Specifications HTML"
        />
        <Button type="button" variant="outline" size="sm" onClick={() => update([{ label: "", value: "" }])}>
          Start a simple table instead
        </Button>
      </div>
    );
  }

  const set = (index: number, patch: Partial<SpecRow>) =>
    update(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  const move = (from: number, to: number) => {
    if (to < 0 || to >= rows.length) return;
    const next = [...rows];
    const [row] = next.splice(from, 1);
    next.splice(to, 0, row);
    update(next);
  };

  return (
    <div className="space-y-2">
      {rows.length === 0 ? (
        <p className="rounded-lg border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
          No specifications yet. Import them from the product page above, or add rows by hand.
        </p>
      ) : (
        <div className="overflow-hidden rounded-lg border">
          {rows.map((row, index) => (
            <div
              key={index}
              className="grid grid-cols-[1fr_auto] gap-2 border-b p-2 last:border-b-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_auto]"
            >
              <Input
                value={row.label}
                onChange={(event) => set(index, { label: event.target.value })}
                placeholder="Power output"
                aria-label={`Specification ${index + 1} name`}
                className="font-medium"
              />
              <div className="flex gap-1 sm:order-last">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => move(index, index - 1)}
                  disabled={index === 0}
                  aria-label="Move up"
                >
                  <ArrowUp />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => move(index, index + 1)}
                  disabled={index === rows.length - 1}
                  aria-label="Move down"
                >
                  <ArrowDown />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => update(rows.filter((_, i) => i !== index))}
                  aria-label="Remove"
                >
                  <X />
                </Button>
              </div>
              <Input
                value={row.value}
                onChange={(event) => set(index, { value: event.target.value })}
                placeholder="2 x 1000W @ 4Ω"
                aria-label={`Specification ${index + 1} value`}
                className="col-span-2 sm:col-span-1"
              />
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => update([...rows, { label: "", value: "" }])}>
          <Plus /> Add row
        </Button>
        {rows.length > 0 ? (
          <Button type="button" variant="ghost" size="sm" onClick={() => update([])}>
            Clear all
          </Button>
        ) : null}
      </div>
    </div>
  );
}
