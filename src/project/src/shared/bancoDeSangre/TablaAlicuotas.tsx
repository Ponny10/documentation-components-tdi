import { Input } from 'components/Input';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type { _Fragmentos } from 'models/bancoDeSangre/fragmentacionPediatrica';

type _TablaAlicuotasProps = {
    alicuotas: _Fragmentos[];
    onVolumenChange: (props: _Fragmentos) => void;
    volumenTotalInicial: number;
};

export default function TablaAlicuotas({ alicuotas, onVolumenChange, volumenTotalInicial }: _TablaAlicuotasProps) {
    const columns: _Column<_Fragmentos>[] = [
        { accessor: 'fragmentacionClave', header: 'Alicuota', sortable: false },
        {
            header: 'Volumen',
            sortable: false,
            render: ({ fragmentacionClave, volumen }) => (
                <Input
                    aria-label="Volumen"
                    min={0}
                    name={`volumen-${fragmentacionClave}`}
                    onChange={(event) =>
                        onVolumenChange({
                            fragmentacionClave,
                            volumen: Number(event.target.value)
                        })
                    }
                    type="number"
                    value={volumen}
                />
            ),
        },
    ];
    const total = alicuotas.reduce((sum, { volumen }) => sum + (Number(volumen) || 0), 0);
    const totalClassName =
        total === volumenTotalInicial ? 'bg-success' : total < volumenTotalInicial ? 'bg-warning' : 'bg-error';

    return (
        <div className="flex flex-col gap-2 h-full">
            <div className="overflow-auto">
                <Table columns={columns} data={alicuotas} />
            </div>
            <div className="flex items-center justify-end gap-2">
                <Text custom text="Total fragmentación:" className="text-sm text-base-700" />
                <Input
                    aria-label="Total fragmentación"
                    name="totalFragmentacion"
                    readOnly
                    className={`text-base-50 rounded ${totalClassName}`}
                    type="number"
                    value={total}
                    width={90}
                />
            </div>
        </div>
    );
}
