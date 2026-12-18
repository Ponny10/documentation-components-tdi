import type { ReactNode } from 'react';

import { createPortal } from 'react-dom';

type ModalPortalProps = {
    children: ReactNode;
    container: HTMLElement;
};

export default function ModalPortal({ children, container }: ModalPortalProps) {
    return createPortal(children, container);
}
