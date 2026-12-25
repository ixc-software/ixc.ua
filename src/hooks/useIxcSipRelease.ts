import { useEffect, useState } from 'react';
import {
  getCachedIxcSipRelease,
  loadIxcSipRelease,
  type IxcSipRelease
} from '../data/ixcSipRelease';

export function useIxcSipRelease(): {
  release: IxcSipRelease | null;
  loading: boolean;
} {
  const [release, setRelease] = useState<IxcSipRelease | null>(() => getCachedIxcSipRelease());
  const [loading, setLoading] = useState(() => !getCachedIxcSipRelease());

  useEffect(() => {
    let cancel = false;
    setLoading(!getCachedIxcSipRelease());
    void loadIxcSipRelease({ force: true })
      .then((next) => {
        if (!cancel) {
          setRelease(next);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancel) setLoading(false);
      });
    return () => {
      cancel = true;
    };
  }, []);

  return { release, loading };
}
