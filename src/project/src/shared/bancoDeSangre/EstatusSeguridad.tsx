import { Badge } from 'components/Badge';
import { Svg } from 'components/Svg';
import type { _BadgeProps } from 'models/components/badge';

const estatusSeguridad: _BadgeProps[] = [
    {
        text: 'Segura',
        bgColor: 'bg-green-700',
        textColor: 'text-green-100',
        iconLeft: <Svg className="text-green-100" name="shield_check" size={20} />,
    },
    {
        text: 'No segura',
        bgColor: 'bg-red-700',
        textColor: 'text-red-100',
        iconLeft: <Svg className="text-red-100" name="shield_x" size={20} />,
    },
    {
        text: 'Sin Dato',
        bgColor: 'bg-amber-700',
        textColor: 'text-amber-100',
        iconLeft: <Svg className="text-amber-100" name="shield_question_mark" size={20} />,
    },
];

type _EstatusSeguridadProps = {
    estatus?: string;
    segura?: boolean | null;
    onRemove?: () => void;
    onSelect?: (estatus: string) => void;
    selected?: readonly string[];
};

export const EstatusSeguridad = ({
    estatus,
    segura,
    onRemove,
    onSelect,
    selected,
}: _EstatusSeguridadProps) => {
    if (segura === undefined && estatus === undefined) {
        return estatusSeguridad.map((item) => (
            <Badge
                key={item.text}
                {...item}
                onClick={onSelect ? () => onSelect(item.text) : undefined}
                ariaLabel={onSelect ? `Filtrar por seguridad ${item.text}` : undefined}
                selected={onSelect ? selected?.includes(item.text) : undefined}
            />
        ));
    }

    const item =
        estatus === undefined
            ? estatusSeguridad[segura === true ? 0 : segura === false ? 1 : 2]
            : (estatusSeguridad.find((option) => option.text === estatus) ?? estatusSeguridad[2]);
    return (
        <Badge
            {...item}
            onClick={onRemove}
            ariaLabel={onRemove ? `Quitar filtro de seguridad ${item.text}` : undefined}
            iconRight={
                onRemove ? (
                    <Svg
                        name="x"
                        className="text-base-100 cursor-pointer"
                        size={14}
                        clickable={false}
                    />
                ) : (
                    item.iconRight
                )
            }
        />
    );
};
