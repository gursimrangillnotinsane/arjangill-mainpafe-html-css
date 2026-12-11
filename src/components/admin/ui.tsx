"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ImageOff,
  ImagePlus,
  Languages,
  Loader2,
  MoreHorizontal,
  Pencil,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  applyTranslations,
  translationCoverage,
  useTranslation,
  type LocalizedKeys,
} from "@/components/admin/translation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ data */

type Identified = { id: number };

/**
 * Loads a collection from the CMS API and wraps save/delete with toasts, so
 * every manager handles errors the same way.
 */
export function useCollection<T extends Identified>(endpoint: string, key: string, noun: string) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const router = useRouter();

  const reload = useCallback(async () => {
    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!response.ok) throw new Error();
      const data = (await response.json()) as Record<string, T[]>;
      setItems(data[key] ?? []);
      setFailed(false);
    } catch {
      setFailed(true);
      toast.error(`Could not load ${noun}s.`);
    } finally {
      setLoading(false);
    }
  }, [endpoint, key, noun, router]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch
    void reload();
  }, [reload]);

  const save = useCallback(
    async (id: number | null, payload: unknown): Promise<boolean> => {
      try {
        const response = await fetch(id === null ? endpoint : `${endpoint}/${id}`, {
          method: id === null ? "POST" : "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (response.status === 401) {
          toast.error("Your session expired. Sign in again.");
          return false;
        }
        if (!response.ok) {
          const data = (await response.json().catch(() => ({}))) as { error?: string };
          toast.error(data.error ?? `Could not save the ${noun}.`);
          return false;
        }
        toast.success(id === null ? `${capitalize(noun)} created` : "Changes saved");
        await reload();
        return true;
      } catch {
        toast.error("Network error. Your changes were not saved.");
        return false;
      }
    },
    [endpoint, noun, reload],
  );

  const remove = useCallback(
    async (id: number) => {
      const previous = items;
      setItems((current) => current.filter((item) => item.id !== id));
      const response = await fetch(`${endpoint}/${id}`, { method: "DELETE" }).catch(() => null);
      if (!response?.ok) {
        setItems(previous);
        toast.error(`Could not delete the ${noun}.`);
        return;
      }
      toast.success(`${capitalize(noun)} deleted`);
    },
    [endpoint, items, noun],
  );

  return { items, setItems, loading, failed, reload, save, remove };
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/* ---------------------------------------------------------------- fields */

export function Field({
  label,
  hint,
  htmlFor,
  children,
  className,
}: {
  label: string;
  hint?: ReactNode;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </Label>
      {children}
      {hint ? <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function FieldGroup({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("space-y-4 border-t pt-6 first:border-t-0 first:pt-0", className)}>
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        {description ? (
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function SwitchField({
  label,
  description,
  checked,
  onCheckedChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4 rounded-lg border bg-background p-3">
      <div className="grid gap-1">
        <Label htmlFor={id} className="text-sm font-medium">
          {label}
        </Label>
        {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}

export function SimpleSelect<V extends string>({
  value,
  onValueChange,
  options,
  placeholder,
  id,
}: {
  value: V;
  onValueChange: (value: V) => void;
  options: readonly { value: V; label: string }[];
  placeholder?: string;
  id?: string;
}) {
  return (
    <Select value={value} onValueChange={(next) => onValueChange(next as V)}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const LANGS = [
  { code: "en", label: "English", short: "EN" },
  { code: "pa", label: "ਪੰਜਾਬੀ", short: "PA" },
  { code: "hi", label: "हिन्दी", short: "HI" },
] as const;

/**
 * One field in three languages. English is the source; the Punjabi and Hindi
 * tabs can be filled by hand or with the translate button.
 */
export function LocalizedField<F extends Record<string, unknown>>({
  label,
  hint,
  form,
  setForm,
  keys,
  multiline = false,
  rows = 3,
  mono = false,
  placeholder,
}: {
  label: string;
  hint?: ReactNode;
  form: F;
  setForm: Dispatch<SetStateAction<F>>;
  keys: LocalizedKeys<F>;
  multiline?: boolean;
  rows?: number;
  mono?: boolean;
  placeholder?: string;
}) {
  const id = useId();
  const [lang, setLang] = useState<(typeof LANGS)[number]["code"]>("en");
  const [busy, setBusy] = useState(false);
  const { enabled, translate } = useTranslation();

  const index = LANGS.findIndex((entry) => entry.code === lang);
  const key = keys[index];
  const value = typeof form[key] === "string" ? (form[key] as string) : "";
  const english = typeof form[keys[0]] === "string" ? (form[keys[0]] as string) : "";

  const update = (next: string) => setForm((current) => ({ ...current, [key]: next }));

  const runTranslate = async () => {
    setBusy(true);
    const result = await applyTranslations(form, [keys], translate, { onlyMissing: false });
    setBusy(false);
    if (!result) return;
    setForm((current) => ({
      ...current,
      [keys[1]]: result.form[keys[1]],
      [keys[2]]: result.form[keys[2]],
    }));
    toast.success(`Translated “${label}”`);
  };

  const Control = multiline ? Textarea : Input;

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Label htmlFor={id} className="text-sm font-medium">
          {label}
        </Label>
        <div className="flex items-center gap-1">
          <div role="tablist" aria-label={`${label} language`} className="flex rounded-md bg-muted p-0.5">
            {LANGS.map((entry, i) => {
              const filled =
                typeof form[keys[i]] === "string" && (form[keys[i]] as string).trim() !== "";
              return (
                <button
                  key={entry.code}
                  type="button"
                  role="tab"
                  aria-selected={lang === entry.code}
                  onClick={() => setLang(entry.code)}
                  className={cn(
                    "relative rounded px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground",
                    lang === entry.code && "bg-background text-foreground shadow-sm",
                  )}
                >
                  {entry.short}
                  {i > 0 && english.trim() ? (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute -top-0.5 -right-0.5 size-1.5 rounded-full",
                        filled ? "bg-emerald-500" : "bg-amber-400",
                      )}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
          {enabled ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={runTranslate}
                  disabled={busy || !english.trim()}
                  aria-label={`Translate ${label} to Punjabi and Hindi`}
                >
                  {busy ? <Loader2 className="animate-spin" /> : <Languages />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>Translate English to Punjabi and Hindi</TooltipContent>
            </Tooltip>
          ) : null}
        </div>
      </div>
      <Control
        id={id}
        value={value}
        rows={multiline ? rows : undefined}
        onChange={(event: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) =>
          update(event.target.value)
        }
        placeholder={lang === "en" ? placeholder : english ? `${english.slice(0, 60)}${english.length > 60 ? "…" : ""}` : undefined}
        lang={lang}
        className={cn(
          lang === "pa" && "font-gurmukhi",
          lang === "hi" && "font-devanagari",
          mono && lang === "en" && "font-mono text-[0.85rem]",
        )}
      />
      {hint || lang !== "en" ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {lang !== "en" ? "Leave empty to show the English text on this language’s pages." : hint}
        </p>
      ) : null}
    </div>
  );
}

/* ---------------------------------------------------------------- images */

/** An <img> that hides itself when the file is missing instead of showing a broken icon. */
export function SafeImg({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className={cn("flex items-center justify-center bg-muted text-muted-foreground", className)}>
        <ImageOff className="size-4" />
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />
  );
}

/**
 * Shrinks large photos in the browser before upload: phone pictures are often
 * 5+ MB, over Vercel's 4.5 MB request limit, and far bigger than the site needs.
 * GIFs and small files are sent unchanged.
 */
async function prepareUpload(file: File): Promise<File> {
  const MAX_SIDE = 2400;
  if (file.type === "image/gif" || typeof createImageBitmap !== "function") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= 1.5 * 1024 * 1024) {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85),
    );
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

export function ImageUploader({
  value,
  onChange,
  multiple = true,
}: {
  value: string[];
  onChange: (images: string[]) => void;
  multiple?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(0);
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (files: FileList | File[] | null) => {
    const list = Array.from(files ?? []).filter((file) => file.type.startsWith("image/"));
    if (list.length === 0) return;
    const batch = multiple ? list : list.slice(0, 1);
    setUploading(batch.length);

    const results = await Promise.all(
      batch.map(async (file) => {
        const form = new FormData();
        form.append("file", await prepareUpload(file));
        try {
          const response = await fetch("/api/upload", { method: "POST", body: form });
          const data = (await response.json()) as { url?: string; error?: string };
          if (!response.ok || !data.url) throw new Error(data.error ?? "Upload failed");
          return data.url;
        } catch (error) {
          toast.error(`${file.name}: ${error instanceof Error ? error.message : "Upload failed"}`);
          return null;
        } finally {
          setUploading((count) => count - 1);
        }
      }),
    );

    const uploaded = results.filter((url): url is string => Boolean(url));
    if (uploaded.length > 0) onChange(multiple ? [...value, ...uploaded] : uploaded.slice(-1));
    if (inputRef.current) inputRef.current.value = "";
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        void handleFiles(event.dataTransfer.files);
      }}
      className={cn(
        "rounded-xl border border-dashed p-3 transition-colors",
        dragging && "border-primary bg-primary/5",
      )}
    >
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {value.map((image, index) => (
          <div
            key={image}
            className="group relative aspect-square overflow-hidden rounded-lg border bg-muted"
          >
            <SafeImg src={image} className="h-full w-full object-cover" />
            {multiple && index === 0 && value.length > 1 ? (
              <Badge className="absolute bottom-1.5 left-1.5 gap-1 px-1.5 py-0 text-[0.65rem]">
                <Star className="size-3" /> Cover
              </Badge>
            ) : null}
            <div className="absolute inset-x-1.5 top-1.5 flex justify-between gap-1">
              {multiple && value.length > 1 ? (
                <div className="flex gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-xs"
                    onClick={() => move(index, index - 1)}
                    disabled={index === 0}
                    aria-label="Move earlier"
                  >
                    <ArrowLeft />
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-xs"
                    onClick={() => move(index, index + 1)}
                    disabled={index === value.length - 1}
                    aria-label="Move later"
                  >
                    <ArrowRight />
                  </Button>
                </div>
              ) : (
                <span />
              )}
              <Button
                type="button"
                variant="secondary"
                size="icon-xs"
                onClick={() => onChange(value.filter((entry) => entry !== image))}
                aria-label="Remove image"
              >
                <X />
              </Button>
            </div>
          </div>
        ))}

        {multiple || value.length === 0 ? (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading > 0}
            className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-lg border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-60"
          >
            {uploading > 0 ? (
              <Loader2 className="size-5 animate-spin" />
            ) : (
              <ImagePlus className="size-5" />
            )}
            <span className="text-xs font-medium">
              {uploading > 0 ? `Uploading ${uploading}` : multiple ? "Add photos" : "Add photo"}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-lg border bg-background text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {uploading > 0 ? <Loader2 className="size-5 animate-spin" /> : <ImagePlus className="size-5" />}
            Replace
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
        multiple={multiple}
        hidden
        onChange={(event) => handleFiles(event.target.files)}
      />
      <p className="mt-2 text-xs text-muted-foreground">
        Drop images here or tap to choose. JPG, PNG, WebP up to 8 MB
        {multiple ? ". The first photo is the cover." : "."}
      </p>
    </div>
  );
}

/* --------------------------------------------------------------- editor */

/**
 * The create/edit sheet used by every manager. Full screen on phones, a
 * centered dialog on larger screens, with a sticky header and footer.
 */
export function EditorDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  wide = true,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer: ReactNode;
  wide?: boolean;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onInteractOutside={(event) => event.preventDefault()}
        className={cn(
          "flex h-dvh max-h-dvh w-full max-w-full flex-col gap-0 rounded-none p-0 sm:h-auto sm:max-h-[90dvh] sm:rounded-xl",
          wide ? "sm:max-w-3xl" : "sm:max-w-xl",
        )}
      >
        <DialogHeader className="shrink-0 border-b px-5 py-4 text-left sm:px-6">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className={description ? undefined : "sr-only"}>
            {description ?? title}
          </DialogDescription>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
        <div className="shrink-0 border-t bg-muted/40 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
          {footer}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Footer for an editor: translation controls on the left, cancel/save on the
 * right. `onSave` receives the form after any automatic translation.
 */
export function EditorFooter<F extends Record<string, unknown>>({
  form,
  setForm,
  localized,
  saving,
  onCancel,
  onSave,
  saveLabel,
}: {
  form: F;
  setForm: Dispatch<SetStateAction<F>>;
  localized: readonly LocalizedKeys<F>[];
  saving: boolean;
  onCancel: () => void;
  onSave: (form: F) => void | Promise<void>;
  saveLabel: string;
}) {
  const { enabled, autoTranslate, setAutoTranslate, translate } = useTranslation();
  const [translating, setTranslating] = useState(false);
  const coverage = translationCoverage(form, localized);
  const missing = coverage.total - coverage.done;

  const fillMissing = async (current: F) => {
    setTranslating(true);
    const result = await applyTranslations(current, localized, translate, { onlyMissing: true });
    setTranslating(false);
    if (result && result.count > 0) {
      setForm(result.form);
      toast.success(`Filled ${result.count} translation${result.count === 1 ? "" : "s"}`);
    }
    return result;
  };

  const save = async () => {
    let current = form;
    if (enabled && autoTranslate && missing > 0) {
      const result = await fillMissing(form);
      // A failed translation should not block saving the English content.
      if (result) current = result.form;
    }
    await onSave(current);
  };

  const busy = saving || translating;

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        {localized.length > 0 ? (
          enabled ? (
            <>
              <label className="flex items-center gap-2">
                <Switch checked={autoTranslate} onCheckedChange={setAutoTranslate} />
                Auto-translate on save
              </label>
              {missing > 0 ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => void fillMissing(form)}
                  disabled={busy}
                  className="h-7 px-2 text-xs"
                >
                  <Sparkles /> Fill {missing} missing
                </Button>
              ) : coverage.total > 0 ? (
                <span className="text-emerald-700">All translated</span>
              ) : null}
            </>
          ) : missing > 0 ? (
            <span>{missing} translation{missing === 1 ? "" : "s"} missing</span>
          ) : null
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:flex">
        <Button type="button" variant="outline" onClick={onCancel} disabled={busy}>
          Cancel
        </Button>
        <Button type="button" onClick={save} disabled={busy}>
          {busy ? <Loader2 className="animate-spin" /> : null}
          {translating ? "Translating…" : saving ? "Saving…" : saveLabel}
        </Button>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- lists */

export function Toolbar({
  search,
  onSearch,
  placeholder = "Search",
  children,
  action,
}: {
  search?: string;
  onSearch?: (value: string) => void;
  placeholder?: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        {onSearch ? (
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              placeholder={placeholder}
              className="pl-9"
            />
          </div>
        ) : null}
        {children}
      </div>
      {action}
    </div>
  );
}

export function FilterChips<V extends string>({
  value,
  onChange,
  options,
}: {
  value: V;
  onChange: (value: V) => void;
  options: readonly { value: V; label: string; count?: number }[];
}) {
  return (
    <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:pb-0">
      {options.map((option) => (
        <Button
          key={option.value}
          type="button"
          size="sm"
          variant={value === option.value ? "default" : "outline"}
          onClick={() => onChange(option.value)}
          className="shrink-0 rounded-full"
        >
          {option.label}
          {option.count !== undefined ? (
            <span className={cn("tabular-nums", value === option.value ? "opacity-70" : "text-muted-foreground")}>
              {option.count}
            </span>
          ) : null}
        </Button>
      ))}
    </div>
  );
}

export function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="divide-y rounded-xl border bg-background">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-4 p-4">
          <Skeleton className="size-12 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed bg-background px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-muted">
        <Icon className="size-5 text-muted-foreground" />
      </span>
      <h3 className="mt-4 font-semibold">{title}</h3>
      {description ? (
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ItemList({ children }: { children: ReactNode }) {
  return <ul className="divide-y overflow-hidden rounded-xl border bg-background">{children}</ul>;
}

export function Thumb({ src, round = false, wide = false }: { src?: string; round?: boolean; wide?: boolean }) {
  return (
    <span
      className={cn(
        "block shrink-0 overflow-hidden border bg-muted",
        round ? "size-12 rounded-full" : wide ? "h-12 w-16 rounded-lg" : "size-12 rounded-lg",
      )}
    >
      {src ? <SafeImg src={src} className="h-full w-full object-cover" /> : null}
    </span>
  );
}

/**
 * A list row: tap anywhere to edit; secondary actions live in a menu so the
 * row stays readable on a phone.
 */
export function ItemRow({
  thumb,
  title,
  meta,
  badges,
  onEdit,
  onDelete,
  deleteLabel,
  viewHref,
  extraActions,
}: {
  thumb?: ReactNode;
  title: ReactNode;
  meta?: ReactNode;
  badges?: ReactNode;
  onEdit: () => void;
  onDelete: () => void;
  deleteLabel: string;
  viewHref?: string;
  extraActions?: ReactNode;
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <li className="group flex items-center gap-3 p-3 transition-colors hover:bg-muted/50 sm:gap-4 sm:p-4">
      <button
        type="button"
        onClick={onEdit}
        className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4"
      >
        {thumb}
        <span className="min-w-0 flex-1">
          <span className="block truncate font-medium">{title}</span>
          {meta ? (
            <span className="mt-0.5 block truncate text-xs text-muted-foreground sm:text-sm">
              {meta}
            </span>
          ) : null}
          {badges ? <span className="mt-1.5 flex flex-wrap gap-1.5 sm:hidden">{badges}</span> : null}
        </span>
      </button>
      {badges ? <span className="hidden shrink-0 flex-wrap justify-end gap-1.5 sm:flex">{badges}</span> : null}
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={onEdit}
        aria-label="Edit"
        className="hidden sm:inline-flex"
      >
        <Pencil />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="ghost" size="icon-sm" aria-label="More actions">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onSelect={onEdit}>
            <Pencil /> Edit
          </DropdownMenuItem>
          {viewHref ? (
            <DropdownMenuItem asChild>
              <a href={viewHref} target="_blank" rel="noreferrer">
                <Search /> View on site
              </a>
            </DropdownMenuItem>
          ) : null}
          {extraActions}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => setConfirming(true)}>
            <Trash2 /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={deleteLabel}
        description="This cannot be undone."
        confirmLabel="Delete"
        onConfirm={onDelete}
      />
    </li>
  );
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel: string;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description ? <AlertDialogDescription>{description}</AlertDialogDescription> : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function StatusBadge({ tone, children }: { tone: "green" | "amber" | "blue" | "gray"; children: ReactNode }) {
  const tones = {
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    gray: "border-border bg-muted text-muted-foreground",
  } as const;
  return (
    <Badge variant="outline" className={cn("font-medium", tones[tone])}>
      {children}
    </Badge>
  );
}

/** Small "PA / HI" indicator for list rows. */
export function TranslationBadge({ pa, hi }: { pa: boolean; hi: boolean }) {
  if (pa && hi) return null;
  const missing = [!pa && "PA", !hi && "HI"].filter(Boolean).join(" ");
  return <StatusBadge tone="gray">No {missing}</StatusBadge>;
}

/** Filters a list by a free-text query over the given fields. */
export function matches(query: string, ...fields: (string | undefined | null)[]) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return fields.some((field) => field?.toLowerCase().includes(needle));
}
