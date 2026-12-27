export default function Loading() {
  return (
    <div
      role="status"
      className="flex min-h-[60vh] items-center justify-center"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-logcol1" />
      <span className="sr-only">Chargement…</span>
    </div>
  );
}
