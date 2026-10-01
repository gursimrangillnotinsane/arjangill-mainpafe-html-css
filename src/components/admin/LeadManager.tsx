"use client";

import { useState } from "react";
import {
  CalendarDays,
  Download,
  Inbox,
  MapPin,
  MessageCircle,
  PhoneCall,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  ConfirmDialog,
  EmptyState,
  FilterChips,
  ListSkeleton,
  SimpleSelect,
  StatusBadge,
  Toolbar,
  matches,
  useCollection,
} from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { leadStatuses, type Lead, type LeadStatus } from "@/lib/types";

function csvCell(value: string | number | null) {
  const text = value === null ? "" : String(value);
  // Prefix formula-like values so spreadsheets don't execute them.
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

function exportCsv(leads: Lead[]) {
  const headers = [
    "id",
    "created",
    "name",
    "phone",
    "need",
    "product",
    "event_date",
    "location",
    "call_time",
    "note",
    "status",
    "locale",
  ];
  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.createdAt,
      lead.name,
      lead.phone,
      lead.need,
      lead.productName,
      lead.eventDate,
      lead.location,
      lead.callTime,
      lead.note,
      lead.status,
      lead.locale,
    ]
      .map(csvCell)
      .join(","),
  );
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `arjan-gill-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

const statusTone: Record<LeadStatus, "amber" | "blue" | "green"> = {
  new: "amber",
  called: "blue",
  done: "green",
};

const statusLabel: Record<LeadStatus, string> = {
  new: "New",
  called: "Called",
  done: "Done",
};

const localeLabel: Record<string, string> = { pa: "Punjabi", hi: "Hindi", en: "English" };

function timeAgo(value: string) {
  const date = new Date(value.includes("T") || value.endsWith("Z") ? value : `${value.replace(" ", "T")}Z`);
  if (Number.isNaN(date.getTime())) return value;
  const minutes = Math.round((Date.now() - date.getTime()) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} d ago`;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function LeadManager({ onChange }: { onChange?: () => void }) {
  const { items: leads, setItems, loading, reload, remove } = useCollection<Lead>(
    "/api/leads",
    "leads",
    "enquiry",
  );
  const [filter, setFilter] = useState<LeadStatus | "all">("new");
  const [query, setQuery] = useState("");
  const [deleting, setDeleting] = useState<Lead | null>(null);

  const setStatus = async (lead: Lead, status: LeadStatus) => {
    setItems((current) => current.map((entry) => (entry.id === lead.id ? { ...entry, status } : entry)));
    const response = await fetch(`/api/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => null);
    if (!response?.ok) {
      setItems((current) =>
        current.map((entry) => (entry.id === lead.id ? { ...entry, status: lead.status } : entry)),
      );
      toast.error("Could not update the status.");
      return;
    }
    onChange?.();
  };

  const visible = leads.filter(
    (lead) =>
      (filter === "all" || lead.status === filter) &&
      matches(query, lead.name, lead.phone, lead.location, lead.need, lead.note),
  );

  return (
    <div className="space-y-4">
      <Toolbar
        search={query}
        onSearch={setQuery}
        placeholder="Search name, phone, place"
        action={
          <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={() => void reload()} aria-label="Refresh">
              <RefreshCw />
            </Button>
            <Button
              variant="outline"
              onClick={() => exportCsv(visible)}
              disabled={visible.length === 0}
              className="flex-1 sm:flex-none"
            >
              <Download /> Export CSV
            </Button>
          </div>
        }
      >
        <FilterChips
          value={filter}
          onChange={setFilter}
          options={[
            ...leadStatuses.map((status) => ({
              value: status,
              label: statusLabel[status],
              count: leads.filter((lead) => lead.status === status).length,
            })),
            { value: "all" as const, label: "All", count: leads.length },
          ]}
        />
      </Toolbar>

      {loading ? (
        <ListSkeleton />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title={leads.length === 0 ? "No enquiries yet" : filter === "new" ? "All caught up" : "Nothing here"}
          description={
            leads.length === 0
              ? "Enquiries from the website form appear here."
              : filter === "new"
                ? "Every new enquiry has been handled."
                : "Try a different filter or search."
          }
        />
      ) : (
        <ul className="grid gap-3 lg:grid-cols-2">
          {visible.map((lead) => (
            <li key={lead.id} className="flex flex-col rounded-xl border bg-background p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold">{lead.name}</p>
                  <a
                    href={`tel:+91${lead.phone}`}
                    className="text-sm text-muted-foreground tabular-nums hover:text-foreground"
                  >
                    +91 {lead.phone}
                  </a>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <StatusBadge tone={statusTone[lead.status]}>{statusLabel[lead.status]}</StatusBadge>
                  <span className="text-xs text-muted-foreground" title={lead.createdAt}>
                    {timeAgo(lead.createdAt)}
                  </span>
                </div>
              </div>

              <dl className="mt-3 grid gap-1.5 text-sm">
                {lead.need || lead.productName ? (
                  <div className="flex gap-2">
                    <dt className="sr-only">Need</dt>
                    <dd className="font-medium">
                      {[lead.need, lead.productName].filter(Boolean).join(" · ")}
                    </dd>
                  </div>
                ) : null}
                {lead.eventDate || lead.location ? (
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                    {lead.eventDate ? (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="size-3.5" /> {lead.eventDate}
                      </span>
                    ) : null}
                    {lead.location ? (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3.5" /> {lead.location}
                      </span>
                    ) : null}
                  </div>
                ) : null}
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {lead.callTime ? <span>Best time: {lead.callTime}</span> : null}
                  <span>Language: {localeLabel[lead.locale] ?? lead.locale}</span>
                </div>
                {lead.note ? (
                  <p className="mt-1 rounded-lg bg-muted px-3 py-2 text-sm">{lead.note}</p>
                ) : null}
              </dl>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-3">
                <Button asChild size="sm">
                  <a href={`tel:+91${lead.phone}`} onClick={() => lead.status === "new" && void setStatus(lead, "called")}>
                    <PhoneCall /> Call
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noreferrer">
                    <MessageCircle className="text-emerald-600" /> WhatsApp
                  </a>
                </Button>
                <div className="ml-auto flex items-center gap-1">
                  <div className="w-28">
                    <SimpleSelect
                      value={lead.status}
                      onValueChange={(status) => void setStatus(lead, status)}
                      options={leadStatuses.map((status) => ({ value: status, label: statusLabel[status] }))}
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeleting(lead)}
                    aria-label="Delete enquiry"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 />
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(value) => (value ? undefined : setDeleting(null))}
        title={deleting ? `Delete the enquiry from ${deleting.name}?` : ""}
        description="This cannot be undone. Consider marking it as done instead."
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleting) void remove(deleting.id).then(() => onChange?.());
          setDeleting(null);
        }}
      />
    </div>
  );
}
