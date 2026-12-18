import { Badge } from 'components/Badge';
import { Svg } from 'components/Svg';
import type { _BadgeProps } from 'models/components/badge';

const estatusCaducidad: _BadgeProps[] = [
    {
        text: 'Vigente',
        bgColor: 'bg-green-700',
        textColor: 'text-green-100',
        iconLeft: <Svg className="text-green-100" name="calendar_check_2" size={20} />,
    },
    {
        text: 'Próximo a caducar',
        bgColor: 'bg-amber-700',
        textColor: 'text-amber-100',
        iconLeft: <Svg className="text-amber-100" name="calendar_clock" size={20} />,
    },
    {
        text: 'Caducada',
        bgColor: 'bg-red-700',
        textColor: 'text-red-100',
        iconLeft: <Svg className="text-red-100" name="calendar_x" size={20} />,
    },
    {
        text: 'Sin fecha',
        bgColor: 'bg-gray-700',
        textColor: 'text-gray-100',
        iconLeft: <Svg className="text-gray-100" name="calendar" size={20} />,
    },
];

type _EstatusCaducidadProps = {
    estatus?: string;
    onRemove?: () => void;
    onSelect?: (estatus: string) => void;
    selected?: readonly string[];
};

export const EstatusCaducidad = ({
    estatus: value,
    onRemove,
    onSelect,
    selected,
}: _EstatusCaducidadProps) => {
    if (value === undefined) {
        return estatusCaducidad.map((item) => (
            <Badge
                key={item.text}
                {...item}
                onClick={onSelect ? () => onSelect(item.text) : undefined}
                ariaLabel={onSelect ? `Filtrar por caducidad ${item.text}` : undefined}
                selected={onSelect ? selected?.includes(item.text) : undefined}
            />
        ));
    }

    const item = estatusCaducidad.find((option) => option.text === value) ?? estatusCaducidad[3];
    return (
        <Badge
            {...item}
            onClick={onRemove}
            ariaLabel={onRemove ? `Quitar filtro de caducidad ${item.text}` : undefined}
            iconRight={
                onRemove ? (
                    <Svg
                        name="x"
                        size={16}
                        className="text-base-100 cursor-pointer"
                        clickable={false}
                    />
                ) : (
                    item.iconRight
                )
            }
        />
    );
};
