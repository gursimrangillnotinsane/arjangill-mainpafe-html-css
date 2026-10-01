"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Languages, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type Pending = { kind: string; id: number; label: string };

/**
 * Finds content missing Punjabi or Hindi and, when AI translation is on,
 * translates it item by item with visible progress.
 */
export default function TranslateBackfill({ enabled }: { enabled: boolean }) {
  const [pending, setPending] = useState<Pending[] | null>(null);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(0);
  const [current, setCurrent] = useState("");
  const cancelled = useRef(false);

  useEffect(() => {
    let active = true;
    fetch("/api/translate/backfill", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { pending: [] }))
      .then((data: { pending?: Pending[] }) => {
        if (active) setPending(data.pending ?? []);
      })
      .catch(() => {});
    return () => {
      active = false;
      cancelled.current = true;
    };
  }, []);

  if (!pending || (pending.length === 0 && done === 0)) return null;

  const run = async () => {
    cancelled.current = false;
    setRunning(true);
    setDone(0);
    let failures = 0;
    const remaining: Pending[] = [];
    for (const [index, item] of pending.entries()) {
      if (cancelled.current) {
        remaining.push(...pending.slice(index));
        break;
      }
      setCurrent(item.label);
      const response = await fetch("/api/translate/backfill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: item.kind, id: item.id }),
      }).catch(() => null);
      if (!response?.ok) {
        failures += 1;
        remaining.push(item);
        const data = (await response?.json().catch(() => ({}))) as { error?: string } | undefined;
        // Stop early on configuration or rate-limit problems instead of failing every item.
        if (response && [429, 500, 503].includes(response.status)) {
          toast.error(data?.error ?? "Translation stopped.");
          remaining.push(...pending.slice(index + 1));
          break;
        }
      }
      setDone(index + 1);
    }
    setRunning(false);
    setCurrent("");
    setPending(remaining);
    if (failures === 0 && remaining.length === 0) toast.success("Everything is translated.");
    else if (failures > 0) toast.error(`${failures} item${failures === 1 ? "" : "s"} could not be translated.`);
  };

  if (pending.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center gap-3">
          <CheckCircle2 className="size-5 text-emerald-600" />
          <p className="font-medium">All content is available in Punjabi and Hindi.</p>
        </CardContent>
      </Card>
    );
  }

  const total = running ? pending.length : pending.length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <Languages className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
            <div>
              <p className="font-medium">
                {pending.length} item{pending.length === 1 ? "" : "s"} missing Punjabi or Hindi
              </p>
              <p className="text-sm text-muted-foreground">
                {enabled
                  ? "Visitors see English there instead. Translate them all in one go; anything you wrote by hand is kept."
                  : "Visitors see English there instead. Set OPENAI_API_KEY (or ANTHROPIC_API_KEY) to translate them automatically."}
              </p>
            </div>
          </div>
          {enabled ? (
            running ? (
              <Button variant="outline" onClick={() => (cancelled.current = true)}>
                Stop
              </Button>
            ) : (
              <Button onClick={run}>
                <Languages /> Translate all
              </Button>
            )
          ) : null}
        </div>
        {running ? (
          <div className="space-y-2">
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${percent}%` }} />
            </div>
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="size-3 animate-spin" />
              {done} of {total} · {current}
            </p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
