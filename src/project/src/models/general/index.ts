import type { _Toast } from 'models/components/toast';

export type _Loading = {
    count: number;
    text?: string;
};

export type _WarningOccurrence = {
    data: Record<string, string>;
};

export type _Warning = {
    code: string;
    message: string;
    occurrences: _WarningOccurrence[];
};

export type _WarningContainer = {
    warnings: _Warning[];
    hasWarnings: boolean;
    totalOccurrences: number;
    groupsCount: number;
};

export type _ModalSection = {
    title: string;
    items: string[];
    type: 'list' | 'paragraph';
};

export type _CatalogStatus = 'idle' | 'loading' | 'success' | 'error';

export type _GeneralState = {
    catalogStatus: _CatalogStatus;
    loading: _Loading;
    showHelpModal: boolean;
    showModalLogout: boolean;
    showWarningsModal: boolean;
    toasts: _Toast[];
    warnings: _WarningContainer[];
    warningsModalSections: _ModalSection[] | null;
};
