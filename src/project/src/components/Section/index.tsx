import { Text } from '../Text';
import type { _SectionProps } from '../../models/components/section';

export const Section = ({ text, className = '', styles, leftIcon, rightIcon }: _SectionProps) => {
    return (
        <div
            className={`flex items-center justify-between bg-base-100 w-auto rounded-sm text-xs text-left h-5 px-1 ${className}`.trim()}
            style={styles}>
            <div className="flex items-center gap-2">
                {leftIcon}
                <Text text={text} custom className="text-base-700 text-xs font-bold" />
            </div>
            {rightIcon}
        </div>
    );
};
