export type ModalId = symbol;

export interface ModalStackItem {
    id: ModalId;
    close: () => void;
}

const BASE_Z_INDEX = 120;
const Z_INDEX_STEP = 10;

let stack: ModalStackItem[] = [];
let previousOverflow = '';
let previousOverflowPriority = '';

const listeners = new Set<() => void>();

const notify = () => {
    listeners.forEach((listener) => listener());
};

const handleEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;

    const topModal = stack.at(-1);
    if (!topModal) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    topModal.close();
};

const lockBodyScroll = () => {
    previousOverflow = document.body.style.getPropertyValue('overflow');
    previousOverflowPriority = document.body.style.getPropertyPriority('overflow');
    document.body.style.overflow = 'hidden';
};

const unlockBodyScroll = () => {
    if (previousOverflow) {
        document.body.style.setProperty('overflow', previousOverflow, previousOverflowPriority);
    } else {
        document.body.style.removeProperty('overflow');
    }
};

const attachGlobalListeners = () => {
    window.addEventListener('keydown', handleEscape);
    lockBodyScroll();
};

const detachGlobalListeners = () => {
    window.removeEventListener('keydown', handleEscape);
    unlockBodyScroll();
};

export const modalStack = {
    subscribe(listener: () => void) {
        listeners.add(listener);

        return () => {
            listeners.delete(listener);
        };
    },

    getSnapshot() {
        return stack;
    },

    register(item: ModalStackItem) {
        if (stack.some(({ id }) => id === item.id)) {
            return;
        }

        stack = [...stack, item];

        if (stack.length === 1) {
            attachGlobalListeners();
        }

        notify();
    },

    unregister(id: ModalId) {
        const previousLength = stack.length;

        stack = stack.filter((modal) => modal.id !== id);

        if (previousLength > 0 && stack.length === 0) {
            detachGlobalListeners();
        }

        notify();
    },

    isTop(id: ModalId) {
        return stack.at(-1)?.id === id;
    },

    getIndex(id: ModalId) {
        return stack.findIndex((modal) => modal.id === id);
    },

    getZIndex(id: ModalId) {
        const index = this.getIndex(id);

        if (index === -1) {
            return BASE_Z_INDEX;
        }

        return BASE_Z_INDEX + index * Z_INDEX_STEP;
    },

    getCount() {
        return stack.length;
    },
};
