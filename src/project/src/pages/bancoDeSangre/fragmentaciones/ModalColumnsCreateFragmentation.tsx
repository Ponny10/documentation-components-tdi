import { Input } from 'components/Input';
import type { _Column } from 'models/components/table';
import type { _ComponenteFraccionamiento } from 'models/bancoDeSangre/fragmentaciones';
import { Text } from 'components/Text';
import { formatDateTime } from 'utils/formatDates';

type _GetComponentesFraccionamientoColumnsProps = {
    onVolumenChange: (componenteId: string, volumen: string) => void;
    disabled?: boolean;
};

const VOLUMEN_REGEX = /^\d{0,3}(\.\d{0,2})?$/;

const isValidVolumenInput = (value: string) => {
    if (value === '') return true;
    return VOLUMEN_REGEX.test(value);
};

const clampVolumen = (value: string) => {
    if (value === '') return '';
    const numeric = Number(value);
    if (Number.isNaN(numeric)) return '';
    const clamped = Math.min(999, Math.max(1, numeric));
    return String(clamped);
};

export const GetComponentesFraccionamientoColumns = ({
    onVolumenChange,
    disabled = false,
}: _GetComponentesFraccionamientoColumnsProps): _Column<_ComponenteFraccionamiento>[] => [
    { accessor: 'componenteClave', header: 'Componente' },
    { accessor: 'anticuagulante', header: 'Anticoagulante' },
    {
        accessor: 'volumen',
        header: 'Volumen (ml)',
        render: (row: _ComponenteFraccionamiento) => (
            <Input
                name={`volumen-${row.componenteId}`}
                value={row.volumen}
                disabled={disabled}
                onChange={(e) => {
                    const { value } = e.target;
                    if (isValidVolumenInput(value)) {
                        onVolumenChange(row.componenteId, value);
                    }
                }}
                onBlur={(e) => {
                    onVolumenChange(row.componenteId, clampVolumen(e.target.value));
                }}
            />
        ),
    },
    {
        accessor: 'fechaCaducidad',
        header: 'Fecha Caducidad',
        render: (row: _ComponenteFraccionamiento) => (
            <Text text={formatDateTime(row.fechaCaducidad)} custom />
        ),
    },
];
