export default function MapPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-wider text-pip-green">MAP</h1>

      <div className="flex aspect-video items-center justify-center border border-pip-green/20 bg-pip-green-dark/30">
        <div className="space-y-2 text-center">
          <div className="text-4xl text-pip-green-dim">&#9678;</div>
          <p className="text-sm text-pip-green-dim">MAP MODULE</p>
          <p className="text-xs text-pip-green-dim">No cartographic data available</p>
        </div>
      </div>

      <p className="text-xs text-pip-green-dim italic">
        &gt; Map integration coming soon.
      </p>
    </div>
  );
}
