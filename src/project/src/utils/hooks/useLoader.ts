import { useState, useEffect, useRef } from 'react';

export const useLoader = (isLoading: boolean, minTime: number = 1000) => {
    const [shouldShow, setShouldShow] = useState(false);
    const startTimeRef = useRef<number | null>(null);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout>;

        if (isLoading) {
            setShouldShow(true);
            startTimeRef.current = Date.now();
        } else if (startTimeRef.current) {
            const elapsedTime = Date.now() - startTimeRef.current;
            const remainingTime = Math.max(minTime - elapsedTime, 0);

            timer = setTimeout(() => {
                setShouldShow(false);
                startTimeRef.current = null;
            }, remainingTime);
        }

        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [isLoading, minTime]);

    return shouldShow;
};
