"use client";

import { useState } from "react";
import { MicVocal, Plus, X } from "lucide-react";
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
  StatusBadge,
  SwitchField,
  Thumb,
  Toolbar,
  TranslationBadge,
  matches,
  useCollection,
} from "@/components/admin/ui";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Artist, ArtistEvent } from "@/lib/types";

type ArtistForm = {
  name: string;
  namePa: string;
  nameHi: string;
  role: string;
  rolePa: string;
  roleHi: string;
  bio: string;
  bioPa: string;
  bioHi: string;
  image: string;
  photos: string[];
  events: ArtistEvent[];
  videosText: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  bookable: boolean;
  genresText: string;
  languagesText: string;
  eventTypesText: string;
  budgetBand: string;
  firstWorkedYear: string;
  sameAsText: string;
  metaTitle: string;
  metaDescription: string;
};

const localized: LocalizedKeys<ArtistForm>[] = [
  ["name", "namePa", "nameHi"],
  ["role", "rolePa", "roleHi"],
  ["bio", "bioPa", "bioHi"],
];

const emptyEvent: ArtistEvent = { title: "", place: "", year: "" };

const emptyForm: ArtistForm = {
  name: "",
  namePa: "",
  nameHi: "",
  role: "Punjabi singer",
  rolePa: "ਪੰਜਾਬੀ ਗਾਇਕ",
  roleHi: "पंजाबी गायक",
  bio: "",
  bioPa: "",
  bioHi: "",
  image: "",
  photos: [],
  events: [{ ...emptyEvent }],
  videosText: "",
  featured: false,
  published: false,
  sortOrder: 0,
  bookable: false,
  genresText: "",
  languagesText: "",
  eventTypesText: "",
  budgetBand: "",
  firstWorkedYear: "",
  sameAsText: "",
  metaTitle: "",
  metaDescription: "",
};

function linesToArray(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function csvToArray(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

type Filter = "all" | "published" | "draft";

export default function ArtistManager() {
  const { items: artists, loading, save, remove } = useCollection<Artist>(
    "/api/artists",
    "artists",
    "artist",
  );
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Artist | null>(null);
  const [form, setForm] = useState<ArtistForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, events: [{ ...emptyEvent }], sortOrder: artists.length });
    setOpen(true);
  };

  const openEdit = (artist: Artist) => {
    setEditing(artist);
    setForm({
      name: artist.name,
      namePa: artist.namePa,
      nameHi: artist.nameHi,
      role: artist.role,
      rolePa: artist.rolePa,
      roleHi: artist.roleHi,
      bio: artist.bio,
      bioPa: artist.bioPa,
      bioHi: artist.bioHi,
      image: artist.image,
      photos: artist.photos,
      events: artist.events.length > 0 ? artist.events : [{ ...emptyEvent }],
      videosText: artist.videos.map((id) => `https://youtu.be/${id}`).join("\n"),
      featured: artist.featured,
      published: artist.published,
      sortOrder: artist.sortOrder,
      bookable: artist.bookable,
      genresText: artist.genres.join(", "),
      languagesText: artist.languages.join(", "),
      eventTypesText: artist.eventTypes.join(", "),
      budgetBand: artist.budgetBand,
      firstWorkedYear: artist.firstWorkedYear,
      sameAsText: artist.sameAs.join("\n"),
      metaTitle: artist.metaTitle,
      metaDescription: artist.metaDescription,
    });
    setOpen(true);
  };

  const setEvent = (index: number, patch: Partial<ArtistEvent>) => {
    setForm((current) => ({
      ...current,
      events: current.events.map((event, i) => (i === index ? { ...event, ...patch } : event)),
    }));
  };

  const submit = async (current: ArtistForm) => {
    if (!current.name.trim()) {
      toast.error("An artist name is required.");
      return;
    }
    setSaving(true);
    const ok = await save(editing?.id ?? null, {
      name: current.name,
      namePa: current.namePa,
      nameHi: current.nameHi,
      role: current.role,
      rolePa: current.rolePa,
      roleHi: current.roleHi,
      bio: current.bio,
      bioPa: current.bioPa,
      bioHi: current.bioHi,
      image: current.image,
      photos: current.photos,
      events: current.events.filter((event) => event.title.trim()),
      videos: linesToArray(current.videosText),
      featured: current.featured,
      published: current.published,
      sortOrder: current.sortOrder,
      bookable: current.bookable,
      genres: csvToArray(current.genresText),
      languages: csvToArray(current.languagesText),
      eventTypes: csvToArray(current.eventTypesText),
      budgetBand: current.budgetBand,
      firstWorkedYear: current.firstWorkedYear,
      sameAs: linesToArray(current.sameAsText),
      metaTitle: current.metaTitle,
      metaDescription: current.metaDescription,
    });
    setSaving(false);
    if (ok) setOpen(false);
  };

  const drafts = artists.filter((artist) => !artist.published).length;
  const visible = artists.filter(
    (artist) =>
      (filter === "all" || (filter === "published") === artist.published) &&
      matches(query, artist.name, artist.namePa, artist.role),
  );

  return (
    <div className="space-y-4">
      <Alert>
        <AlertDescription>
          Only publish an artist once the owner has confirmed the work and you have permission to
          use their name.
        </AlertDescription>
      </Alert>

      <Toolbar
        search={query}
        onSearch={setQuery}
        placeholder="Search artists"
        action={
          <Button onClick={openCreate}>
            <Plus /> New artist
          </Button>
        }
      >
        <FilterChips
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All", count: artists.length },
            { value: "published", label: "Published", count: artists.length - drafts },
            { value: "draft", label: "Drafts", count: drafts },
          ]}
        />
      </Toolbar>

      {loading ? (
        <ListSkeleton />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={MicVocal}
          title={artists.length === 0 ? "No artists yet" : "Nothing matches"}
          description={
            artists.length === 0
              ? "The singers you have done sound for. This is what sets you apart from every other sound company."
              : "Try a different search or filter."
          }
          action={
            artists.length === 0 ? (
              <Button onClick={openCreate}>
                <Plus /> Add an artist
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ItemList>
          {visible.map((artist) => (
            <ItemRow
              key={artist.id}
              thumb={<Thumb src={artist.image} round />}
              title={artist.name}
              meta={`${artist.events.length} events · ${artist.videos.length} videos · ${artist.photos.length} photos`}
              badges={
                <>
                  {artist.featured ? <StatusBadge tone="blue">Home page</StatusBadge> : null}
                  <StatusBadge tone={artist.published ? "green" : "amber"}>
                    {artist.published ? "Published" : "Draft"}
                  </StatusBadge>
                  <TranslationBadge pa={Boolean(artist.bioPa || !artist.bio)} hi={Boolean(artist.bioHi || !artist.bio)} />
                </>
              }
              onEdit={() => openEdit(artist)}
              onDelete={() => remove(artist.id)}
              deleteLabel={`Delete “${artist.name}”?`}
              viewHref={artist.published ? `/en/artists/${artist.slug}` : undefined}
            />
          ))}
        </ItemList>
      )}

      <EditorDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit artist" : "New artist"}
        footer={
          <EditorFooter
            form={form}
            setForm={setForm}
            localized={localized}
            saving={saving}
            onCancel={() => setOpen(false)}
            onSave={submit}
            saveLabel={editing ? "Save changes" : "Create artist"}
          />
        }
      >
        <div className="space-y-6">
          <FieldGroup title="Artist">
            <div className="grid gap-4 sm:grid-cols-2">
              <LocalizedField
                label="Name"
                form={form}
                setForm={setForm}
                keys={localized[0]}
                placeholder="Tarsem Jassar"
              />
              <LocalizedField
                label="Role"
                form={form}
                setForm={setForm}
                keys={localized[1]}
                placeholder="Punjabi singer"
              />
            </div>
            <LocalizedField
              label="About the work"
              hint="What you did together: shows, sound setup, years."
              form={form}
              setForm={setForm}
              keys={localized[2]}
              multiline
              rows={5}
            />
          </FieldGroup>

          <FieldGroup title="Photos">
            <div className="grid gap-6 sm:grid-cols-[11rem_1fr]">
              <Field label="Portrait">
                <ImageUploader
                  value={form.image ? [form.image] : []}
                  onChange={(images) => setForm({ ...form, image: images[images.length - 1] ?? "" })}
                  multiple={false}
                />
              </Field>
              <Field label="Show photos with your sound">
                <ImageUploader value={form.photos} onChange={(photos) => setForm({ ...form, photos })} />
              </Field>
            </div>
          </FieldGroup>

          <FieldGroup title="Major events">
            <div className="space-y-2">
              {form.events.map((event, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[1fr_auto] gap-2 rounded-lg border p-2 sm:grid-cols-[1fr_1fr_6rem_auto] sm:border-0 sm:p-0"
                >
                  <Input
                    value={event.title}
                    onChange={(e) => setEvent(index, { title: e.target.value })}
                    placeholder="Live concert"
                    aria-label="Event name"
                    className="col-span-1"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setForm({ ...form, events: form.events.filter((_, i) => i !== index) })
                    }
                    aria-label="Remove event"
                    className="sm:order-last"
                  >
                    <X />
                  </Button>
                  <Input
                    value={event.place}
                    onChange={(e) => setEvent(index, { place: e.target.value })}
                    placeholder="Ludhiana"
                    aria-label="Place"
                  />
                  <Input
                    value={event.year}
                    inputMode="numeric"
                    onChange={(e) => setEvent(index, { year: e.target.value })}
                    placeholder="Year"
                    aria-label="Year"
                  />
                </div>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setForm({ ...form, events: [...form.events, { ...emptyEvent }] })}
            >
              <Plus /> Add event
            </Button>
          </FieldGroup>

          <FieldGroup title="Videos">
            <Field label="YouTube links" hint="One link per line.">
              <Textarea
                rows={3}
                value={form.videosText}
                onChange={(event) => setForm({ ...form, videosText: event.target.value })}
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </Field>
          </FieldGroup>

          <FieldGroup title="Booking and reach">
            <SwitchField
              label="Bookable through us"
              description="Only turn on if customers can actually book this artist through you."
              checked={form.bookable}
              onCheckedChange={(bookable) => setForm({ ...form, bookable })}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Genres" hint="Comma separated.">
                <Input
                  value={form.genresText}
                  onChange={(event) => setForm({ ...form, genresText: event.target.value })}
                  placeholder="Sufi, folk"
                />
              </Field>
              <Field label="Languages" hint="Comma separated.">
                <Input
                  value={form.languagesText}
                  onChange={(event) => setForm({ ...form, languagesText: event.target.value })}
                  placeholder="Punjabi, Hindi"
                />
              </Field>
              <Field label="Event types" hint="Comma separated.">
                <Input
                  value={form.eventTypesText}
                  onChange={(event) => setForm({ ...form, eventTypesText: event.target.value })}
                  placeholder="Wedding, college fest"
                />
              </Field>
              <Field label="Budget band" hint="A range, never an exact fee.">
                <Input
                  value={form.budgetBand}
                  onChange={(event) => setForm({ ...form, budgetBand: event.target.value })}
                  placeholder="₹2–5L"
                />
              </Field>
              <Field label="Working together since">
                <Input
                  inputMode="numeric"
                  value={form.firstWorkedYear}
                  onChange={(event) => setForm({ ...form, firstWorkedYear: event.target.value })}
                  placeholder="2016"
                />
              </Field>
            </div>
            <Field
              label="Profile links"
              hint="One per line: Spotify, YouTube, Instagram, Wikipedia. Helps Google and AI assistants connect you to the artist."
            >
              <Textarea
                rows={3}
                value={form.sameAsText}
                onChange={(event) => setForm({ ...form, sameAsText: event.target.value })}
                placeholder="https://open.spotify.com/artist/..."
              />
            </Field>
          </FieldGroup>

          <FieldGroup title="Search appearance" description="Optional. Defaults are generated from the name.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="SEO title" hint={`${form.metaTitle.length}/60`}>
                <Input
                  value={form.metaTitle}
                  onChange={(event) => setForm({ ...form, metaTitle: event.target.value })}
                />
              </Field>
              <Field label="SEO description" hint={`${form.metaDescription.length}/160`}>
                <Input
                  value={form.metaDescription}
                  onChange={(event) => setForm({ ...form, metaDescription: event.target.value })}
                />
              </Field>
            </div>
          </FieldGroup>

          <FieldGroup title="Visibility">
            <SwitchField
              label="Show on website"
              description="The owner has confirmed this work."
              checked={form.published}
              onCheckedChange={(published) => setForm({ ...form, published })}
            />
            <SwitchField
              label="Show on home page"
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
