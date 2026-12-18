import { Badge } from 'components/Badge';
import { Svg } from 'components/Svg';
import type { _BadgeProps } from 'models/components/badge';

export type _EstatusIngresoProps = {
    estatus?: string;
    reonly?: boolean;
};

const estatusIngreso: _BadgeProps[] = [
    {
        className: 'border-2 border-green-600',
        iconLeft: <Svg className="text-green-600" name="circle_check" size={12} />,
        text: 'Aceptado',
        textColor: 'text-lime-600',
    },
    {
        className: 'border-2 border-yellow-600',
        iconLeft: <Svg className="text-yellow-600" name="loading" size={12} />,
        text: 'En proceso',
        textColor: 'text-yellow-600',
    },
    {
        className: 'border-2 border-red-600',
        iconLeft: <Svg className="text-red-600" name="circle_x" size={12} />,
        text: 'Descartado / Rechazado / Cancelado',
        textColor: 'text-red-600',
    },
    {
        className: 'border-2 border-lime-600',
        iconLeft: <Svg className="text-lime-600" name="tipo_donaciones" size={12} />,
        text: 'Altruista',
        textColor: 'text-lime-600',
    },
    {
        className: 'border-2 border-amber-600',
        iconLeft: <Svg className="text-amber-600" name="blood_transfusion" size={12} />,
        text: 'Aferesis',
        textColor: 'text-amber-600',
    },
    {
        className: 'border-2 border-purple-600',
        iconLeft: <Svg className="text-purple-600" name="soap_dispenser_droplet" size={12} />,
        text: 'Autóloga',
        textColor: 'text-purple-600',
    },
    {
        className: 'border-2 border-sky-600',
        iconLeft: <Svg className="text-sky-600" name="turno" size={12} />,
        text: 'Dirigida',
        textColor: 'text-sky-600',
    },
    {
        className: 'border-2 border-blue-600',
        iconLeft: <Svg className="text-blue-600" name="user_round_group" size={12} />,
        text: 'Familiar',
        textColor: 'text-blue-600',
    },
    {
        className: 'border-2 border-violet-600',
        iconLeft: <Svg className="text-violet-600" name="heart_handshake" size={12} />,
        text: 'Unidad con autoexclusión',
        textColor: 'text-violet-600',
    },
    {
        className: 'border-2 border-gray-600',
        iconLeft: <Svg className="text-gray-600" name="Analito" size={12} />,
        text: 'Unidades procesadas',
        textColor: 'text-gray-600',
    },
    {
        className: 'border-2 border-gray-600',
        iconLeft: <Svg className="text-gray-600" name="Analito" size={12} />,
        text: 'Unidades no procesadas',
        textColor: 'text-gray-600',
    },
    {
        className: 'border-2 border-gray-600',
        iconLeft: <Svg className="text-gray-600" name="Analito" size={12} />,
        text: 'Unidades procesadas / Unidades no procesadas',
        textColor: 'text-gray-600',
    },
];

const formatStatus = (status: string) =>
    status
        .toLowerCase()
        .replace(/_/g, ' ')
        .replace(/^./, (char) => char.toUpperCase());

export const EstatusIngreso = ({ estatus, reonly }: _EstatusIngresoProps) => {
    if (reonly)
        return estatusIngreso.slice(0, 3).map((item) => <Badge key={item.text} {...item} />);
    if (!reonly && (estatus === 'Sin registro' || estatus === '')) return 'Sin registro';

    if (estatus === 'Unidades procesadas') {
        return <Badge {...estatusIngreso[9]} />;
    }
    if (estatus === 'Unidades no procesadas') return <Badge {...estatusIngreso[10]} />;
    if (
        estatus?.includes('Altruista') ||
        estatus?.includes('Aferesis') ||
        estatus?.includes('Autóloga') ||
        estatus?.includes('Dirigida') ||
        estatus?.includes('Familiar') ||
        estatus?.includes('Unidad con autoexclusión')
    ) {
        return estatusIngreso.map(
            (item) => item.text.includes(estatus) && <Badge key={item.text} {...item} />,
        );
    }
    if (estatus?.includes('EN_PROCESO')) {
        return estatusIngreso.map(
            (item) =>
                item.text.includes(formatStatus(estatus)) && <Badge key={item.text} {...item} />,
        );
    }
    return estatusIngreso.map((item) => <Badge key={item.text} {...item} />);
};
