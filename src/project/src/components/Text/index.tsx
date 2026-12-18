import { typeCustomMap } from './typeCustom';
import type { _TextProps } from '../../models/components/text';

export const Text = ({
    children,
    custom = false,
    className = '',
    text,
    type: Type = 'p',
    styles,
    ...inlineStyles
}: _TextProps) => (
    <Type
        className={`${custom ? '' : typeCustomMap[Type]} ${className}`.trim()}
        style={{ ...inlineStyles, ...styles }}>
        {children ?? text}
    </Type>
);
