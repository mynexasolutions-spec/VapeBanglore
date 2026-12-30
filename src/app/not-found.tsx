import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { buildWhatsAppGenericLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="bg-background">
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <p className="text-8xl font-black leading-none tracking-tight text-accent sm:text-9xl">404</p>
        <h1 className="mt-6 text-2xl font-bold text-foreground sm:text-3xl">We can&rsquo;t find that page</h1>
        <p className="mt-3 max-w-md text-sm text-muted">
          The link may be old, or the product may no longer be available. Browse the shop, or message us and
          we&rsquo;ll help you find it.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground transition hover:opacity-90"
          >
            Back to Home
          </Link>
          <Link
            href="/shop"
            className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-bold text-foreground transition hover:bg-surface-2"
          >
            Browse Shop
          </Link>
          <a
            href={buildWhatsAppGenericLink("Hi, I couldn't find a page on your website. Can you help?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-sale px-6 py-3 text-sm font-bold text-background transition hover:opacity-90"
          >
            <Image src="/whatsapp.png" alt="" width={16} height={16} className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}
