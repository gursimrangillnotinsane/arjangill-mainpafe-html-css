"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  Inbox,
  MicVocal,
  Newspaper,
  Package,
} from "lucide-react";
import TranslateBackfill from "@/components/admin/TranslateBackfill";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Artist, Lead, Post, Product, Show } from "@/lib/types";

export type SetupStatus = {
  alertChannels: string[];
  translationEnabled: boolean;
  authProblems: string[];
  indexNowConfigured: boolean;
};

type Data = {
  leads: Lead[];
  shows: Show[];
  products: Product[];
  artists: Artist[];
  posts: Post[];
};

async function getJson<T>(url: string, key: string): Promise<T[]> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) return [];
  const data = (await response.json()) as Record<string, T[]>;
  return data[key] ?? [];
}

export default function Overview({
  setup,
  onNavigate,
}: {
  setup: SetupStatus;
  onNavigate: (tab: "leads" | "shows" | "products" | "artists" | "blog") => void;
}) {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    let active = true;
    void Promise.all([
      getJson<Lead>("/api/leads", "leads"),
      getJson<Show>("/api/shows", "shows"),
      getJson<Product>("/api/products", "products"),
      getJson<Artist>("/api/artists", "artists"),
      getJson<Post>("/api/posts", "posts"),
    ]).then(([leads, shows, products, artists, posts]) => {
      if (active) setData({ leads, shows, products, artists, posts });
    });
    return () => {
      active = false;
    };
  }, []);

  const newLeads = data?.leads.filter((lead) => lead.status === "new") ?? [];


  const stats = [
    { label: "New enquiries", value: newLeads.length, icon: Inbox, tab: "leads" as const },
    { label: "Shows & projects", value: data?.shows.length ?? 0, icon: CalendarDays, tab: "shows" as const },
    { label: "Products", value: data?.products.length ?? 0, icon: Package, tab: "products" as const },
    {
      label: "Artists",
      value: data?.artists.filter((artist) => artist.published).length ?? 0,
      icon: MicVocal,
      tab: "artists" as const,
    },
    { label: "Blog posts", value: data?.posts.length ?? 0, icon: Newspaper, tab: "blog" as const },
  ];

  const checklist = [
    {
      done: setup.authProblems.length === 0,
      title: "Secure the admin",
      detail:
        setup.authProblems.length === 0
          ? "A private password and secret are set."
          : `Set ${setup.authProblems.join(" and ")} in .env. Sign-in is refused in production until you do.`,
    },
    {
      done: setup.alertChannels.length > 0,
      title: "Get notified about new enquiries",
      detail:
        setup.alertChannels.length > 0
          ? `Alerts go to ${setup.alertChannels.join(" and ")}.`
          : "Set LEAD_WEBHOOK_URL or SMTP_HOST + LEAD_EMAIL_TO so nobody misses a lead.",
    },
    {
      done: setup.translationEnabled,
      title: "Turn on AI translation",
      detail: setup.translationEnabled
        ? "English you write is translated to Punjabi and Hindi when you save."
        : "Set OPENAI_API_KEY (or ANTHROPIC_API_KEY) to translate content to Punjabi and Hindi automatically.",
    },
    {
      done: setup.indexNowConfigured,
      title: "Instant indexing on Bing",
      detail: setup.indexNowConfigured
        ? "Use Ping search engines after big updates."
        : "Optional. Set INDEXNOW_KEY to tell Bing about new pages right away.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {stats.map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={() => onNavigate(stat.tab)}
            className="group rounded-xl border bg-background p-4 text-left transition-shadow hover:shadow-md"
          >
            <span className="flex items-center justify-between text-muted-foreground">
              <stat.icon className="size-4" />
              <ArrowRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
            </span>
            {data ? (
              <span className="mt-3 block text-3xl font-semibold tracking-tight tabular-nums">
                {stat.value}
              </span>
            ) : (
              <Skeleton className="mt-3 h-9 w-12" />
            )}
            <span className="mt-1 block text-sm text-muted-foreground">{stat.label}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>New enquiries</CardTitle>
              <CardDescription>Call these back first.</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={() => onNavigate("leads")}>
              All leads
            </Button>
          </CardHeader>
          <CardContent>
            {!data ? (
              <div className="space-y-3">
                <Skeleton className="h-12" />
                <Skeleton className="h-12" />
              </div>
            ) : newLeads.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No new enquiries. You are all caught up.
              </p>
            ) : (
              <ul className="divide-y">
                {newLeads.slice(0, 5).map((lead) => (
                  <li key={lead.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{lead.name}</p>
                      <p className="truncate text-sm text-muted-foreground">
                        {[lead.need, lead.location, lead.eventDate].filter(Boolean).join(" · ") ||
                          lead.createdAt}
                      </p>
                    </div>
                    <Button asChild size="sm" variant="outline">
                      <a href={`tel:+91${lead.phone}`}>Call</a>
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Setup</CardTitle>
            <CardDescription>
              {checklist.filter((item) => item.done).length} of {checklist.length} done
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {checklist.map((item) => (
                <li key={item.title} className="flex gap-3">
                  {item.done ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <TranslateBackfill enabled={setup.translationEnabled} />
    </div>
  );
}
