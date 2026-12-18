import { Badge } from 'components/Badge';
import { Svg } from 'components/Svg';
import type { _BadgeProps } from 'models/components/badge';

const estatusBadge: _BadgeProps[] = [
    {
        text: 'Disponible',
        bgColor: 'bg-green-700',
        textColor: 'text-green-100',
        iconLeft: <Svg className="text-green-100" name="blood_transfusion" size={20} />,
    },
    {
        text: 'Reservada',
        bgColor: 'bg-violet-700',
        textColor: 'text-violet-100',
        iconLeft: <Svg className="text-green-100" name="calendar_clock" size={20} />,
    },
    {
        text: 'Transfundida',
        bgColor: 'bg-blue-900',
        textColor: 'text-blue-100',
        iconLeft: <Svg className="text-blue-100" name="blood_transfusion_view" size={20} />,
    },
    {
        text: 'Egresada',
        bgColor: 'bg-amber-700',
        textColor: 'text-amber-100',
        iconLeft: <Svg className="text-amber-100" name="box_arrow_left" size={20} />,
    },
    {
        text: 'Cancelada',
        bgColor: 'bg-red-700',
        textColor: 'text-red-100',
        iconLeft: <Svg className="text-red-100" name="ban" size={20} />,
    },
    {
        text: 'Baja',
        bgColor: 'bg-gray-700',
        textColor: 'text-gray-100',
        iconLeft: <Svg className="text-gray-100" name="trash" size={20} />,
    },
    {
        text: 'Otros estatus',
        bgColor: 'bg-gray-700',
        textColor: 'text-gray-100',
        iconLeft: <Svg className="text-gray-100" name="ellipsis" size={20} />,
    },
];

const normalizeStatus = (value?: string | null) =>
    value
        ?.trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();

const getStatusBadge = (estatus?: string | null) => {
    const normalized = normalizeStatus(estatus);
    if (normalized === 'TRANSFUNDIDO') return estatusBadge[2];
    if (!normalized) return estatusBadge[5];

    return (
        estatusBadge.find((item) => normalizeStatus(item.text) === normalized) ?? estatusBadge[5]
    );
};

type _EstatusBadgeProps = {
    estatus?: string | null;
    onRemove?: () => void;
    onSelect?: (estatus: string) => void;
    selected?: readonly string[];
};

export const EstatusBadge = ({ estatus, onRemove, onSelect, selected }: _EstatusBadgeProps) => {
    if (estatus === undefined || estatus === null) {
        return estatusBadge.map((item) => (
            <Badge
                key={item.text}
                {...item}
                onClick={onSelect ? () => onSelect(item.text) : undefined}
                ariaLabel={onSelect ? `Filtrar por estatus ${item.text}` : undefined}
                selected={onSelect ? selected?.includes(item.text) : undefined}
            />
        ));
    }

    const badge = getStatusBadge(estatus);
    return (
        <Badge
            {...badge}
            onClick={onRemove}
            ariaLabel={onRemove ? `Quitar filtro de estatus ${badge.text}` : undefined}
            iconRight={
                onRemove ? (
                    <Svg
                        className="text-base-100 cursor-pointer"
                        name="x"
                        size={14}
                        clickable={false}
                    />
                ) : (
                    badge.iconRight
                )
            }
        />
    );
};
