// src/hooks/useShortcut.ts
import { useEffect } from 'react';

type UseShortcutOptions = {
    keys: string[];
    callback: () => void;
    ignoreInputs?: boolean;
};

export const useShortcut = ({ keys, callback, ignoreInputs = true }: UseShortcutOptions) => {
    useEffect(() => {
        const normalizedKeys = keys.map((k) => k.toLowerCase());

        const handleShortcut = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;

            // Ignorar si el usuario está escribiendo
            if (
                ignoreInputs &&
                ['input', 'textarea', 'select'].includes(target.tagName.toLowerCase())
            ) {
                return;
            }

            const pressedKeys = [
                e.ctrlKey ? 'ctrl' : null,
                e.shiftKey ? 'shift' : null,
                e.altKey ? 'alt' : null,
                e.metaKey ? 'meta' : null, // Mac ⌘ key
                e.key.toLowerCase(),
            ].filter(Boolean);

            // Verificar que todas las teclas requeridas estén presionadas
            const match = normalizedKeys.every((key) => pressedKeys.includes(key));

            if (match) {
                e.preventDefault();
                callback();
            }
        };

        window.addEventListener('keydown', handleShortcut);
        return () => window.removeEventListener('keydown', handleShortcut);
    }, [keys, callback, ignoreInputs]);
};
