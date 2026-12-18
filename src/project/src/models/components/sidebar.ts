import type { _typeSvg } from './svg';

export type _SidebarItemProps = {
    path: string;
    label: string;
    svg?: _typeSvg;
    href?: string;
    onClick?: (item: _SidebarItemProps) => void;
    active?: boolean;
    collapsed?: boolean;
    subItems?: _SidebarItemProps[];
    currentActiveKey?: string;
};

export type _SidebarProps = {
    items: _SidebarItemProps[];
    activeKey?: string;
    className?: string;
    collapsible?: boolean;
    onOpenHelp?: () => void;
    setActive?: (path: string) => void;
};
