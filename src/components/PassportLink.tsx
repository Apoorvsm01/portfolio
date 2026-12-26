"use client";

// Shown only in the copy of this site at /portfolio/old: forgets the hidden switch and goes back to the passport.
export function PassportLink() {
  if (process.env.NEXT_PUBLIC_EDITION !== "old") return null;
  return (
    <>
      <span aria-hidden="true">·</span>
      <a
        href="/portfolio/passport/"
        data-no-vt="" // this address is outside the copy, so the page transitions must leave the click alone
        className="min-h-[44px] inline-flex items-center hover:text-fg transition-colors"
        onClick={() => {
          try {
            localStorage.removeItem("portfolio-home");
          } catch {}
        }}
      >
        Passport edition
      </a>
    </>
  );
}
