import { useEffect, useMemo, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type {
    _ComponenteCompatibilidad,
    _RequestCompatibilidad,
} from 'models/administracion/catalogos/componente';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';

type _Rh = 'neg' | 'pos';

type _CompatibilidadGrupo = {
    id: number;
    grupo: string;
    rhNegativo: boolean;
    rhPositivo: boolean;
};

type _CompatibilidadItem = {
    id: number;
    grupo: string;
    rh: _Rh;
};

type _TipoTabla = 'receptor' | 'disponente';

const getInitialData = (items: _ItemCatalog[] = []) => {
    if (items.length > 0) {
        return items.map(({ descripcion, id }) => ({
            id,
            grupo: descripcion,
            rhNegativo: false,
            rhPositivo: false,
        }))
    }
    return null;
}

const getSelectedItems = (data: _CompatibilidadGrupo[]): _CompatibilidadItem[] =>
    data.flatMap((item) => [
        ...(item.rhNegativo ? [{ id: item.id, grupo: item.grupo, rh: 'neg' as const }] : []),
        ...(item.rhPositivo ? [{ id: item.id, grupo: item.grupo, rh: 'pos' as const }] : []),
    ]);

type _FormCompatibilidadesProps = {
    componenteFk: number;
};

export const FormCompatibilidades = ({ componenteFk }: _FormCompatibilidadesProps) => {
    const dispatch = useDispatch();
    const grupoSanguinioList = useSelector(
        (state: RootState) => state.administracion.catalogos.componenteReducer.grupoSanguinio,
    );
    const compatibilidadesApi = useSelector(
        (state: RootState) => state.administracion.catalogos.componenteReducer.compatibilidades,
    );
    const [receptores, setReceptores] = useState<_CompatibilidadGrupo[] | null>(getInitialData);
    const [disponentes, setDisponentes] = useState(getInitialData);
    const [relaciones, setRelaciones] = useState<_ComponenteCompatibilidad[]>([]);

    useEffect(() => {
        dispatch(actions.administracion.catalogos.componenteActions.getCompatibilidades(componenteFk));
    }, [componenteFk, dispatch]);

    useEffect(() => {
        setRelaciones(compatibilidadesApi);
    }, [compatibilidadesApi]);

    useEffect(() => {
        if (!grupoSanguinioList.length) {
            dispatch(actions.administracion.catalogos.componenteActions.getGrupoSanguinio());
        }
    }, [dispatch, grupoSanguinioList.length]);

    useEffect(() => {
        if (!grupoSanguinioList.length) return;
        const data = getInitialData(grupoSanguinioList);
        setReceptores(data);
        setDisponentes(data);
    }, [grupoSanguinioList]);

    const selectedReceptores = useMemo(() => receptores && getSelectedItems(receptores), [receptores]);
    const selectedDisponentes = useMemo(() => disponentes && getSelectedItems(disponentes), [disponentes]);

    const updateTable = (
        tipo: _TipoTabla,
        grupo: string,
        field: 'rhNegativo' | 'rhPositivo',
        checked: boolean,
    ) => {
        const setter = tipo === 'receptor' ? setReceptores : setDisponentes;
        setter((current) => current &&
            current.map((item) => ({
                ...item,
                rhNegativo: item.grupo === grupo && field === 'rhNegativo' ? checked : false,
                rhPositivo: item.grupo === grupo && field === 'rhPositivo' ? checked : false,
            })),
        );
    };

    const handleAdd = () => {
        const receptor = selectedReceptores?.[0];
        const disponente = selectedDisponentes?.[0];
        if (!receptor || !disponente) return;

        const request: _RequestCompatibilidad = {
            componenteFk,
            grupoSanguineoReceptorFk: receptor.id,
            grupoRhReceptorFk: receptor.rh === 'neg' ? 2 : 3,
            grupoSanguineoDisponenteFk: disponente.id,
            grupoRhDisponenteFk: disponente.rh === 'neg' ? 2 : 3,
        };
        dispatch(actions.administracion.catalogos.componenteActions.addCompatibilidad(request));
    };

    const getColumns = (tipo: _TipoTabla): _Column<_CompatibilidadGrupo>[] => [
        {
            accessor: 'grupo',
            header: 'Grupo',
            width: '90px',
        },
        {
            header: 'RH(-)',
            render: (row) => (
                <Checkbox
                    checked={row.rhNegativo}
                    name={`${tipo}-${row.id}-rh-negativo`}
                    onChange={(checked) => updateTable(tipo, row.grupo, 'rhNegativo', checked)}
                />
            ),
            sortable: false,
            width: '90px',
        },
        {
            header: 'RH(+)',
            render: (row) => (
                <Checkbox
                    checked={row.rhPositivo}
                    name={`${tipo}-${row.id}-rh-positivo`}
                    onChange={(checked) => updateTable(tipo, row.grupo, 'rhPositivo', checked)}
                />
            ),
            sortable: false,
            width: '90px',
        },
    ];

    const relationColumns: _Column<_ComponenteCompatibilidad>[] = [
        {
            header: 'Receptor',
            render: (row) => `${row.grupoSanguineoReceptor} (${row.grupoRhReceptor})`,
            width: '180px',
        },
        {
            header: 'Disponente',
            render: (row) => `${row.grupoSanguineoDisponente} (${row.grupoRhDisponente})`,
            width: '180px',
        },
        {
            header: 'Eliminar',
            render: (row) => (
                <Svg
                    name="x"
                    size={20}
                    className="fill-base-700 hover:fill-base-400"
                    onClick={() => {
                        setRelaciones((current) =>
                            current.filter(
                                (item) =>
                                    item.componenteCompatibilidadId !==
                                    row.componenteCompatibilidadId,
                            ),
                        )
                        dispatch(
                            actions.administracion.catalogos.componenteActions.deleteCompatibilidad({
                                id: row.componenteCompatibilidadId,
                                componenteFk,
                            }),
                        )
                    }}
                    tooltip="Eliminar compatibilidad"
                />
            ),
            sortable: false,
            width: '90px',
        },
    ];

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_160px] lg:items-start">
                <section>
                    <Text custom className="mb-2 block text-center text-sm font-semibold text-base-800">
                        Receptor
                    </Text>
                    <Table
                        columns={getColumns('receptor')}
                        data={receptores}
                        defaultWidth="90px"
                        maxHeight="220px"
                    />
                </section>

                <section>
                    <Text custom className="mb-2 block text-center text-sm font-semibold text-base-800">
                        Disponente
                    </Text>
                    <Table
                        columns={getColumns('disponente')}
                        data={disponentes}
                        defaultWidth="90px"
                        maxHeight="220px"
                    />
                </section>

                <div className="flex flex-row gap-2 lg:mt-8 lg:flex-col">
                    <Button
                        disabled={!selectedReceptores?.length || !selectedDisponentes?.length}
                        text="Agregar"
                        typeButton="custom"
                        className="w-full bg-base-200 text-base-700 hover:bg-primary-700"
                        onClick={handleAdd}
                    />
                </div>
            </div>

            <div className='h-60 mb-4'>
                <Table
                    columns={relationColumns}
                    data={relaciones}
                    defaultWidth="120px"
                    maxHeight="260px"
                />
            </div>
        </div>
    );
};
