export const toApiDate = (value?: string | null): string | undefined =>
    value ? `${value}T00:00:00` : undefined;
