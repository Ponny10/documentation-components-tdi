import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import type { _Column } from 'models/components/table';
import type { _EgresoExternoBolsaSeleccionada } from 'models/bancoDeSangre/egresosExternos';

interface EgresosExternosBolsaColumnsProps {
    onTemperatureChange: (id: number, temperatura: number | '') => void;
    onRemove: (id: number) => void;
}

export const egresosExternosBolsaColumns = ({
    onTemperatureChange,
    onRemove,
}: EgresosExternosBolsaColumnsProps): _Column<_EgresoExternoBolsaSeleccionada>[] => [
    {
        header: 'Acciones',
        sortable: false,
        width: '70px',
        render: (row) => {
            const id = row.fragmentacionId ?? row.referenciaId;
            return id === null || id === undefined ? null : (
                <Svg
                    className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                    name="trash"
                    onClick={() => onRemove(id)}
                    size={20}
                    tooltip="Quitar bolsa"
                />
            );
        },
    },
    {
        accessor: 'bolsaClave',
        header: 'Clave bolsa',
        render: (row) => row.bolsaClave ?? row.clave ?? '—',
    },
    {
        accessor: 'clave',
        header: 'Clave fragmentación',
        render: (row) => row.clave ?? '—',
    },
    {
        header: 'Temperatura °C',
        render: (row) => {
            const id = row.fragmentacionId ?? row.referenciaId;
            if (id === null || id === undefined) return null;

            return (
                <Input
                    aria-label={`Temperatura de ${row.bolsaClave ?? row.clave ?? id}`}
                    inputMode="decimal"
                    min={0}
                    name={`temperatura-${id}`}
                    onChange={(event) => {
                        const value = event.target.value;
                        const temperature = value === '' ? '' : Number(value);
                        if (temperature === '' || (Number.isFinite(temperature) && temperature >= 0)) {
                            onTemperatureChange(id, temperature);
                        }
                    }}
                    step="any"
                    type="number"
                    value={row.temperatura}
                    width={120}
                />
            );
        },
        width: '150px',
    },
];
