"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Plus } from "lucide-react";
import { toast } from "sonner";
import type { LocalizedKeys } from "@/components/admin/translation";
import {
  EditorDialog,
  EditorFooter,
  EmptyState,
  Field,
  FieldGroup,
  FilterChips,
  ImageUploader,
  ItemList,
  ItemRow,
  ListSkeleton,
  LocalizedField,
  SimpleSelect,
  StatusBadge,
  SwitchField,
  Thumb,
  Toolbar,
  TranslationBadge,
  matches,
  useCollection,
} from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { servicePages } from "@/lib/services";
import { areas } from "@/lib/site";
import type { Artist, Product, Show } from "@/lib/types";

type ShowForm = {
  title: string;
  titlePa: string;
  titleHi: string;
  date: string;
  venue: string;
  city: string;
  areaSlug: string;
  crowdSize: string;
  caption: string;
  captionPa: string;
  captionHi: string;
  photos: string[];
  videosText: string;
  artistIds: number[];
  productIds: number[];
  serviceSlugs: string[];
  equipment: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
};

const serviceOptions = servicePages.map((service) => ({
  slug: service.slug,
  name: service.title.en,
}));

const localized: LocalizedKeys<ShowForm>[] = [
  ["title", "titlePa", "titleHi"],
  ["caption", "captionPa", "captionHi"],
];

const emptyForm: ShowForm = {
  title: "",
  titlePa: "",
  titleHi: "",
  date: "",
  venue: "",
  city: "",
  areaSlug: "",
  crowdSize: "",
  caption: "",
  captionPa: "",
  captionHi: "",
  photos: [],
  videosText: "",
  artistIds: [],
  productIds: [],
  serviceSlugs: [],
  equipment: "",
  featured: false,
  published: true,
  sortOrder: 0,
};

const NO_AREA = "none";
const areaOptions = [
  { value: NO_AREA, label: "No area page" },
  ...areas.map((area) => ({ value: area.slug, label: area.name })),
];

function toggle(list: number[], id: number) {
  return list.includes(id) ? list.filter((entry) => entry !== id) : [...list, id];
}

function formatDate(date: string) {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function CheckList({
  items,
  selected,
  onToggle,
  empty,
}: {
  items: { id: number; name: string }[];
  selected: number[];
  onToggle: (id: number) => void;
  empty: string;
}) {
  if (items.length === 0) return <p className="text-sm text-muted-foreground">{empty}</p>;
  return (
    <div className="max-h-52 space-y-1 overflow-y-auto rounded-lg border p-2">
      {items.map((item) => (
        <label
          key={item.id}
          className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
        >
          <Checkbox checked={selected.includes(item.id)} onCheckedChange={() => onToggle(item.id)} />
          <span className="truncate">{item.name}</span>
        </label>
      ))}
    </div>
  );
}

type Filter = "all" | "published" | "draft";

export default function ShowManager() {
  const { items: shows, loading, save, remove } = useCollection<Show>("/api/shows", "shows", "show");
  const [artists, setArtists] = useState<Artist[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Show | null>(null);
  const [form, setForm] = useState<ShowForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let active = true;
    void Promise.all([
      fetch("/api/artists", { cache: "no-store" }).then((response) => response.json()),
      fetch("/api/products", { cache: "no-store" }).then((response) => response.json()),
    ])
      .then(([artistData, productData]: [{ artists?: Artist[] }, { products?: Product[] }]) => {
        if (!active) return;
        setArtists(artistData.artists ?? []);
        setProducts(productData.products ?? []);
      })
      .catch(() => toast.error("Could not load artists and products."));
    return () => {
      active = false;
    };
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, sortOrder: shows.length });
    setOpen(true);
  };

  const openEdit = (show: Show) => {
    setEditing(show);
    setForm({
      title: show.title,
      titlePa: show.titlePa,
      titleHi: show.titleHi,
      date: show.date,
      venue: show.venue,
      city: show.city,
      areaSlug: show.areaSlug,
      crowdSize: show.crowdSize ? String(show.crowdSize) : "",
      caption: show.caption,
      captionPa: show.captionPa,
      captionHi: show.captionHi,
      photos: show.photos,
      videosText: show.videos.map((id) => `https://youtu.be/${id}`).join("\n"),
      artistIds: show.artistIds,
      productIds: show.productIds,
      serviceSlugs: show.serviceSlugs ?? [],
      equipment: show.equipment,
      featured: show.featured,
      published: show.published,
      sortOrder: show.sortOrder,
    });
    setOpen(true);
  };

  const submit = async (current: ShowForm) => {
    if (!current.title.trim()) {
      toast.error("A title is required.");
      return;
    }
    setSaving(true);
    const ok = await save(editing?.id ?? null, {
      ...current,
      videosText: undefined,
      crowdSize: current.crowdSize ? Number(current.crowdSize.replace(/\D/g, "")) : null,
      videos: current.videosText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    });
    setSaving(false);
    if (ok) setOpen(false);
  };

  const drafts = shows.filter((show) => !show.published).length;
  const visible = shows.filter(
    (show) =>
      (filter === "all" || (filter === "published") === show.published) &&
      matches(query, show.title, show.venue, show.city),
  );

  return (
    <div className="space-y-4">
      <Toolbar
        search={query}
        onSearch={setQuery}
        placeholder="Search shows and projects"
        action={
          <Button onClick={openCreate}>
            <Plus /> New show or project
          </Button>
        }
      >
        <FilterChips
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All", count: shows.length },
            { value: "published", label: "Published", count: shows.length - drafts },
            { value: "draft", label: "Drafts", count: drafts },
          ]}
        />
      </Toolbar>

      {loading ? (
        <ListSkeleton />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title={shows.length === 0 ? "No shows or projects yet" : "Nothing matches"}
          description={
            shows.length === 0
              ? "Each one becomes its own page. Tag it with services and it also appears under Recently done on those service pages."
              : "Try a different search or filter."
          }
          action={
            shows.length === 0 ? (
              <Button onClick={openCreate}>
                <Plus /> Add one
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ItemList>
          {visible.map((show) => (
            <ItemRow
              key={show.id}
              thumb={<Thumb src={show.photos[0]} />}
              title={show.title}
              meta={
                [formatDate(show.date), show.venue, show.city].filter(Boolean).join(" · ") ||
                "No date yet"
              }
              badges={
                <>
                  {show.featured ? <StatusBadge tone="blue">Featured</StatusBadge> : null}
                  {show.serviceSlugs?.map((slug) => (
                    <StatusBadge key={slug} tone="gray">
                      {serviceOptions.find((option) => option.slug === slug)?.name ?? slug}
                    </StatusBadge>
                  ))}
                  <StatusBadge tone={show.published ? "green" : "amber"}>
                    {show.published ? "Published" : "Draft"}
                  </StatusBadge>
                  <TranslationBadge pa={Boolean(show.titlePa)} hi={Boolean(show.titleHi)} />
                </>
              }
              onEdit={() => openEdit(show)}
              onDelete={() => remove(show.id)}
              deleteLabel={`Delete “${show.title}”?`}
              viewHref={show.published ? `/en/shows/${show.slug}` : undefined}
            />
          ))}
        </ItemList>
      )}

      <EditorDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit show or project" : "New show or project"}
        footer={
          <EditorFooter
            form={form}
            setForm={setForm}
            localized={localized}
            saving={saving}
            onCancel={() => setOpen(false)}
            onSave={submit}
            saveLabel={editing ? "Save changes" : "Create"}
          />
        }
      >
        <div className="space-y-6">
          <FieldGroup title="Show or project">
            <LocalizedField
              label="Title"
              form={form}
              setForm={setForm}
              keys={localized[0]}
              placeholder="Wedding in Khanna"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Date">
                <Input
                  type="date"
                  value={form.date}
                  onChange={(event) => setForm({ ...form, date: event.target.value })}
                />
              </Field>
              <Field label="Crowd size">
                <Input
                  inputMode="numeric"
                  value={form.crowdSize}
                  onChange={(event) => setForm({ ...form, crowdSize: event.target.value })}
                  placeholder="2000"
                />
              </Field>
              <Field label="Venue">
                <Input
                  value={form.venue}
                  onChange={(event) => setForm({ ...form, venue: event.target.value })}
                />
              </Field>
              <Field label="City">
                <Input
                  value={form.city}
                  onChange={(event) => setForm({ ...form, city: event.target.value })}
                />
              </Field>
            </div>
            <Field label="Area page" hint="Links this show to a city page on the site.">
              <SimpleSelect
                value={form.areaSlug || NO_AREA}
                onValueChange={(value) => {
                  const slug = value === NO_AREA ? "" : value;
                  const area = areas.find((entry) => entry.slug === slug);
                  setForm({ ...form, areaSlug: slug, city: form.city || area?.name || "" });
                }}
                options={areaOptions}
              />
            </Field>
            <LocalizedField
              label="Caption"
              hint="A few lines about the event and the setup."
              form={form}
              setForm={setForm}
              keys={localized[1]}
              multiline
            />
          </FieldGroup>

          <FieldGroup title="Services">
            <Field
              label="Show this under"
              hint="Tick every service this job used. It appears under Recently done on those service pages."
            >
              <div className="grid gap-1 rounded-lg border p-2 sm:grid-cols-2">
                {serviceOptions.map((option) => (
                  <label
                    key={option.slug}
                    className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-muted"
                  >
                    <Checkbox
                      checked={form.serviceSlugs.includes(option.slug)}
                      onCheckedChange={() =>
                        setForm({
                          ...form,
                          serviceSlugs: form.serviceSlugs.includes(option.slug)
                            ? form.serviceSlugs.filter((slug) => slug !== option.slug)
                            : [...form.serviceSlugs, option.slug],
                        })
                      }
                    />
                    <span>{option.name}</span>
                  </label>
                ))}
              </div>
            </Field>
          </FieldGroup>

          <FieldGroup title="Photos and videos">
            <ImageUploader value={form.photos} onChange={(photos) => setForm({ ...form, photos })} />
            <Field label="YouTube links" hint="One link per line.">
              <Textarea
                rows={2}
                value={form.videosText}
                onChange={(event) => setForm({ ...form, videosText: event.target.value })}
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </Field>
          </FieldGroup>

          <FieldGroup title="Who and what">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Artists">
                <CheckList
                  items={artists}
                  selected={form.artistIds}
                  onToggle={(id) => setForm({ ...form, artistIds: toggle(form.artistIds, id) })}
                  empty="No artists yet."
                />
              </Field>
              <Field label="Equipment used">
                <CheckList
                  items={products}
                  selected={form.productIds}
                  onToggle={(id) => setForm({ ...form, productIds: toggle(form.productIds, id) })}
                  empty="No products yet."
                />
              </Field>
            </div>
            <Field label="Equipment notes" hint="A short summary of the rig.">
              <Textarea
                rows={2}
                value={form.equipment}
                onChange={(event) => setForm({ ...form, equipment: event.target.value })}
              />
            </Field>
          </FieldGroup>

          <FieldGroup title="Visibility">
            <SwitchField
              label="Published"
              checked={form.published}
              onCheckedChange={(published) => setForm({ ...form, published })}
            />
            <SwitchField
              label="Featured"
              description="Highlighted at the top of the shows page."
              checked={form.featured}
              onCheckedChange={(featured) => setForm({ ...form, featured })}
            />
            <Field label="Sort order" hint="Lower numbers appear first." className="max-w-40">
              <Input
                type="number"
                value={form.sortOrder}
                onChange={(event) => setForm({ ...form, sortOrder: Number(event.target.value) || 0 })}
              />
            </Field>
          </FieldGroup>
        </div>
      </EditorDialog>
    </div>
  );
}
