"use client";

import { useState } from "react";
import { Package as PackageIcon, Plus } from "lucide-react";
import { toast } from "sonner";
import { ProductImport, SpecsEditor, type ImportedProduct } from "@/components/admin/SpecsEditor";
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
import { Input } from "@/components/ui/input";
import { specsToHtml } from "@/lib/specs";
import { categoryLabels, productCategories, type Product, type ProductCategory } from "@/lib/types";

type ProductForm = {
  name: string;
  namePa: string;
  nameHi: string;
  category: ProductCategory;
  company: string;
  model: string;
  power: string;
  price: string;
  priceMin: string;
  description: string;
  descriptionPa: string;
  descriptionHi: string;
  specification: string;
  images: string[];
  featured: boolean;
  sortOrder: number;
};

const localized: LocalizedKeys<ProductForm>[] = [
  ["name", "namePa", "nameHi"],
  ["description", "descriptionPa", "descriptionHi"],
];

const emptyForm: ProductForm = {
  name: "",
  namePa: "",
  nameHi: "",
  category: "amplifier",
  company: "",
  model: "",
  power: "",
  price: "",
  priceMin: "",
  description: "",
  descriptionPa: "",
  descriptionHi: "",
  specification: "",
  images: [],
  featured: false,
  sortOrder: 0,
};

function toForm(product: Product): ProductForm {
  return {
    name: product.name,
    namePa: product.namePa,
    nameHi: product.nameHi,
    category: product.category,
    company: product.company,
    model: product.model,
    power: product.power,
    price: product.price,
    priceMin: product.priceMin === null ? "" : String(product.priceMin),
    description: product.description,
    descriptionPa: product.descriptionPa,
    descriptionHi: product.descriptionHi,
    specification: product.specification,
    images: product.images,
    featured: product.featured,
    sortOrder: product.sortOrder,
  };
}

const categoryOptions = productCategories.filter(
  (entry): entry is { value: ProductCategory; label: string } => entry.value !== "all",
);

export default function ProductManager() {
  const { items: products, loading, save, remove } = useCollection<Product>(
    "/api/products",
    "products",
    "product",
  );
  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<ProductCategory | "all">("all");
  const [query, setQuery] = useState("");
  // Bumped after an import so the specs editor reloads its rows.
  const [specsVersion, setSpecsVersion] = useState(0);

  const applyImport = (product: ImportedProduct) => {
    setForm((current) => ({
      ...current,
      name: current.name || product.name,
      company: current.company || product.brand,
      model: current.model || product.model,
      power: current.power || product.power,
      description: current.description || product.summary,
      category:
        !editing && (product.category === "amplifier" || product.category === "mixer")
          ? product.category
          : current.category,
      specification: specsToHtml(product.specifications),
    }));
    setSpecsVersion((version) => version + 1);
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyForm, sortOrder: products.length });
    setOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setForm(toForm(product));
    setOpen(true);
  };

  const submit = async (current: ProductForm) => {
    if (!current.name.trim()) {
      toast.error("Product name is required.");
      return;
    }
    setSaving(true);
    const ok = await save(editing?.id ?? null, {
      ...current,
      priceMin: current.priceMin.trim() === "" ? null : Number(current.priceMin.replace(/\D/g, "")),
    });
    setSaving(false);
    if (ok) setOpen(false);
  };

  const visible = products.filter(
    (product) =>
      (filter === "all" || product.category === filter) &&
      matches(query, product.name, product.company, product.model),
  );

  return (
    <div className="space-y-4">
      <Toolbar
        search={query}
        onSearch={setQuery}
        placeholder="Search products"
        action={
          <Button onClick={openCreate}>
            <Plus /> New product
          </Button>
        }
      >
        <FilterChips
          value={filter}
          onChange={setFilter}
          options={productCategories.map((category) => ({
            ...category,
            count:
              category.value === "all"
                ? products.length
                : products.filter((product) => product.category === category.value).length,
          }))}
        />
      </Toolbar>

      {loading ? (
        <ListSkeleton />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={PackageIcon}
          title={products.length === 0 ? "No products yet" : "Nothing matches"}
          description={
            products.length === 0
              ? "Add amplifiers, mixers and your own gear so customers can find them."
              : "Try a different search or category."
          }
          action={
            products.length === 0 ? (
              <Button onClick={openCreate}>
                <Plus /> Add a product
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ItemList>
          {visible.map((product) => (
            <ItemRow
              key={product.id}
              thumb={<Thumb src={product.images[0]} />}
              title={product.name}
              meta={[categoryLabels[product.category], product.company, product.price]
                .filter(Boolean)
                .join(" · ")}
              badges={
                <>
                  {product.featured ? <StatusBadge tone="blue">Featured</StatusBadge> : null}
                  <TranslationBadge pa={Boolean(product.namePa)} hi={Boolean(product.nameHi)} />
                </>
              }
              onEdit={() => openEdit(product)}
              onDelete={() => remove(product.id)}
              deleteLabel={`Delete “${product.name}”?`}
              viewHref={`/en/product/${product.slug}`}
            />
          ))}
        </ItemList>
      )}

      <EditorDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit product" : "New product"}
        footer={
          <EditorFooter
            form={form}
            setForm={setForm}
            localized={localized}
            saving={saving}
            onCancel={() => setOpen(false)}
            onSave={submit}
            saveLabel={editing ? "Save changes" : "Create product"}
          />
        }
      >
        <div className="space-y-6">
          <ProductImport onImported={applyImport} />

          <FieldGroup title="Basics">
            <LocalizedField
              label="Name"
              form={form}
              setForm={setForm}
              keys={localized[0]}
              placeholder="RMX HD 4050 II"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category">
                <SimpleSelect
                  value={form.category}
                  onValueChange={(category) => setForm({ ...form, category })}
                  options={categoryOptions}
                />
              </Field>
              <Field label="Company">
                <Input
                  value={form.company}
                  onChange={(event) => setForm({ ...form, company: event.target.value })}
                />
              </Field>
              <Field label="Model">
                <Input
                  value={form.model}
                  onChange={(event) => setForm({ ...form, model: event.target.value })}
                />
              </Field>
              <Field label="Power rating">
                <Input
                  value={form.power}
                  onChange={(event) => setForm({ ...form, power: event.target.value })}
                  placeholder="2 x 1000W"
                />
              </Field>
            </div>
            <LocalizedField
              label="Description"
              form={form}
              setForm={setForm}
              keys={localized[1]}
              multiline
              rows={4}
            />
          </FieldGroup>

          <FieldGroup title="Photos">
            <ImageUploader value={form.images} onChange={(images) => setForm({ ...form, images })} />
          </FieldGroup>

          <FieldGroup title="Price">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Price shown" hint="Leave blank to show “Call for best price”.">
                <Input
                  value={form.price}
                  onChange={(event) => setForm({ ...form, price: event.target.value })}
                  placeholder="₹25,000 – ₹30,000"
                />
              </Field>
              <Field label="Price from (₹)" hint="Numbers only. Used by the budget filter.">
                <Input
                  inputMode="numeric"
                  value={form.priceMin}
                  onChange={(event) => setForm({ ...form, priceMin: event.target.value })}
                  placeholder="25000"
                />
              </Field>
            </div>
          </FieldGroup>

          <FieldGroup
            title="Specifications"
            description="Shown as a table on the product page. Import them from the maker's page above."
          >
            <SpecsEditor
              key={`${editing?.id ?? "new"}-${specsVersion}`}
              value={form.specification}
              onChange={(specification) => setForm((current) => ({ ...current, specification }))}
            />
          </FieldGroup>

          <FieldGroup title="Display">
            <SwitchField
              label="Featured"
              description="Shown first on the home page."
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
