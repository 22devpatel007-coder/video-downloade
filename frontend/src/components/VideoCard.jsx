import { Card } from "./Card";
import { QualitySelector } from "./QualitySelector";
import { Button } from "./Button";

function formatDuration(seconds) {
  if (!seconds) return "";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function VideoCard({
  title,
  thumbnail,
  duration,
  platform,
  formats = [],
  selectedFormatId,
  onSelectFormat,
  onDownload,
  isDownloading = false,
}) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="w-full aspect-video rounded-input overflow-hidden bg-black/5 dark:bg-white/5">
        <img
          src={thumbnail}
          alt={title ? `Thumbnail for ${title}` : "Video thumbnail"}
          className="w-full h-full object-cover"
          loading="lazy"
          width={1280}
          height={720}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div>
        <h3 className="font-semibold text-lg text-text-primary-light dark:text-text-primary-dark line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-1">
          {platform} {duration ? `· ${formatDuration(duration)}` : ""}
        </p>
      </div>

      <QualitySelector
        formats={formats}
        selectedId={selectedFormatId}
        onSelect={onSelectFormat}
      />

      <Button
        variant="primary"
        fullWidth
        disabled={!selectedFormatId}
        loading={isDownloading}
        onClick={onDownload}
        ariaLabel="Download selected quality"
      >
        Download
      </Button>
    </Card>
  );
}
