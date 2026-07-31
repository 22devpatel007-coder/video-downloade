import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { VideoCard } from '../components/VideoCard';
import { Skeleton } from '../components/Skeleton';
import { ErrorAlert } from '../components/ErrorAlert';
import { fetchMediaInfo, downloadMedia } from '../services/mediaService';

function triggerBrowserDownload(blob, filename) {
  const blobUrl = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(blobUrl);
}

export function Home() {
  const [url, setUrl] = useState('');
  const [inputError, setInputError] = useState('');
  const [selectedFormatId, setSelectedFormatId] = useState(null);

  const infoMutation = useMutation({
    mutationFn: fetchMediaInfo,
    onSuccess: (data) => {
      setSelectedFormatId(data.formats?.[0]?.id ?? null);
    },
  });

  const downloadMutation = useMutation({
    mutationFn: () => downloadMedia(url, selectedFormatId),
    onSuccess: (blob) => {
      const title = infoMutation.data?.title || 'download';
      triggerBrowserDownload(blob, `${title}.mp4`);
    },
  });

  function handleUrlChange(event) {
    setUrl(event.target.value);
    if (inputError) setInputError('');
  }

  function handleFetch() {
    if (!url.trim()) {
      setInputError('Please paste a URL first.');
      return;
    }
    infoMutation.mutate(url);
  }

  function handleRetry() {
    infoMutation.reset();
  }

  const video = infoMutation.data;

  return (
    <div className="flex flex-col gap-8 max-w-2xl mx-auto">
      <div className="flex flex-col items-center text-center gap-3">
        <h1 className="text-3xl md:text-4xl font-bold text-text-primary-light dark:text-text-primary-dark">
          Download videos in seconds
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">
          Paste a YouTube or Instagram link to get started.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <Input
          value={url}
          onChange={handleUrlChange}
          error={inputError}
          disabled={infoMutation.isPending}
        />
        <Button onClick={handleFetch} loading={infoMutation.isPending} disabled={infoMutation.isPending}>
          Download
        </Button>
      </div>

      {infoMutation.isPending && <Skeleton />}

      {infoMutation.isError && (
        <ErrorAlert message={infoMutation.error.message} onRetry={handleRetry} />
      )}

      {infoMutation.isSuccess && video && (
        <VideoCard
          title={video.title}
          thumbnail={video.thumbnail}
          duration={video.duration}
          platform={video.platform}
          formats={video.formats}
          selectedFormatId={selectedFormatId}
          onSelectFormat={setSelectedFormatId}
          onDownload={() => downloadMutation.mutate()}
          isDownloading={downloadMutation.isPending}
        />
      )}

      {downloadMutation.isError && (
        <ErrorAlert
          title="Download failed"
          message={downloadMutation.error.message}
          onRetry={() => downloadMutation.mutate()}
        />
      )}

      {infoMutation.isIdle && (
        <div className="flex flex-col items-center text-center gap-3 py-16 text-text-secondary-light dark:text-text-secondary-dark">
          <Download size={40} aria-hidden="true" />
          <p>Paste a YouTube or Instagram URL to begin.</p>
        </div>
      )}
    </div>
  );
}