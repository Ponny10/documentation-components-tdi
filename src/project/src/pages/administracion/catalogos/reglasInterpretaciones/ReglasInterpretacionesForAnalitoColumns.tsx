import { Input } from 'components/Input';
import { Select } from 'components/Select';
import { Svg } from 'components/Svg';
import type { _Column } from 'models/components/table';
import type { _ReglaInterpretacionRow } from 'models/administracion/catalogos/reglasInterpretaciones';

type _Option = { label: string; value: any };

type ColDef = {
    header: string;
    accessor: keyof _ReglaInterpretacionRow;
    render?: 'input' | 'select';
    options?: _Option[];
};

type _Props = {
    tipoMetodoOptions: _Option[];
    tipoEdadMedidaOptions: _Option[];
    sexoOptions: _Option[];
    onRowChange: (
        rowId: number | string,
        accessor: keyof _ReglaInterpretacionRow,
        value: any,
    ) => void;
    onRowAction: (row: _ReglaInterpretacionRow) => void;
};

const TIPO_METODO = {
    RANGO: '1',
    TEXTO: '2',
    TABLA: '3',
};

const camposHabilitadosPorMetodo: Record<string, (keyof _ReglaInterpretacionRow)[]> = {
    [TIPO_METODO.RANGO]: [
        'tipoMetodoInterpretacionesFk',
        'sexoFk',
        'edadMaxima',
        'valorMinimoReferencia',
        'valorMaximoReferencia',
        'valorMinimoGrisReferencia',
        'valorMaximoGrisReferencia',
    ],
    [TIPO_METODO.TEXTO]: [
        'tipoMetodoInterpretacionesFk',
        'sexoFk',
        'edadMaxima',
        'valorTextoReferencia',
    ],
    [TIPO_METODO.TABLA]: [
        'tipoMetodoInterpretacionesFk',
        'sexoFk',
        'edadMaxima',
        'valorTextoReferencia',
    ],
};

const camposBase: (keyof _ReglaInterpretacionRow)[] = ['tipoMetodoInterpretacionesFk', 'sexoFk'];

const isFieldEnabled = (
    row: _ReglaInterpretacionRow,
    accessor: keyof _ReglaInterpretacionRow,
): boolean => {
    if (!row.tipoMetodoInterpretacionesFk) return camposBase.includes(accessor);
    if (accessor === 'tipoEdadMedidaFk')
        console.log(
            'tipoEdadMedidaFk enabled:',
            camposHabilitadosPorMetodo[row.tipoMetodoInterpretacionesFk]?.includes(accessor) ??
                false,
            'row.tipoMetodo:',
            row.tipoMetodoInterpretacionesFk,
        );
    return (
        camposHabilitadosPorMetodo[row.tipoMetodoInterpretacionesFk]?.includes(accessor) ?? false
    );
};

const renderMap = {
    input: (
        row: _ReglaInterpretacionRow,
        accessor: keyof _ReglaInterpretacionRow,
        _options: _Option[] | undefined,
        onRowChange: _Props['onRowChange'],
    ) => (
        <Input
            value={row[accessor] ?? ''}
            name={`row-${row.id}-${String(accessor)}`}
            disabled={!isFieldEnabled(row, accessor)}
            onChange={(e) => onRowChange(row.id, accessor, e.target.value)}
        />
    ),
    select: (
        row: _ReglaInterpretacionRow,
        accessor: keyof _ReglaInterpretacionRow,
        options: _Option[] | undefined,
        onRowChange: _Props['onRowChange'],
    ) => (
        <Select
            value={row[accessor] ?? ''}
            options={options ?? []}
            name={`row-${row.id}-${String(accessor)}`}
            disabled={!isFieldEnabled(row, accessor)}
            onChange={(value) => onRowChange(row.id, accessor, value)}
            defaultValue="Seleccionar..."
        />
    ),
};

export const GetReglasInterpretacionesForAnalitoColumns = ({
    tipoMetodoOptions,
    tipoEdadMedidaOptions,
    sexoOptions,
    onRowChange,
    onRowAction,
}: _Props): _Column<_ReglaInterpretacionRow>[] => {
    const colDefs: ColDef[] = [
        {
            header: 'Tipo Metodo interpretación',
            accessor: 'tipoMetodoInterpretacionesFk',
            render: 'select',
            options: tipoMetodoOptions,
        },
        {
            header: 'Tipo edad medida',
            accessor: 'tipoEdadMedidaFk',
            render: 'select',
            options: tipoEdadMedidaOptions,
        },
        { header: 'Edad máxima', accessor: 'edadMaxima', render: 'input' },
        { header: 'Sexo', accessor: 'sexoFk', render: 'select', options: sexoOptions },
        { header: 'Valor mínimo', accessor: 'valorMinimoReferencia', render: 'input' },
        { header: 'Valor máximo', accessor: 'valorMaximoReferencia', render: 'input' },
        { header: 'Valor mínimo gris', accessor: 'valorMinimoGrisReferencia', render: 'input' },
        { header: 'Valor máximo gris', accessor: 'valorMaximoGrisReferencia', render: 'input' },
        { header: 'Valor texto', accessor: 'valorTextoReferencia', render: 'input' },
    ];

    const dataCols: _Column<_ReglaInterpretacionRow>[] = colDefs.map(
        ({ header, accessor, render, options }) => ({
            header,
            accessor,
            visible: true,
            ...(render && {
                render: (row) => renderMap[render](row, accessor, options, onRowChange),
            }),
        }),
    );

    const actionCol: _Column<_ReglaInterpretacionRow> = {
        header: 'Acciones',
        accessor: 'id',
        visible: true,
        sortable: false,
        width: '80px',
        render: (row) => (
            <div className="flex space-x-2 px-1">
                <Svg
                    className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                    name="trash"
                    onClick={() => onRowAction(row)}
                    size={20}
                />
            </div>
        ),
    };

    return [...dataCols, actionCol];
};
