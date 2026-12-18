import lowerFirst from 'src/utils/lowerFirst';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import { Input } from 'components/Input';
import type { _FragmentoBolsa } from 'models/bancoDeSangre/devolucionComponentes';

interface _GetAgregarBolsasColumnsProps {
    orderColumns?: _OrderColumns[];
    selectedIds: number[];
    onToggleRow: (row: _FragmentoBolsa) => void;
}

export const GetAgregarBolsasColumns = ({
    orderColumns,
    selectedIds,
    onToggleRow,
}: _GetAgregarBolsasColumnsProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    return [...orderColumns]
        .filter((col) => col.nombre.toLowerCase() !== 'acciones')
        .sort((a, b) => a.orden - b.orden)
        .map((col) => {
            if (col.nombre.toLowerCase() === 'seleccion') {
                return {
                    ...col,
                    header: col.field,
                    accessor: col.nombre,
                    render: (row: _FragmentoBolsa) => (
                        <div className="flex justify-center">
                            <Input
                                type="checkbox"
                                className="cursor-pointer"
                                checked={selectedIds.includes(row.fragmentacionId)}
                                onChange={() => onToggleRow(row)}
                            />
                        </div>
                    ),
                    width: '40px',
                };
            }

            const accessor = lowerFirst(col.nombre);

            return {
                ...col,
                accessor,
                header: col.field,
                width: accessor === 'componente' ? '200px' : '',
            };
        });
};
