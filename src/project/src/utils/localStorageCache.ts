export const createLocalStorageCache = <T>(key: string, validate: (value: unknown) => T | null) => ({
    read(): T | null {
        try {
            const raw = localStorage.getItem(key);
            return raw ? validate(JSON.parse(raw)) : null;
        } catch {
            return null;
        }
    },
    write(value: T): void {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            return;
        }
    },
    clear(): void {
        try {
            localStorage.removeItem(key);
        } catch {
            return;
        }
    },
});
