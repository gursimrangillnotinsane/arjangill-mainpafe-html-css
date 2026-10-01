"use client";

import { useState } from "react";
import { PackagePlus, Plus } from "lucide-react";
import { toast } from "sonner";
import type { LocalizedKeys } from "@/components/admin/translation";
import {
  EditorDialog,
  EditorFooter,
  EmptyState,
  Field,
  FieldGroup,
  ImageUploader,
  ItemList,
  ItemRow,
  ListSkeleton,
  LocalizedField,
  Thumb,
  Toolbar,
  TranslationBadge,
  useCollection,
} from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Package } from "@/lib/types";

function splitLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

type PackageForm = {
  title: string;
  titlePa: string;
  titleHi: string;
  description: string;
  descriptionPa: string;
  descriptionHi: string;
  includesText: string;
  includesPaText: string;
  includesHiText: string;
  price: string;
  priceMin: string;
  image: string;
  sortOrder: number;
};

const localized: LocalizedKeys<PackageForm>[] = [
  ["title", "titlePa", "titleHi"],
  ["description", "descriptionPa", "descriptionHi"],
  ["includesText", "includesPaText", "includesHiText"],
];

const emptyForm: PackageForm = {
  title: "",
  titlePa: "",
  titleHi: "",
  description: "",
  descriptionPa: "",
  descriptionHi: "",
  includesText: "",
  includesPaText: "",
  includesHiText: "",
  price: "",
  priceMin: "",
  image: "",
  sortOrder: 0,
};

export default function PackageManager() {
  const { items: packages, loading, save, remove } = useCollection<Package>(
    "/api/packages",
    "packages",
    "package",
  );
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Package | null>(null);
  const [form, setForm] = useState<PackageForm>(emptyForm);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, sortOrder: packages.length });
    setOpen(true);
  };

  const openEdit = (pkg: Package) => {
    setEditing(pkg);
    setForm({
      title: pkg.title,
      titlePa: pkg.titlePa,
      titleHi: pkg.titleHi,
      description: pkg.description,
      descriptionPa: pkg.descriptionPa,
      descriptionHi: pkg.descriptionHi,
      includesText: pkg.includes.join("\n"),
      includesPaText: pkg.includesPa.join("\n"),
      includesHiText: pkg.includesHi.join("\n"),
      price: pkg.price,
      priceMin: pkg.priceMin === null ? "" : String(pkg.priceMin),
      image: pkg.image,
      sortOrder: pkg.sortOrder,
    });
    setOpen(true);
  };

  const submit = async (current: PackageForm) => {
    if (!current.title.trim()) {
      toast.error("A package title is required.");
      return;
    }
    setSaving(true);
    const ok = await save(editing?.id ?? null, {
      title: current.title,
      titlePa: current.titlePa,
      titleHi: current.titleHi,
      description: current.description,
      descriptionPa: current.descriptionPa,
      descriptionHi: current.descriptionHi,
      includes: splitLines(current.includesText),
      includesPa: splitLines(current.includesPaText),
      includesHi: splitLines(current.includesHiText),
      price: current.price,
      priceMin: current.priceMin.trim() === "" ? null : Number(current.priceMin.replace(/\D/g, "")),
      image: current.image,
      sortOrder: current.sortOrder,
    });
    setSaving(false);
    if (ok) setOpen(false);
  };

  return (
    <div className="space-y-4">
      <Toolbar
        action={
          <Button onClick={openCreate}>
            <Plus /> New package
          </Button>
        }
      >
        <p className="text-sm text-muted-foreground">
          Ready-made bundles shown on the home page and the packages page.
        </p>
      </Toolbar>

      {loading ? (
        <ListSkeleton rows={3} />
      ) : packages.length === 0 ? (
        <EmptyState
          icon={PackagePlus}
          title="No packages yet"
          description="Bundles like a wedding or gurdwara setup make it easy for customers to choose."
          action={
            <Button onClick={openCreate}>
              <Plus /> Add a package
            </Button>
          }
        />
      ) : (
        <ItemList>
          {packages.map((pkg) => (
            <ItemRow
              key={pkg.id}
              thumb={<Thumb src={pkg.image} wide />}
              title={pkg.title}
              meta={`${pkg.price || "Call for best price"} · ${pkg.includes.length} items included`}
              badges={<TranslationBadge pa={Boolean(pkg.titlePa)} hi={Boolean(pkg.titleHi)} />}
              onEdit={() => openEdit(pkg)}
              onDelete={() => remove(pkg.id)}
              deleteLabel={`Delete “${pkg.title}”?`}
              viewHref="/en/packages"
            />
          ))}
        </ItemList>
      )}

      <EditorDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit package" : "New package"}
        footer={
          <EditorFooter
            form={form}
            setForm={setForm}
            localized={localized}
            saving={saving}
            onCancel={() => setOpen(false)}
            onSave={submit}
            saveLabel={editing ? "Save changes" : "Create package"}
          />
        }
      >
        <div className="space-y-6">
          <FieldGroup title="Basics">
            <LocalizedField
              label="Title"
              form={form}
              setForm={setForm}
              keys={localized[0]}
              placeholder="Gurdwara package"
            />
            <LocalizedField
              label="Description"
              form={form}
              setForm={setForm}
              keys={localized[1]}
              multiline
            />
            <LocalizedField
              label="What is included"
              hint="One item per line."
              form={form}
              setForm={setForm}
              keys={localized[2]}
              multiline
              rows={5}
              placeholder={"2 top speakers with stands\n1 subwoofer\n8 channel mixer"}
            />
          </FieldGroup>

          <FieldGroup title="Price and order">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Price shown">
                <Input
                  value={form.price}
                  onChange={(event) => setForm({ ...form, price: event.target.value })}
                  placeholder="Call for best price"
                />
              </Field>
              <Field label="Price from (₹)">
                <Input
                  inputMode="numeric"
                  value={form.priceMin}
                  onChange={(event) => setForm({ ...form, priceMin: event.target.value })}
                  placeholder="45000"
                />
              </Field>
              <Field label="Sort order">
                <Input
                  type="number"
                  value={form.sortOrder}
                  onChange={(event) =>
                    setForm({ ...form, sortOrder: Number(event.target.value) || 0 })
                  }
                />
              </Field>
            </div>
          </FieldGroup>

          <FieldGroup title="Image">
            <ImageUploader
              value={form.image ? [form.image] : []}
              onChange={(images) => setForm({ ...form, image: images[images.length - 1] ?? "" })}
              multiple={false}
            />
          </FieldGroup>
        </div>
      </EditorDialog>
    </div>
  );
}
