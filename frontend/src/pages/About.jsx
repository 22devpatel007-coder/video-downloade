export function About() {
  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6 py-8">
      <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">
        About MediaFlow
      </h1>
      <p className="text-text-secondary-light dark:text-text-secondary-dark">
        MediaFlow is a simple, fast way to download videos from supported
        platforms. Paste a link, choose a quality, and download — no clutter,
        no ads, no unnecessary steps.
      </p>
      <div>
        <h2 className="text-xl font-semibold mb-2 text-text-primary-light dark:text-text-primary-dark">
          Supported Platforms
        </h2>
        <ul className="list-disc list-inside text-text-secondary-light dark:text-text-secondary-dark space-y-1">
          <li>YouTube Videos</li>
          <li>YouTube Shorts</li>
          <li>Instagram Reels</li>
          <li>Instagram Videos</li>
        </ul>
      </div>
    </div>
  );
}