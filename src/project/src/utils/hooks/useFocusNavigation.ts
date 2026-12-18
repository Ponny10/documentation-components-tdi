import { useCallback, useEffect, useRef } from 'react';

type FocusEntry = {
    key: string;
    el: HTMLElement;
    group?: string;
};

const isInsideCollapsedContainer = (el: HTMLElement): boolean => {
    let parent = el.parentElement;
    while (parent) {
        if (parent.classList.contains('tree-collapsible')) {
            return parent.offsetHeight === 0;
        }
        parent = parent.parentElement;
    }
    return false;
};

export function useFocusNavigation(isVisible?: (key: string, group?: string) => boolean) {
    const entries = useRef<FocusEntry[]>([]);
    const isVisibleRef = useRef(isVisible);

    useEffect(() => {
        isVisibleRef.current = isVisible;
    }, [isVisible]);

    const register = useCallback((key: string, el: HTMLElement | null, group?: string) => {
        if (!el) {
            entries.current = entries.current.filter((e) => e.key !== key);
            return;
        }
        const existing = entries.current.find((e) => e.key === key);
        if (existing) {
            existing.el = el;
            existing.group = group;
        } else {
            entries.current.push({ key, el, group });
        }
    }, []);

    const navigate = useCallback((currentKey: string, shift: boolean) => {
        const visible = entries.current
            .filter((e) => {
                if (isVisibleRef.current && !isVisibleRef.current(e.key, e.group)) return false;
                if ((e.el as HTMLInputElement).disabled) return false;
                if (isInsideCollapsedContainer(e.el)) return false;
                return true;
            })
            .sort((a, b) => {
                const position = a.el.compareDocumentPosition(b.el);
                return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
            });

        const currentIndex = visible.findIndex((e) => e.key === currentKey);
        if (currentIndex === -1) return;
        const nextIndex = shift
            ? (currentIndex - 1 + visible.length) % visible.length
            : (currentIndex + 1) % visible.length;
        visible[nextIndex].el.focus();
    }, []);

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent, key: string) => {
            if (e.key !== 'Tab') return;
            e.preventDefault();
            navigate(key, e.shiftKey);
        },
        [navigate],
    );

    return { register, navigate, handleKeyDown };
}
