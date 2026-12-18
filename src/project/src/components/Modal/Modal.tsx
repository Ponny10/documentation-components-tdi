import React, {
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    useSyncExternalStore,
} from 'react';

import { Icon } from 'components/Icon';
import { modalStack, type ModalId } from './modalStack';
import { Svg } from 'components/Svg';
import ModalPortal from './ModalPortal';

type _ModalProps = {
    backgroundModal?: string;
    children?: React.ReactNode;
    icon?: string;
    isFullRender?: boolean;
    isOpen: boolean;
    onClose?: () => void;
    sizeHeightModal?: number;
    sizeWidthModal?: number;
    styleContainer?: React.CSSProperties;
    styleModal?: React.CSSProperties;
};

const BASE_Z_INDEX = 120;

export default function Modal(props: _ModalProps) {
    const {
        backgroundModal,
        children,
        icon,
        isFullRender = false,
        isOpen,
        onClose,
        sizeHeightModal,
        sizeWidthModal,
        styleContainer,
        styleModal,
    } = props;

    const [visible, setVisible] = useState(false);
    const [previousIsOpen, setPreviousIsOpen] = useState(isOpen);

    if (previousIsOpen !== isOpen) {
        setPreviousIsOpen(isOpen);
        if (!isOpen) setVisible(false);
    }

    const modalRef = useRef<HTMLDivElement>(null);
    const modalContentRef = useRef<HTMLDivElement>(null);
    const modalAnchorRef = useRef<HTMLSpanElement>(null);

    const [portalTarget, setPortalTarget] = useState<{
        container: HTMLElement;
    }>();
    const mounted = isOpen || portalTarget !== undefined;

    const [modalId] = useState<ModalId>(() => Symbol('modal'));

    const isOpenRef = useRef(isOpen);
    const onCloseRef = useRef(onClose);

    useLayoutEffect(() => {
        isOpenRef.current = isOpen;
        onCloseRef.current = onClose;
    }, [isOpen, onClose]);

    const stackItem = useMemo(
        () => ({
            id: modalId,
            close: () => {
                if (isOpenRef.current) {
                    onCloseRef.current?.();
                }
            },
        }),
        [modalId],
    );

    useSyncExternalStore(modalStack.subscribe, modalStack.getSnapshot, modalStack.getSnapshot);

    const stackIndex = modalStack.getIndex(modalId);

    const zIndex = stackIndex === -1 ? BASE_Z_INDEX : BASE_Z_INDEX + stackIndex * 10;

    const handleClose = useCallback(() => {
        onClose?.();
    }, [onClose]);

    /**
     * Controla montaje y animación de entrada/salida
     */
    useEffect(() => {
        if (isOpen) {
            let secondFrame = 0;
            const firstFrame = requestAnimationFrame(() => {
                secondFrame = requestAnimationFrame(() => {
                    if (modalContentRef.current) {
                        modalContentRef.current.scrollTop = 0;
                    }

                    setVisible(true);
                });
            });
            return () => {
                cancelAnimationFrame(firstFrame);
                cancelAnimationFrame(secondFrame);
            };
        } else {
            if (!mounted) return;

            const timer = setTimeout(() => {
                if (isOpenRef.current) return;
                setPortalTarget(undefined);
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [isOpen, mounted]);

    /**
     * Registro en stack de modales
     */
    useLayoutEffect(() => {
        if (!mounted) return;

        modalStack.register(stackItem);

        return () => {
            modalStack.unregister(modalId);
        };
    }, [modalId, mounted, stackItem]);

    useLayoutEffect(() => {
        if (!mounted) return;

        const tabView = modalAnchorRef.current?.closest<HTMLElement>('[data-tab-view-path]');

        let container = isFullRender ? null : tabView;
        if (!container) {
            container = document.getElementById('app-modal-root');
            if (!container) {
                container = document.createElement('div');
                container.id = 'app-modal-root';
                document.body.appendChild(container);
            }
        }
        setPortalTarget({ container });
    }, [isFullRender, mounted]);

    if (!mounted) return null;

    const backgroundScreenModal = backgroundModal ?? 'bg-gray-400/40';

    const modalMainClasses =
        'flex flex-col bg-white rounded-sm shadow-lg p-3 relative transition-all duration-300 ease-out overflow-y-auto';

    const animationClasses = visible ? 'opacity-100 scale-100' : 'opacity-0 scale-75';

    const modalStyle: React.CSSProperties = {
        width: `clamp(280px, 90vw, ${sizeWidthModal ?? 360}px)`,
        height: sizeHeightModal ? `clamp(200px, 80vh, ${sizeHeightModal}px)` : 'auto',
        maxHeight: sizeHeightModal ? `${sizeHeightModal}px` : '80vh',
    };

    const containerClassName =
        isFullRender || portalTarget?.container.id === 'app-modal-root'
            ? 'fixed inset-0'
            : 'absolute inset-0';

    const modalContent = (
        <div
            ref={modalRef}
            aria-modal="true"
            data-app-modal-open={isOpen ? 'true' : 'false'}
            className={`
                ${containerClassName}
                flex
                items-center
                justify-center
                ${backgroundScreenModal}
                overflow-auto
                transition-opacity
                duration-300
                ${visible ? 'opacity-100' : 'opacity-0'}
            `}
            style={{
                ...styleContainer,
                zIndex,
            }}>
            <div
                ref={modalContentRef}
                className={`${modalMainClasses} ${animationClasses}`}
                style={{
                    ...modalStyle,
                    ...styleModal,
                }}>
                <Svg
                    tooltip="Cerrar"
                    onClick={handleClose}
                    name="x"
                    referenceTarget="icon"
                    className="
                        absolute
                        right-3
                        top-2
                        cursor-pointer
                        text-base-700
                        hover:text-base-400
                    "
                />

                {icon && (
                    <Icon
                        alt="Icon modal"
                        className="flex items-center w-full size-12 my-6"
                        src={icon}
                    />
                )}

                {children}
            </div>
        </div>
    );

    return (
        <>
            <span ref={modalAnchorRef} hidden />
            {portalTarget && (
                <ModalPortal container={portalTarget.container}>{modalContent}</ModalPortal>
            )}
        </>
    );
}
