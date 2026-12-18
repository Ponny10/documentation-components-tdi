import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { Disponibilidad } from 'src/utils/constants';
import { GetComponentesFraccionamientoColumns } from './ModalColumnsCreateFragmentation';
import { TreeView } from 'components/TreeView';
import { useDebounce } from 'src/utils/hooks/useDebounce_';
import BolsaRow from './BolsaRow';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import ComponentListContainer from './ComponentListContainer';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _BolsaFraccionamiento } from 'models/bancoDeSangre/fragmentaciones';
import type { RootState } from 'store/index';

import {
    makeSelectAreAllFoliosSelected,
    selectCanRevertir,
    selectLoadingBuscar,
    selectLoadingGuardar,
    selectRangeFrom,
    selectRangeTo,
} from 'store/slices/bancoDeSangre/fragmentaciones';
import BolsasSkeleton from './BolsasSkeleton';

const GestionFragmentacionesPage = () => {
    const rangeFrom = useSelector(selectRangeFrom);
    const rangeTo = useSelector(selectRangeTo);
    const { bolsas } = useSelector((state: RootState) => state.bancoDeSangre.fragmentaciones);
    const allFolios = bolsas.map((b) => Number(b.bolsaClave));
    const allSelected = useSelector(makeSelectAreAllFoliosSelected(allFolios));
    const canRevertir = useSelector(selectCanRevertir);
    const loadingGuardar = useSelector(selectLoadingGuardar);
    const loadingBuscar = useSelector(selectLoadingBuscar);
    const dispatch = useDispatch();

    const sinFiltros = !rangeFrom.trim() && !rangeTo.trim();

    const debouncedFrom = useDebounce(rangeFrom.trim(), 400);
    const debouncedTo = useDebounce(rangeTo.trim(), 400);

    useEffect(() => {
        if (!debouncedFrom && !debouncedTo) {
            dispatch(actions.bancoDeSangre.fragmentaciones.setBolsasFragmentacion([]));
            dispatch(actions.bancoDeSangre.fragmentaciones.clearFoliosBolsas());
            return;
        }

        dispatch(
            actions.bancoDeSangre.fragmentaciones.getBolsasFragmentacion({
                desde: debouncedFrom,
                hasta: debouncedTo,
            }),
        );
    }, [debouncedFrom, debouncedTo, dispatch]);

    useEffect(() => {
        dispatch(actions.bancoDeSangre.fragmentaciones.getComponentes());
    }, [dispatch]);

    const handleRangeFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(actions.bancoDeSangre.fragmentaciones.setRangeFrom(e.target.value));
    };

    const handleRangeToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(actions.bancoDeSangre.fragmentaciones.setRangeTo(e.target.value));
    };

    const handleToggleSelectAll = () => {
        dispatch(actions.bancoDeSangre.fragmentaciones.toggleSelectAllFolios(allFolios));
    };

    const handleVolumenChange = (componenteId: string, volumen: string) => {
        dispatch(
            actions.bancoDeSangre.fragmentaciones.updateVolumenComponente({
                componenteId,
                volumen,
            }),
        );
    };

    const handleRevertir = () => {
        dispatch(actions.bancoDeSangre.fragmentaciones.revertir());
        dispatch(actions.bancoDeSangre.fragmentaciones.clearSelection());
        dispatch(actions.bancoDeSangre.fragmentaciones.clearFoliosBolsas());
    };

    const handleGuardar = () => {
        dispatch(actions.bancoDeSangre.fragmentaciones.guardarFragmentaciones());
    };

    return (
        <div className="flex flex-col w-full h-full min-h-0 gap-2">
            <div className="flex flex-1 min-h-0 flex-row gap-2">
                <div className="flex flex-2 flex-col gap-2 min-h-0">
                    <BuscadorConFiltros
                        filtros={[
                            {
                                label: 'Desde',
                                name: 'rangeFrom',
                                onChange: handleRangeFromChange,
                                value: rangeFrom,
                                width: 180,
                                type: 'input',
                            },
                            {
                                label: 'Hasta',
                                name: 'rangeTo',
                                onChange: handleRangeToChange,
                                value: rangeTo,
                                width: 180,
                                type: 'input',
                            },
                        ]}
                    />

                    {sinFiltros ? (
                        <div className="flex flex-1  justify-center text-center">
                            <Text
                                className="text-sm text-base-500"
                                custom
                                text="Ingresa un folio en «Desde» o «Hasta» para buscar bolsas."
                            />
                        </div>
                    ) : loadingBuscar ? (
                        <BolsasSkeleton />
                    ) : (
                        <>
                            <div className="w-full flex items-center gap-2 shrink-0">
                                <Checkbox
                                    name="selectAll"
                                    onChange={handleToggleSelectAll}
                                    checked={allSelected}
                                />
                                <Text
                                    className="font-medium text-sm text-base-700"
                                    custom
                                    text={`Seleccionar todo ${allFolios.length} resultados`}
                                />
                            </div>

                            <div className="flex-1 min-h-0 overflow-auto">
                                <TreeView<_BolsaFraccionamiento>
                                    data={bolsas}
                                    getId={(node) => node.bolsaClave}
                                    renderContent={(node, info) => (
                                        <BolsaRow
                                            node={node}
                                            isExpanded={info.isExpanded}
                                            hasChildren={info.hasChildren}
                                        />
                                    )}
                                    renderChildren={(node) => {
                                        if (!node.componente || node.componente.length === 0)
                                            return;

                                        const enAlmacen =
                                            node.disponibilidadId === Disponibilidad.EN_ALMACEN;

                                        const componentesColumns =
                                            GetComponentesFraccionamientoColumns({
                                                onVolumenChange: handleVolumenChange,
                                                disabled: enAlmacen,
                                            });

                                        return (
                                            <div className="ml-8 mb-4">
                                                <Table
                                                    columns={componentesColumns}
                                                    data={node.componente}
                                                />
                                            </div>
                                        );
                                    }}
                                />
                            </div>
                        </>
                    )}
                </div>
                <div className="flex flex-col min-h-0 w-80 shrink-0 p-2 gap-2">
                    <ComponentListContainer />
                    <div className="flex flex-col justify-end gap-2">
                        <div className="flex gap-2 justify-end">
                            <Button
                                text="Restaurar"
                                size="md"
                                disabled={!canRevertir || loadingGuardar}
                                reasonDisabled={
                                    !canRevertir
                                        ? 'No hay componentes fragmentados en la selección'
                                        : undefined
                                }
                                onClick={handleRevertir}
                                typeButton="secondary"
                            />
                            <Button
                                text="Guardar"
                                onClick={handleGuardar}
                                loading={loadingGuardar}
                                typeButton="primary"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GestionFragmentacionesPage;
