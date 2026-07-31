import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export function NotFound() {
  return (
    <div className="flex flex-col items-center text-center gap-4 py-24">
      <h1 className="text-5xl font-bold text-text-primary-light dark:text-text-primary-dark">
        404
      </h1>
      <p className="text-text-secondary-light dark:text-text-secondary-dark">
        This page doesn't exist.
      </p>
      <Link to="/">
        <Button>Go Home</Button>
      </Link>
    </div>
  );
}