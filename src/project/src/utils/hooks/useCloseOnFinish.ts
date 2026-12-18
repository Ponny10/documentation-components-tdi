import { useEffect, useRef } from 'react';

const useCloseOnFinish = (isLoading: boolean | undefined, close: () => void) => {
    const was = useRef(false);
    useEffect(() => {
        if (was.current && !isLoading) close();
        was.current = Boolean(isLoading);
    }, [isLoading, close]);
};

export default useCloseOnFinish;
