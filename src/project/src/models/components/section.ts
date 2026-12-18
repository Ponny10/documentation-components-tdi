import type { CSSProperties, ReactNode } from 'react';

export type _SectionProps = {
    className?: string;
    styles?: CSSProperties;
    text: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
};
