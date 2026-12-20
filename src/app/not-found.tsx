import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#121212] px-6 text-white">
      <div className="dark-card w-full max-w-md p-8">
        <div className="font-mono-meta text-[12px] text-[#9e9e9e]">404</div>
        <h1 className="mt-2 text-[24px] font-medium leading-[1.2] text-white">
          Page not found
        </h1>
        <p className="mt-2 text-[14px] leading-[1.6] text-[#cbcbcb]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="btn-primary inline-flex h-10 items-center gap-2 px-4 text-[14px] font-medium"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            <span>Back to portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
