'use client';

import type { Path } from '@/types';
import useApi from '@/hooks/useApi';
import PathCard from '@/app/Components/Paths/PathCard';
import Status from '@/app/Components/Shared/Status';

export default function AllPaths() {
  const { data, loading, error } = useApi<Path>('/api/paths');
  return (
    <div className="grid-3">
      {loading || error
        ? <Status error={error} />
        : data.map((path) => <PathCard key={path.id} path={path} />)}
    </div>
  );
}
