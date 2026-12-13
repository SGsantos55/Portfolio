export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only rounded-sm bg-accent px-4 py-2 font-medium text-accent-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20"
    >
      Skip to content
    </a>
  );
}
