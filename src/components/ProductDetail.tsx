"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowLeft, MessageCircle, PhoneCall } from "lucide-react";
import OrderForm from "@/components/OrderForm";
import SectionTitle from "@/components/SectionTitle";
import SmartImage from "@/components/SmartImage";
import type { Dictionary, Locale } from "@/lib/i18n";
import { whatsappLink } from "@/lib/phone";
import { site } from "@/lib/site";
import { productDescription, productName, type Product } from "@/lib/types";

export default function ProductDetail({
  product,
  locale,
  t,
  children,
}: {
  product: Product;
  locale: Locale;
  t: Dictionary;
  /** Rendered above the enquiry form, e.g. the shows this product was used at. */
  children?: ReactNode;
}) {
  const [activeImage, setActiveImage] = useState(0);

  const images = product.images.length > 0 ? product.images : [""];
  const mainImage = images[activeImage] ?? images[0];
  const name = productName(product, locale);
  const description = productDescription(product, locale);
  const price = product.price || t.products.callForPrice;

  const whatsappUrl = whatsappLink(
    site.contacts[0].phoneRaw,
    `${t.whatsapp.product}: ${name}${product.price ? ` (${product.price})` : ""}\n${site.url}${
      product.images[0] ?? ""
    }`,
  );

  return (
    <div className="band-white section">
      <div className="container-x">
        <Link
          href={`/${locale}#products`}
          className="inline-flex items-center gap-2 text-base font-semibold text-fg hover:text-brand-600"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
          {t.actions.backToProducts}
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface">
              <SmartImage
                src={mainImage || undefined}
                alt={name}
                label={name}
                priority
                className="h-full w-full object-contain"
                wrapperClassName="aspect-4/3 w-full"
              />
            </div>

            {images.length > 1 ? (
              <div className="mt-4 grid grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`${name} ${index + 1}`}
                    className={`overflow-hidden rounded-xl border-2 transition-colors ${
                      index === activeImage ? "border-brand-400" : "border-line"
                    }`}
                  >
                    <SmartImage
                      src={image}
                      alt={`${name} ${index + 1}`}
                      label={name}
                      className="h-full w-full object-cover"
                      wrapperClassName="aspect-square w-full"
                    />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <span className="inline-flex rounded-full border border-line bg-surface px-4 py-2 text-base font-semibold text-fg">
              {t.products.categories[product.category]}
            </span>

            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              {name}
            </h2>

            {product.company ? (
              <p className="mt-3 text-base text-subtle">{product.company}</p>
            ) : null}

            <p className="mt-5 font-display text-3xl font-extrabold text-brand-600">{price}</p>

            {product.power ? (
              <p className="mt-5 inline-flex rounded-xl border border-line bg-surface px-4 py-3 text-base font-semibold text-fg">
                {product.power}
              </p>
            ) : null}

            {description ? (
              <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-fg">
                {description}
              </p>
            ) : null}

            <div className="mt-8 flex flex-col gap-3">
              <a href="#order" className="btn btn-primary w-full">
                {t.actions.orderThis}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn w-full bg-emerald-600 text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                {t.actions.whatsappProduct}
              </a>
              <a href={`tel:${site.contacts[0].phoneRaw}`} className="btn btn-ghost w-full">
                <PhoneCall className="h-5 w-5" aria-hidden />
                {t.actions.callNow}
              </a>
            </div>

            <dl className="mt-10 space-y-4 border-t border-line pt-8 text-base">
              <div className="flex justify-between gap-4">
                <dt className="text-subtle">{t.form.product}</dt>
                <dd className="text-right font-semibold text-fg">{name}</dd>
              </div>
              {product.company ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-subtle">Company</dt>
                  <dd className="text-right font-semibold text-fg">{product.company}</dd>
                </div>
              ) : null}
              <div className="flex justify-between gap-4">
                <dt className="text-subtle">{t.products.budget}</dt>
                <dd className="text-right font-semibold text-fg">{price}</dd>
              </div>
            </dl>
          </div>
        </div>

        {product.specification ? (
          <section id="specifications" className="mt-16 scroll-mt-40">
            <h2 className="font-display text-2xl font-bold text-fg">
              {t.products.specifications}
            </h2>
            <div
              className="product-specs mt-5 overflow-hidden rounded-2xl border border-line text-base text-fg"
              dangerouslySetInnerHTML={{ __html: product.specification }}
            />
          </section>
        ) : null}

        {children}

        <section id="order" className="mt-20 scroll-mt-40 pb-24">
          <SectionTitle eyebrow={t.form.title} title={t.form.subtitle} />
          <div className="mx-auto mt-10 max-w-3xl">
            <OrderForm
              locale={locale}
              t={t}
              productId={product.id}
              productName={name}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
