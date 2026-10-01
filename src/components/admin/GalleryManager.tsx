"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  FolderCog,
  Images,
  MoreHorizontal,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import type { LocalizedKeys } from "@/components/admin/translation";
import {
  ConfirmDialog,
  EditorDialog,
  EditorFooter,
  EmptyState,
  Field,
  FieldGroup,
  FilterChips,
  ImageUploader,
  LocalizedField,
  SafeImg,
  SimpleSelect,
  Toolbar,
  useCollection,
} from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import type { GalleryCategoryInfo, GalleryItem } from "@/lib/types";

type GalleryForm = {
  images: string[];
  category: string;
  caption: string;
  captionPa: string;
  captionHi: string;
  sortOrder: number;
};

type CategoryForm = { name: string; namePa: string; nameHi: string; sortOrder: number };

const localized: LocalizedKeys<GalleryForm>[] = [["caption", "captionPa", "captionHi"]];
const categoryLocalized: LocalizedKeys<CategoryForm>[] = [["name", "namePa", "nameHi"]];

/* -------------------------------------------------------------- categories */

function CategoryManager({
  open,
  onOpenChange,
  categories,
  items,
  onChanged,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: GalleryCategoryInfo[];
  items: GalleryItem[];
  onChanged: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<GalleryCategoryInfo | "new" | null>(null);
  const [form, setForm] = useState<CategoryForm>({ name: "", namePa: "", nameHi: "", sortOrder: 0 });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<GalleryCategoryInfo | null>(null);

  const startNew = () => {
    setEditing("new");
    setForm({ name: "", namePa: "", nameHi: "", sortOrder: categories.length });
  };
  const startEdit = (category: GalleryCategoryInfo) => {
    setEditing(category);
    setForm({
      name: category.name,
      namePa: category.namePa,
      nameHi: category.nameHi,
      sortOrder: category.sortOrder,
    });
  };

  const request = async (url: string, method: string, body?: unknown) => {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    }).catch(() => null);
    const data = (await response?.json().catch(() => ({}))) as { error?: string } | undefined;
    if (!response?.ok) {
      toast.error(data?.error ?? "Something went wrong.");
      return false;
    }
    return true;
  };

  const save = async (current: CategoryForm) => {
    if (!current.name.trim()) {
      toast.error("A category name is required.");
      return;
    }
    setSaving(true);
    const ok =
      editing === "new"
        ? await request("/api/gallery/categories", "POST", current)
        : editing
          ? await request(`/api/gallery/categories/${editing.id}`, "PUT", current)
          : false;
    setSaving(false);
    if (!ok) return;
    toast.success(editing === "new" ? "Category added" : "Category saved");
    setEditing(null);
    await onChanged();
  };

  const move = async (index: number, to: number) => {
    if (to < 0 || to >= categories.length) return;
    const order = [...categories];
    const [moved] = order.splice(index, 1);
    order.splice(to, 0, moved);
    // Persist the new order as 0..n.
    await Promise.all(
      order.map((category, position) =>
        category.sortOrder === position
          ? true
          : request(`/api/gallery/categories/${category.id}`, "PUT", { ...category, sortOrder: position }),
      ),
    );
    await onChanged();
  };

  const count = (slug: string) => items.filter((item) => item.category === slug).length;

  return (
    <>
      <EditorDialog
        open={open && editing === null}
        onOpenChange={onOpenChange}
        title="Gallery categories"
        description="Group photos on the gallery page: your shop, buses, deals and anything else."
        wide={false}
        footer={
          <div className="flex justify-between gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Done
            </Button>
            <Button type="button" onClick={startNew}>
              <Plus /> New category
            </Button>
          </div>
        }
      >
        <ul className="divide-y rounded-xl border">
          {categories.map((category, index) => (
            <li key={category.id} className="flex items-center gap-2 p-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{category.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {[category.namePa, category.nameHi].filter(Boolean).join(" · ") || "No translations yet"} ·{" "}
                  {count(category.slug)} photos
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => void move(index, index - 1)}
                disabled={index === 0}
                aria-label="Move up"
              >
                <ArrowUp />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => void move(index, index + 1)}
                disabled={index === categories.length - 1}
                aria-label="Move down"
              >
                <ArrowDown />
              </Button>
              <Button type="button" variant="ghost" size="icon-sm" onClick={() => startEdit(category)} aria-label="Edit">
                <Pencil />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setDeleting(category)}
                aria-label="Delete"
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>
      </EditorDialog>

      <EditorDialog
        open={open && editing !== null}
        onOpenChange={(value) => (value ? undefined : setEditing(null))}
        title={editing === "new" ? "New category" : "Edit category"}
        wide={false}
        footer={
          <EditorFooter
            form={form}
            setForm={setForm}
            localized={categoryLocalized}
            saving={saving}
            onCancel={() => setEditing(null)}
            onSave={save}
            saveLabel={editing === "new" ? "Add category" : "Save"}
          />
        }
      >
        <LocalizedField
          label="Name"
          hint="Shown as a filter on the gallery page."
          form={form}
          setForm={setForm}
          keys={categoryLocalized[0]}
          placeholder="Buses"
        />
      </EditorDialog>

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(value) => (value ? undefined : setDeleting(null))}
        title={deleting ? `Delete “${deleting.name}”?` : ""}
        description={
          deleting && count(deleting.slug) > 0
            ? `${count(deleting.slug)} photos use it. Move them to another category first.`
            : "This cannot be undone."
        }
        confirmLabel="Delete"
        onConfirm={async () => {
          if (deleting && (await request(`/api/gallery/categories/${deleting.id}`, "DELETE"))) {
            toast.success("Category deleted");
            await onChanged();
          }
          setDeleting(null);
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ photos */

export default function GalleryManager() {
  const { items, loading, save, remove, reload } = useCollection<GalleryItem>("/api/gallery", "items", "image");
  const [categories, setCategories] = useState<GalleryCategoryInfo[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [form, setForm] = useState<GalleryForm>({
    images: [],
    category: "shop",
    caption: "",
    captionPa: "",
    captionHi: "",
    sortOrder: 0,
  });
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<string>("all");
  const [deleting, setDeleting] = useState<GalleryItem | null>(null);
  const [managing, setManaging] = useState(false);

  const loadCategories = async () => {
    const response = await fetch("/api/gallery/categories", { cache: "no-store" }).catch(() => null);
    const data = (await response?.json().catch(() => ({}))) as { categories?: GalleryCategoryInfo[] };
    setCategories(data?.categories ?? []);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch
    void loadCategories();
  }, []);

  const nameOf = useMemo(() => {
    const map = new Map(categories.map((category) => [category.slug, category.name]));
    return (slug: string) => map.get(slug) ?? slug;
  }, [categories]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      images: [],
      category: filter === "all" ? (categories[0]?.slug ?? "shop") : filter,
      caption: "",
      captionPa: "",
      captionHi: "",
      sortOrder: items.length,
    });
    setOpen(true);
  };

  const openEdit = (item: GalleryItem) => {
    setEditing(item);
    setForm({
      images: [item.image],
      category: item.category,
      caption: item.caption,
      captionPa: item.captionPa,
      captionHi: item.captionHi,
      sortOrder: item.sortOrder,
    });
    setOpen(true);
  };

  const submit = async (current: GalleryForm) => {
    if (current.images.length === 0) {
      toast.error("Upload at least one image.");
      return;
    }
    setSaving(true);
    const base = {
      category: current.category,
      caption: current.caption,
      captionPa: current.captionPa,
      captionHi: current.captionHi,
      sortOrder: current.sortOrder,
    };

    if (editing) {
      const ok = await save(editing.id, { ...base, image: current.images[0] });
      setSaving(false);
      if (ok) setOpen(false);
      return;
    }

    // One gallery item per uploaded image.
    let failed = 0;
    for (const [index, image] of current.images.entries()) {
      const response = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...base, image, sortOrder: base.sortOrder + index }),
      }).catch(() => null);
      if (!response?.ok) failed += 1;
    }
    setSaving(false);
    await reload();
    if (failed > 0) {
      toast.error(`${failed} of ${current.images.length} images could not be added.`);
      return;
    }
    toast.success(`Added ${current.images.length} image${current.images.length === 1 ? "" : "s"} to the gallery`);
    setOpen(false);
  };

  const visible = filter === "all" ? items : items.filter((item) => item.category === filter);
  const categoryOptions = categories.map((category) => ({ value: category.slug, label: category.name }));

  return (
    <div className="space-y-4">
      <Toolbar
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setManaging(true)}>
              <FolderCog /> Categories
            </Button>
            <Button onClick={openCreate} disabled={categories.length === 0} className="flex-1 sm:flex-none">
              <Plus /> Add photos
            </Button>
          </div>
        }
      >
        <FilterChips
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All", count: items.length },
            ...categories.map((category) => ({
              value: category.slug,
              label: category.name,
              count: items.filter((item) => item.category === category.slug).length,
            })),
          ]}
        />
      </Toolbar>

      {loading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <Skeleton key={index} className="aspect-4/3 rounded-xl" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={Images}
          title="No photos here yet"
          description="Photos of your shop, buses, deals and team. Real photos build more trust than anything else on the site."
          action={
            <Button onClick={openCreate} disabled={categories.length === 0}>
              <Plus /> Add photos
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((item) => (
            <div key={item.id} className="group overflow-hidden rounded-xl border bg-background">
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="relative block aspect-4/3 w-full overflow-hidden bg-muted"
              >
                <SafeImg
                  src={item.image}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <Badge variant="secondary" className="absolute top-2 left-2">
                  {nameOf(item.category)}
                </Badge>
              </button>
              <div className="flex items-center justify-between gap-2 p-2 pl-3">
                <span className="truncate text-xs text-muted-foreground">{item.caption || "No caption"}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" aria-label="Photo actions">
                      <MoreHorizontal />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => openEdit(item)}>
                      <Pencil /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem variant="destructive" onSelect={() => setDeleting(item)}>
                      <Trash2 /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(value) => (value ? undefined : setDeleting(null))}
        title="Delete this photo?"
        description="It will be removed from the gallery. This cannot be undone."
        confirmLabel="Delete"
        onConfirm={() => {
          if (deleting) void remove(deleting.id);
          setDeleting(null);
        }}
      />

      <CategoryManager
        open={managing}
        onOpenChange={setManaging}
        categories={categories}
        items={items}
        onChanged={loadCategories}
      />

      <EditorDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit photo" : "Add gallery photos"}
        wide={false}
        footer={
          <EditorFooter
            form={form}
            setForm={setForm}
            localized={localized}
            saving={saving}
            onCancel={() => setOpen(false)}
            onSave={submit}
            saveLabel={editing ? "Save changes" : "Add to gallery"}
          />
        }
      >
        <div className="space-y-6">
          <FieldGroup
            title={editing ? "Photo" : "Photos"}
            description={editing ? undefined : "Each photo becomes its own gallery item."}
          >
            <ImageUploader
              value={form.images}
              onChange={(images) => setForm({ ...form, images })}
              multiple={!editing}
            />
          </FieldGroup>
          <FieldGroup title="Details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Category"
                hint={
                  <button
                    type="button"
                    onClick={() => setManaging(true)}
                    className="font-medium underline-offset-4 hover:underline"
                  >
                    Add or rename categories
                  </button>
                }
              >
                <SimpleSelect
                  value={form.category}
                  onValueChange={(category) => setForm({ ...form, category })}
                  options={categoryOptions}
                />
              </Field>
              <Field label="Sort order">
                <Input
                  type="number"
                  value={form.sortOrder}
                  onChange={(event) => setForm({ ...form, sortOrder: Number(event.target.value) || 0 })}
                />
              </Field>
            </div>
            <LocalizedField
              label="Caption"
              hint="Optional. Also used as the image description for Google and screen readers."
              form={form}
              setForm={setForm}
              keys={localized[0]}
              placeholder="Our new tour bus"
            />
          </FieldGroup>
        </div>
      </EditorDialog>
    </div>
  );
}
