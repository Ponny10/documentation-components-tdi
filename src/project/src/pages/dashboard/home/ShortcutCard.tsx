import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _typeSvg } from 'models/components/svg';

type _ShorcutCardProps = {
    title: string;
    icon: _typeSvg;
    tone: string;
    onClick?: () => void;
};

export const ShorcutCard = ({ title, icon, tone, onClick }: _ShorcutCardProps) => (
    <div
        className="flex flex-col justify-center items-center rounded-xl  bg-white p-4 border-t-0 border
         border-base-300 shadow-sm cursor-pointer hover:shadow-lg hover:transition-colors duration-500 ease-in-out"
        onClick={onClick}>
        <span className={`flex size-20 items-center justify-center rounded-xl mt-2 ${tone}`}>
            <Svg name={icon} size={30} clickable={false} />
        </span>
        <div className="flex flex-1 items-start justify-between gap-2">
            <Text className="text-sm text-base-700 mt-2" custom text={title} />
        </div>
    </div>
);
