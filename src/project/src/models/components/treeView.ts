import type React from 'react';

export type _ExternalFocusNav = {
    register: (key: string, el: HTMLElement | null) => void;
    handleKeyDown: (e: React.KeyboardEvent, key: string) => void;
};

export type _TreeViewProps<T, C = T> = {
    data: T[];
    getId: (node: T) => string;
    getLabel?: (node: T) => string;
    getChildren?: (node: T) => C[] | undefined;
    renderChildren?: (node: T, children: C[] | undefined) => React.ReactNode;
    renderContent?: (
        node: T,
        info: { isExpanded: boolean; hasChildren: boolean },
    ) => React.ReactNode;
    onSelect?: (node: T) => void;
    autoFocus?: boolean;
    externalFocusNav?: _ExternalFocusNav;
    onExpandedChange?: (expanded: Set<string>) => void;
};
