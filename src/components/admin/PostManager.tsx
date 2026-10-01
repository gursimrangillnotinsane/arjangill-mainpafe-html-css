"use client";

import { useState } from "react";
import { Newspaper, Plus } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Post } from "@/lib/types";

type PostForm = {
  title: string;
  titlePa: string;
  titleHi: string;
  slug: string;
  excerpt: string;
  excerptPa: string;
  excerptHi: string;
  content: string;
  contentPa: string;
  contentHi: string;
  coverImage: string;
  published: boolean;
};

const localized: LocalizedKeys<PostForm>[] = [
  ["title", "titlePa", "titleHi"],
  ["excerpt", "excerptPa", "excerptHi"],
  ["content", "contentPa", "contentHi"],
];

const emptyForm: PostForm = {
  title: "",
  titlePa: "",
  titleHi: "",
  slug: "",
  excerpt: "",
  excerptPa: "",
  excerptHi: "",
  content: "",
  contentPa: "",
  contentHi: "",
  coverImage: "",
  published: true,
};

type Filter = "all" | "published" | "draft";

export default function PostManager() {
  const { items: posts, loading, save, remove } = useCollection<Post>("/api/posts", "posts", "post");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Post | null>(null);
  const [form, setForm] = useState<PostForm>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpen(true);
  };

  const openEdit = (post: Post) => {
    setEditing(post);
    setForm({
      title: post.title,
      titlePa: post.titlePa,
      titleHi: post.titleHi,
      slug: post.slug,
      excerpt: post.excerpt,
      excerptPa: post.excerptPa,
      excerptHi: post.excerptHi,
      content: post.content,
      contentPa: post.contentPa,
      contentHi: post.contentHi,
      coverImage: post.coverImage,
      published: post.published,
    });
    setOpen(true);
  };

  const submit = async (current: PostForm) => {
    if (!current.title.trim()) {
      toast.error("A title is required.");
      return;
    }
    setSaving(true);
    const ok = await save(editing?.id ?? null, current);
    setSaving(false);
    if (ok) setOpen(false);
  };

  const drafts = posts.filter((post) => !post.published).length;
  const visible = posts.filter(
    (post) =>
      (filter === "all" || (filter === "published") === post.published) &&
      matches(query, post.title, post.slug),
  );

  return (
    <div className="space-y-4">
      <Toolbar
        search={query}
        onSearch={setQuery}
        placeholder="Search posts"
        action={
          <Button onClick={openCreate}>
            <Plus /> New post
          </Button>
        }
      >
        <FilterChips
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All", count: posts.length },
            { value: "published", label: "Published", count: posts.length - drafts },
            { value: "draft", label: "Drafts", count: drafts },
          ]}
        />
      </Toolbar>

      {loading ? (
        <ListSkeleton rows={3} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={Newspaper}
          title={posts.length === 0 ? "No posts yet" : "Nothing matches"}
          description={
            posts.length === 0
              ? "Answer the questions customers ask you on the phone. Each post helps people find you on Google."
              : "Try a different search or filter."
          }
          action={
            posts.length === 0 ? (
              <Button onClick={openCreate}>
                <Plus /> Write a post
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ItemList>
          {visible.map((post) => (
            <ItemRow
              key={post.id}
              thumb={<Thumb src={post.coverImage} wide />}
              title={post.title}
              meta={`/blog/${post.slug}`}
              badges={
                <>
                  <StatusBadge tone={post.published ? "green" : "amber"}>
                    {post.published ? "Published" : "Draft"}
                  </StatusBadge>
                  <TranslationBadge pa={Boolean(post.contentPa)} hi={Boolean(post.contentHi)} />
                </>
              }
              onEdit={() => openEdit(post)}
              onDelete={() => remove(post.id)}
              deleteLabel={`Delete “${post.title}”?`}
              viewHref={post.published ? `/en/blog/${post.slug}` : undefined}
            />
          ))}
        </ItemList>
      )}

      <EditorDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit post" : "New post"}
        footer={
          <EditorFooter
            form={form}
            setForm={setForm}
            localized={localized}
            saving={saving}
            onCancel={() => setOpen(false)}
            onSave={submit}
            saveLabel={editing ? "Save changes" : form.published ? "Publish post" : "Save draft"}
          />
        }
      >
        <div className="space-y-6">
          <FieldGroup title="Post">
            <LocalizedField label="Title" form={form} setForm={setForm} keys={localized[0]} />
            <LocalizedField
              label="Summary"
              hint="One or two sentences. Shown in lists and in Google results."
              form={form}
              setForm={setForm}
              keys={localized[1]}
              multiline
              rows={2}
            />
            <LocalizedField
              label="Article"
              hint="Markdown works: ## Heading, **bold**, - list items, [link](https://...)."
              form={form}
              setForm={setForm}
              keys={localized[2]}
              multiline
              rows={12}
            />
          </FieldGroup>

          <FieldGroup title="Cover image">
            <ImageUploader
              value={form.coverImage ? [form.coverImage] : []}
              onChange={(images) => setForm({ ...form, coverImage: images[images.length - 1] ?? "" })}
              multiple={false}
            />
          </FieldGroup>

          <FieldGroup title="Publishing">
            <Field label="Web address" hint="Leave blank to generate it from the English title.">
              <div className="flex items-center rounded-md border shadow-xs focus-within:ring-[3px] focus-within:ring-ring/50">
                <span className="pl-3 text-sm text-muted-foreground">/blog/</span>
                <Input
                  value={form.slug}
                  onChange={(event) => setForm({ ...form, slug: event.target.value })}
                  className="border-0 pl-1 shadow-none focus-visible:ring-0"
                  placeholder="wedding-sound-checklist"
                />
              </div>
            </Field>
            <SwitchField
              label="Published"
              description="Drafts are only visible here."
              checked={form.published}
              onCheckedChange={(published) => setForm({ ...form, published })}
            />
          </FieldGroup>
        </div>
      </EditorDialog>
    </div>
  );
}
