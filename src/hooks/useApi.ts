import { useEffect, useState } from 'react';
import { get } from '../lib/api';

export default function useApi<T>(endpoint: string) {
  const [state, setState] = useState<{ data: T[]; loading: boolean; error: boolean }>({
    data: [], loading: true, error: false,
  });

  useEffect(() => {
    const controller = new AbortController();
    get<T[]>(endpoint, controller.signal)
      .then((data) => setState({ data, loading: false, error: false }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ data: [], loading: false, error: true });
      });
    return () => controller.abort();
  }, [endpoint]);

  return state;
}
