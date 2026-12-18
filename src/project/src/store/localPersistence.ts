import type { Reducer, UnknownAction } from 'redux';

type _PersistConfig<State> = {
    key: string;
    storage?: unknown;
    whitelist?: readonly (keyof State & string)[];
};

const storagePrefix = 'cbk-persist:';

export const storage = {
    getItem: (key: string) => localStorage.getItem(key),
    setItem: (key: string, value: string) => localStorage.setItem(key, value),
    removeItem: (key: string) => localStorage.removeItem(key),
};

function read<State>(key: string): Partial<State> | undefined {
    const currentStorageKey = `${storagePrefix}${key}`;
    const legacyStorageKey = `persist:${key === 'root' ? 'cibank' : key}`;
    const value = storage.getItem(currentStorageKey) ?? storage.getItem(legacyStorageKey);
    if (!value) return undefined;

    try {
        const parsed = JSON.parse(value) as Record<string, unknown>;
        const migrated = Object.fromEntries(
            Object.entries(parsed)
                .filter(([field]) => field !== '_persist')
                .map(([field, storedValue]) => {
                    if (typeof storedValue !== 'string') return [field, storedValue];

                    try {
                        return [field, JSON.parse(storedValue)];
                    } catch {
                        return [field, storedValue];
                    }
                }),
        );
        return migrated as Partial<State>;
    } catch {
        storage.removeItem(currentStorageKey);
        return undefined;
    }
}

export function loadPersistedState<State>(key: string): Partial<State> | undefined {
    return read<State>(key);
}

export function savePersistedState<State extends object>(key: string, state: State) {
    storage.setItem(`${storagePrefix}${key}`, JSON.stringify(state));
}

export function localPersistReducer<State extends object>(
    config: _PersistConfig<State>,
    reducer: Reducer<State, UnknownAction>,
): Reducer<State, UnknownAction> {
    let initialized = false;

    return (state, action) => {
        const nextState = reducer(state, action);

        if (!initialized) {
            initialized = true;
            const persistedState = read<State>(config.key);
            if (!persistedState) return nextState;

            return {
                ...nextState,
                ...Object.fromEntries(
                    (config.whitelist ?? Object.keys(persistedState)).map((field) => [
                        field,
                        (persistedState as Record<string, unknown>)[field],
                    ]),
                ),
            } as State;
        }

        const persistedState = Object.fromEntries(
            (config.whitelist ?? Object.keys(nextState)).map((field) => [
                field,
                (nextState as Record<string, unknown>)[field],
            ]),
        );
        savePersistedState(config.key, persistedState);

        return nextState;
    };
}
