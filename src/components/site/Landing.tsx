import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Building blocks shared by the SEO landing pages (Urbania rental and Dindigul routes). */

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
            {item.href ? (
              <Link href={item.href} className="hover:text-gold-300">{item.name}</Link>
            ) : (
              <span aria-current="page" className="text-white/85">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function LandingSectionHeading({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3">
        <span className="gold-rule" />
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-600">{label}</p>
      </div>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-navy-900 sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </div>
  );
}

export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="mt-10 divide-y divide-navy-100 rounded-3xl bg-white shadow-card ring-1 ring-navy-100">
      {faqs.map((f) => (
        <details key={f.question} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
            <h3>{f.question}</h3>
            <span aria-hidden className="text-2xl leading-none text-gold-600 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 leading-relaxed text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
