import { useEffect, useRef, useState } from 'react';

import type { _TreeViewProps } from '../../models/components/treeView';

export function TreeView<T, C = T>({
    autoFocus = false,
    data,
    externalFocusNav,
    getChildren,
    getId,
    getLabel,
    onExpandedChange,
    onSelect,
    renderChildren,
    renderContent,
}: _TreeViewProps<T, C>) {
    const [expanded, setExpanded] = useState<Set<string>>(new Set());
    const nodeRefs = useRef<Map<string, HTMLDivElement>>(new Map());

    const firstId = data[0] ? getId(data[0]) : null;
    const lastAutoFocusId = useRef<string | null>(null);
    useEffect(() => {
        if (!autoFocus || firstId === null) {
            lastAutoFocusId.current = null;
            return;
        }
        if (lastAutoFocusId.current === firstId) return;
        const first = nodeRefs.current.get(firstId);
        if (first) {
            lastAutoFocusId.current = firstId;
            first.focus();
        }
    }, [autoFocus, firstId]);

    const toggle = (id: string) => {
        const next = new Set(expanded);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setExpanded(next);
        onExpandedChange?.(new Set(next));
    };

    const getVisibleIds = (nodes: T[]): string[] => {
        const ids: string[] = [];
        for (const node of nodes) {
            const id = getId(node);
            ids.push(id);
            if (expanded.has(id) && !renderChildren) {
                const children = getChildren?.(node);
                if (children?.length) {
                    ids.push(...getVisibleIds(children as unknown as T[]));
                }
            }
        }
        return ids;
    };

    const handleKeyDown = (e: React.KeyboardEvent, id: string, node: T) => {
        if (e.target !== e.currentTarget || e.defaultPrevented) return;
        const hasChildren = !!getChildren?.(node)?.length || !!renderChildren;

        if (e.key === 'Tab' && externalFocusNav) {
            externalFocusNav.handleKeyDown(e, id);
            return;
        }
        if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
            const visibleIds = getVisibleIds(data);
            const index = visibleIds.indexOf(id);
            const target =
                e.key === 'Home'
                    ? visibleIds[0]
                    : e.key === 'End'
                      ? visibleIds.at(-1)
                      : visibleIds[
                            Math.max(
                                0,
                                Math.min(
                                    visibleIds.length - 1,
                                    index + (e.key === 'ArrowDown' ? 1 : -1),
                                ),
                            )
                        ];
            e.preventDefault();
            e.stopPropagation();
            if (target !== undefined) nodeRefs.current.get(target)?.focus();
            return;
        }
        if (
            (e.key === 'ArrowRight' && hasChildren && !expanded.has(id)) ||
            (e.key === 'ArrowLeft' && expanded.has(id))
        ) {
            e.preventDefault();
            e.stopPropagation();
            toggle(id);
            return;
        }

        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            if (e.repeat) return;
            if (hasChildren) toggle(id);
            onSelect?.(node);
            nodeRefs.current.get(id)?.scrollIntoView({ block: 'nearest' });
        }
    };

    const renderNode = (node: T) => {
        const id = getId(node);
        const children = getChildren?.(node);
        const isExpanded = expanded.has(id);
        const hasChildren = !!children?.length || !!renderChildren;

        return (
            <li key={id} className="max-h-min">
                <div
                    ref={(el) => {
                        if (el) {
                            nodeRefs.current.set(id, el);
                            externalFocusNav?.register(id, el);
                        } else {
                            nodeRefs.current.delete(id);
                            externalFocusNav?.register(id, null);
                        }
                    }}
                    role="button"
                    aria-expanded={hasChildren ? isExpanded : undefined}
                    tabIndex={0}
                    className="cursor-pointer flex outline-none focus-visible:ring-2 focus-visible:ring-primary group max-h-min"
                    onClick={(event) => {
                        const target = event.target as Element;
                        if (
                            target.closest(
                                'button, a, input, select, textarea, [role="button"]',
                            ) !== event.currentTarget
                        )
                            return;
                        if (hasChildren) toggle(id);
                        onSelect?.(node);
                    }}
                    onKeyDown={(e) => handleKeyDown(e, id, node)}>
                    {renderContent
                        ? renderContent(node, { isExpanded, hasChildren })
                        : (getLabel?.(node) ?? getId(node))}
                </div>

                {hasChildren && (
                    <div
                        inert={!isExpanded}
                        aria-hidden={!isExpanded}
                        className="grid motion-reduce:transition-none transition-[grid-template-rows] duration-300 ease-in-out tree-collapsible"
                        style={{ gridTemplateRows: isExpanded ? '1fr' : '0fr' }}>
                        <div className="overflow-hidden">
                            {renderChildren
                                ? renderChildren(node, children)
                                : children && (
                                      <ul className="pl-4">
                                          {(children as unknown as T[]).map(renderNode)}
                                      </ul>
                                  )}
                        </div>
                    </div>
                )}
            </li>
        );
    };

    return <ul>{data.map(renderNode)}</ul>;
}
