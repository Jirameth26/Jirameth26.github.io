import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="ambient-mesh flex min-h-screen items-center justify-center px-4 text-[#1D1D1F]">
      <div className="glass-card w-full max-w-md p-8 text-center sm:p-10">
        <div className="mx-auto inline-flex rounded-full border border-[#1B365D]/15 bg-[#1B365D]/[0.07] px-3.5 py-1 text-xs font-semibold text-[#1B365D]">
          404 · Page Not Found
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#1D1D1F]">
          Page not found
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#5A6270]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="btn-navy-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
