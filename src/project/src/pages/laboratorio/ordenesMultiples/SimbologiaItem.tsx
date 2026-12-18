import { Text } from 'components/Text';
import type { _SimbologiaItem } from 'models/laboratorio/ordenesMultiples';

export const SimbologiaItem = ({ color, text }: _SimbologiaItem) => {
    return (
        <div className="flex items-center bg-base-100 rounded-2xl p-1 px-2 gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
            <Text custom className="text-base-700 text-xs" text={text} />
        </div>
    );
};
