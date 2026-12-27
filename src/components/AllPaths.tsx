import type { Path } from '../types';
import useApi from '../hooks/useApi';
import PathCard from './PathCard';
import Status from './Status';

export default function AllPaths() {
  const { data, loading, error } = useApi<Path>('/api/paths');
  return (
    <div className="row g-4 justify-content-center" id="pathsContainer">
      {loading || error
        ? <Status error={error} />
        : data.map((path) => <PathCard key={path.id} path={path} />)}
    </div>
  );
}
