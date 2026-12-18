// utils/hooks/useLoading.ts
import { useCallback, useRef, useState } from 'react';

export const useLoading = () => {
    const [loading, setLoading] = useState(false);
    const pending = useRef(0);

    const run = useCallback(async <T>(task: () => Promise<T>): Promise<T> => {
        pending.current += 1;
        setLoading(true);
        try {
            return await task();
        } finally {
            pending.current -= 1;
            if (pending.current === 0) setLoading(false);
        }
    }, []);

    return [loading, run] as const;
};
