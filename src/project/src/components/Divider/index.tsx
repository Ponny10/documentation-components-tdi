import type { _DividerProps } from '../../models/components/divider';

export const Divider = ({ className = '', styles }: _DividerProps) => {
    const hasTopMargin = /(?:^|\s)!?-?m[ty]?-[^\s]+/.test(className);

    return (
        <hr
            className={`rounded-full bg-base-200 border-base-200 ${hasTopMargin ? '' : 'mt-1'} ${className}`.trim()}
            style={styles}
        />
    );
};
