import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _typeSvg } from 'models/components/svg';

type _MetricProps = {
    title: string;
    value: number | null;
    detail: string;
    icon: _typeSvg;
    tone: string;
    onClick?: () => void;
};

export const CardMetric = ({ title, value, detail, icon, tone, onClick }: _MetricProps) => (
    <div className="flex flex-row items-start rounded-xl  bg-white p-4 border-t-0 border  border-base-300 shadow-sm cursor-pointer hover:shadow-lg hover:transition-colors duration-500 ease-in-out">
        <div className="flex flex-1 items-start justify-between gap-2" onClick={onClick}>
            <div>
                <Text className="text-sm text-base-700 font-medium" custom text={title} />
                <Text
                    className="text-5xl text-base-700 font-medium mt-4"
                    custom
                    text={value === null ? '—' : value.toLocaleString('es-MX')}
                />
                <Text className="text-xs text-base-400 mt-4" custom text={detail} />
            </div>
        </div>
        <span className={`flex size-20 items-center justify-center rounded-xl ${tone}`}>
            <Svg name={icon} size={30} clickable={false} />
        </span>
    </div>
);
