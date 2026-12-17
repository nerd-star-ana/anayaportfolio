import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="eyebrow mb-4 justify-center">404</p>
        <h1 className="text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-tightest text-ink">
          This door leads nowhere.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted">
          The page you are looking for does not exist — but the four doors are
          still open.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bg transition-colors hover:bg-royal dark:bg-bg dark:text-ink dark:hover:bg-mint"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the doors
        </Link>
      </div>
    </section>
  );
}
