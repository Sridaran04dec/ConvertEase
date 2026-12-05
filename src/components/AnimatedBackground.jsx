/** Fixed, decorative animated background (soft moving color blobs + dotted grid). */
export default function AnimatedBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
      <span className="blob blob-4" />
      <span className="ambient-grid" />
    </div>
  );
}
