import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _typeSvg } from 'models/components/svg';

type _SeccionEncuestaProps = {
    alignItemsCenter?: boolean;
    iconName?: _typeSvg;
    sectionName: string;
};

export const SeccionEncuesta = ({
    alignItemsCenter = false,
    iconName,
    sectionName,
}: _SeccionEncuestaProps) => {
    return (
        <div
            className={`flex flex-row gap-2 bg-base-100  border-b-1 border-base-700 ${alignItemsCenter && 'justify-center'}`}>
            {iconName && <Svg name={iconName} size={20} />}
            <Text text={sectionName} custom className="text-xs text-base-700 font-medium p-2" />
        </div>
    );
};
