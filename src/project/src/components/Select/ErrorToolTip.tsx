import { useState } from 'react';

import { createPortal } from 'react-dom';

import { autoUpdate, flip, offset, shift, size, useFloating } from '@floating-ui/react';

const ErrorTooltip = ({ error, id, focused }: { error: string; id?: string; focused: boolean }) => {
    const [hovered, setHovered] = useState(false);
    const open = hovered || focused;
    const {
        refs: { setReference, setFloating },
        floatingStyles,
        isPositioned,
    } = useFloating({
        open,
        placement: 'top-end',
        strategy: 'fixed',
        middleware: [
            offset(8),
            flip({ padding: 8 }),
            shift({ padding: 8 }),
            size({
                padding: 8,
                apply({ availableWidth, availableHeight, elements }) {
                    Object.assign(elements.floating.style, {
                        maxWidth: `${Math.min(224, Math.max(0, availableWidth))}px`,
                        maxHeight: `${Math.max(0, availableHeight)}px`,
                    });
                },
            }),
        ],
        whileElementsMounted: autoUpdate,
    });

    return (
        <div
            className="flex items-center"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}>
            <span ref={setReference} aria-hidden="true" className="text-error cursor-help">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4">
                    <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                        clipRule="evenodd"
                    />
                </svg>
            </span>
            {open &&
                createPortal(
                    <span
                        id={id}
                        ref={setFloating}
                        role="tooltip"
                        className="pointer-events-none z-[9999] w-max max-w-56 overflow-y-auto break-words rounded-sm bg-error px-2 py-1 text-xs leading-4 text-white shadow-md"
                        style={{
                            ...floatingStyles,
                            visibility: isPositioned ? 'visible' : 'hidden',
                        }}>
                        {error}
                    </span>,
                    document.body,
                )}
        </div>
    );
};

export default ErrorTooltip;
