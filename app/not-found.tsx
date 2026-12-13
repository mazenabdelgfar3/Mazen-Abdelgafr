import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col justify-between bg-canvas px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <p className="caption-1 font-mono text-muted">404</p>

      <div className="mx-auto w-full max-w-7xl">
        <h1 className="heading-1 max-w-[680px]">الصفحة مش موجودة</h1>
        <p className="body-7 mt-6 max-w-xl text-muted">
          الرابط اللي فتحته مش صح، أو الصفحة اتشالت.
        </p>
        <Link
          href="/"
          className="button-md mt-8 inline-flex rounded-lg bg-accent px-3 py-2 text-white transition duration-300 ease-base hover:bg-accent-hover active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          ارجع للرئيسية
        </Link>
      </div>

      <p className="caption-1 text-muted">
        <span dir="ltr" className="font-mono">
          @mazenabdelgafar
        </span>
      </p>
    </main>
  );
}
