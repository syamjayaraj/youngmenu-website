export default function StoreLoading() {
  return (
    <main
      className="flex min-h-screen items-center justify-center px-6"
      style={{ backgroundColor: "var(--theme-bg, #f7f0e7)" }}
    >
      <div className="text-center">
        <div
          className="mx-auto h-16 w-16 animate-spin rounded-full border-2 border-transparent"
          style={{
            borderTopColor: "var(--theme-accent, #c9a05d)",
            borderRightColor: "var(--theme-accent, #c9a05d)",
          }}
        />
        <p
          className="mt-6 text-xs font-semibold uppercase tracking-[0.28em]"
          style={{ color: "var(--theme-muted, #7a6557)" }}
        >
          Preparing your table
        </p>
      </div>
    </main>
  );
}
