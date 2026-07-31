import { Card } from './Card';

function Block({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-input bg-black/10 dark:bg-white/10 ${className}`}
      aria-hidden="true"
    />
  );
}

export function Skeleton() {
  return (
    <Card className="flex flex-col gap-4" aria-busy="true" aria-label="Loading video information">
      <Block className="w-full aspect-video" />
      <div className="flex flex-col gap-2">
        <Block className="h-5 w-3/4" />
        <Block className="h-4 w-1/3" />
      </div>
      <div className="flex flex-col gap-3">
        <Block className="h-14 w-full" />
        <Block className="h-14 w-full" />
        <Block className="h-14 w-full" />
      </div>
      <Block className="h-[52px] w-full" />
    </Card>
  );
}