"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  ExternalLink,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MicVocal,
  Newspaper,
  Package,
  PackagePlus,
  Radio,
} from "lucide-react";
import { toast } from "sonner";
import ArtistManager from "@/components/admin/ArtistManager";
import GalleryManager from "@/components/admin/GalleryManager";
import LeadManager from "@/components/admin/LeadManager";
import Overview, { type SetupStatus } from "@/components/admin/Overview";
import PackageManager from "@/components/admin/PackageManager";
import PostManager from "@/components/admin/PostManager";
import ProductManager from "@/components/admin/ProductManager";
import ShowManager from "@/components/admin/ShowManager";
import { TranslationProvider } from "@/components/admin/translation";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import type { Lead } from "@/lib/types";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, description: "" },
  { id: "leads", label: "Enquiries", icon: Inbox, description: "People who asked for a call back." },
  { id: "shows", label: "Shows & projects", icon: CalendarDays, description: "Shows, installs and builds. Tag each with services to list it on those service pages." },
  { id: "products", label: "Products", icon: Package, description: "Equipment for sale." },
  { id: "packages", label: "Packages", icon: PackagePlus, description: "Ready-made rental bundles." },
  { id: "artists", label: "Artists", icon: MicVocal, description: "Singers you have worked with." },
  { id: "gallery", label: "Gallery", icon: Images, description: "Photos across the site." },
  { id: "blog", label: "Blog", icon: Newspaper, description: "Articles and guides." },
] as const;

type TabId = (typeof tabs)[number]["id"];

function isTab(value: string | null): value is TabId {
  return tabs.some((tab) => tab.id === value);
}

export default function AdminDashboard({
  username,
  setup,
}: {
  username: string;
  setup: SetupStatus;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const requested = searchParams.get("tab");
  const tab: TabId = isTab(requested) ? requested : "overview";

  const [menuOpen, setMenuOpen] = useState(false);
  const [pinging, setPinging] = useState(false);
  const [newLeads, setNewLeads] = useState(0);

  const refreshLeadCount = useCallback(async () => {
    const response = await fetch("/api/leads", { cache: "no-store" }).catch(() => null);
    if (!response?.ok) return;
    const data = (await response.json()) as { leads?: Lead[] };
    setNewLeads((data.leads ?? []).filter((lead) => lead.status === "new").length);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch, then poll
    void refreshLeadCount();
    const timer = window.setInterval(refreshLeadCount, 60_000);
    return () => window.clearInterval(timer);
  }, [refreshLeadCount]);

  const go = (id: TabId) => {
    setMenuOpen(false);
    router.replace(id === "overview" ? pathname : `${pathname}?tab=${id}`, { scroll: false });
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  const pingSearchEngines = async () => {
    setPinging(true);
    try {
      const response = await fetch("/api/indexnow", { method: "POST" });
      const data = (await response.json()) as { submitted?: number; error?: string };
      if (response.ok) toast.success(`Sent ${data.submitted ?? 0} pages to Bing and partners.`);
      else toast.error(data.error ?? "Could not submit.");
    } catch {
      toast.error("Could not submit.");
    } finally {
      setPinging(false);
    }
  };

  const active = tabs.find((entry) => entry.id === tab) ?? tabs[0];

  const nav = (
    <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
      {tabs.map((entry) => {
        const selected = entry.id === tab;
        return (
          <button
            key={entry.id}
            type="button"
            onClick={() => go(entry.id)}
            aria-current={selected ? "page" : undefined}
            className={cn(
              "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              selected && "bg-red-50 text-red-700",
            )}
          >
            <entry.icon className={cn("size-4", selected && "text-red-600")} />
            <span className="flex-1 text-left">{entry.label}</span>
            {entry.id === "leads" && newLeads > 0 ? (
              <span className="rounded-full bg-red-600 px-1.5 py-0.5 text-[0.7rem] leading-none font-semibold text-white tabular-nums">
                {newLeads}
              </span>
            ) : null}
          </button>
        );
      })}
    </nav>
  );

  const brand = (
    <div className="flex h-16 shrink-0 items-center gap-3 border-b px-5">
      <Logo size={34} />
      <div className="min-w-0 leading-tight">
        <p className="truncate text-sm font-semibold">Arjan Gill Sounds</p>
        <p className="text-xs text-muted-foreground">Admin</p>
      </div>
    </div>
  );

  const sidebarFooter = (
    <div className="space-y-1 border-t p-3">
      <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground" asChild>
        <a href="/pa" target="_blank" rel="noreferrer">
          <ExternalLink /> View website
        </a>
      </Button>
      <Button
        variant="ghost"
        className="w-full justify-start gap-3 text-muted-foreground"
        onClick={pingSearchEngines}
        disabled={pinging || !setup.indexNowConfigured}
      >
        <Radio className={cn(pinging && "animate-pulse")} /> Ping search engines
      </Button>
    </div>
  );

  return (
    <TooltipProvider delayDuration={300}>
      <TranslationProvider>
        <div className="flex h-dvh w-full overflow-hidden bg-muted/40 text-foreground">
          <aside className="hidden h-full w-60 shrink-0 flex-col border-r bg-background lg:flex">
            {brand}
            {nav}
            {sidebarFooter}
          </aside>

          <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
            <header className="z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-3 backdrop-blur sm:h-16 sm:px-6">
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative lg:hidden" aria-label="Open menu">
                    <Menu />
                    {newLeads > 0 ? (
                      <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-red-600" />
                    ) : null}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="flex w-72 flex-col gap-0 p-0">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  {brand}
                  {nav}
                  {sidebarFooter}
                </SheetContent>
              </Sheet>

              <div className="min-w-0 flex-1">
                <h1 className="truncate text-base font-semibold tracking-tight sm:text-lg">
                  {tab === "overview" ? `Welcome back, ${username}` : active.label}
                </h1>
                {active.description ? (
                  <p className="hidden truncate text-xs text-muted-foreground sm:block">
                    {active.description}
                  </p>
                ) : null}
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Account" className="rounded-full">
                    <span className="flex size-8 items-center justify-center rounded-full bg-muted text-sm font-semibold uppercase">
                      {username.slice(0, 1)}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel className="font-normal text-muted-foreground">
                    Signed in as {username}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/pa" target="_blank" rel="noreferrer">
                      <ExternalLink /> View website
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={logout}>
                    <LogOut /> Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </header>

            <main className="flex-1 overflow-y-auto">
              <div className="mx-auto w-full max-w-6xl p-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-6">
                {tab === "overview" ? <Overview setup={setup} onNavigate={go} /> : null}
                {tab === "leads" ? <LeadManager onChange={refreshLeadCount} /> : null}
                {tab === "shows" ? <ShowManager /> : null}
                {tab === "products" ? <ProductManager /> : null}
                {tab === "packages" ? <PackageManager /> : null}
                {tab === "artists" ? <ArtistManager /> : null}
                {tab === "gallery" ? <GalleryManager /> : null}
                {tab === "blog" ? <PostManager /> : null}
              </div>
            </main>
          </div>
        </div>
        <Toaster position="top-center" richColors closeButton />
      </TranslationProvider>
    </TooltipProvider>
  );
}
