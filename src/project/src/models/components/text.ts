import type { CSSProperties, ReactNode } from 'react';

export type _TypeText = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';

export type _TextProps = Pick<
    CSSProperties,
    | 'backgroundColor'
    | 'color'
    | 'fontFamily'
    | 'fontSize'
    | 'fontWeight'
    | 'margin'
    | 'marginBottom'
    | 'marginLeft'
    | 'marginRight'
    | 'marginTop'
    | 'padding'
    | 'paddingBottom'
    | 'paddingLeft'
    | 'paddingRight'
    | 'paddingTop'
    | 'textAlign'
    | 'width'
> & {
    children?: ReactNode;
    className?: string;
    custom?: boolean;
    text?: string;
    type?: _TypeText;
    styles?: CSSProperties;
};
