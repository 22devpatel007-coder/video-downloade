import { useState } from 'react';
import { CheckCircle2, ChevronDown, Video, Volume2 } from 'lucide-react';

function formatFileSize(bytes) {
  if (!bytes) return '';
  const mb = bytes / (1024 * 1024);
  return mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${mb.toFixed(0)} MB`;
}

function isAudioOnly(format) {
  return format.audio && (format.video === false || !format.quality?.match(/\d/));
}

function groupByType(formats) {
  const withAudio = [];
  const videoOnly = [];
  const audioOnly = [];

  for (const format of formats) {
    if (isAudioOnly(format)) audioOnly.push(format);
    else if (format.audio) withAudio.push(format);
    else videoOnly.push(format);
  }

  return [
    { label: 'Video (with audio)', icon: Video, items: withAudio },
    { label: 'Video only', icon: Video, items: videoOnly },
    { label: 'Audio only', icon: Volume2, items: audioOnly },
  ].filter((group) => group.items.length > 0);
}

// Collapse same-quality entries (e.g. 720p MP4 + 720p WebM) into one row with variants.
function groupByQuality(items) {
  const map = new Map();
  for (const format of items) {
    const key = format.quality;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(format);
  }
  return Array.from(map.entries()).map(([quality, variants]) => ({ quality, variants }));
}

function QualityRow({ quality, variants, selectedId, onSelect }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasSingleVariant = variants.length === 1;
  const isAnyVariantSelected = variants.some((v) => v.id === selectedId);

  function handleRowClick() {
    if (hasSingleVariant) {
      onSelect(variants[0].id);
    } else {
      setIsExpanded((open) => !open);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleRowClick}
        aria-expanded={hasSingleVariant ? undefined : isExpanded}
        className={`
          w-full flex items-center justify-between gap-3
          px-4 py-3 rounded-card border transition-colors duration-200
          ${
            isAnyVariantSelected
              ? 'border-primary bg-primary/5'
              : 'border-border-light dark:border-border-dark hover:border-primary/50'
          }
        `}
      >
        <div className="text-left">
          <p className="font-medium text-text-primary-light dark:text-text-primary-dark">
            {quality}
          </p>
          {hasSingleVariant && (
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              {variants[0].extension?.toUpperCase()}
              {variants[0].filesize ? ` · ${formatFileSize(variants[0].filesize)}` : ''}
            </p>
          )}
        </div>

        {hasSingleVariant ? (
          isAnyVariantSelected && (
            <CheckCircle2 size={22} className="text-primary shrink-0" aria-hidden="true" />
          )
        ) : (
          <ChevronDown
            size={20}
            className={`shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        )}
      </button>

      {!hasSingleVariant && isExpanded && (
        <div className="flex flex-col gap-2 pl-4">
          {variants.map((variant) => {
            const isSelected = variant.id === selectedId;
            return (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(variant.id)}
                className={`
                  w-full flex items-center justify-between gap-3
                  px-4 py-3 rounded-card border transition-colors duration-200
                  ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border-light dark:border-border-dark hover:border-primary/50'
                  }
                `}
              >
                <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                  {variant.extension?.toUpperCase()}
                  {variant.filesize ? ` · ${formatFileSize(variant.filesize)}` : ''}
                </p>
                {isSelected && (
                  <CheckCircle2 size={20} className="text-primary shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function QualitySelector({ formats = [], selectedId, onSelect }) {
  if (!formats.length) return null;

  const groups = groupByType(formats);

  return (
    <div className="flex flex-col gap-5">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark">
            <group.icon size={16} aria-hidden="true" />
            {group.label}
          </div>
          <div className="flex flex-col gap-2">
            {groupByQuality(group.items).map(({ quality, variants }) => (
              <QualityRow
                key={quality}
                quality={quality}
                variants={variants}
                selectedId={selectedId}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}