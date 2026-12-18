import { useDispatch, useSelector } from 'react-redux';

import type { _Bitacora } from 'models/seguridad/bitacora';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetBitacoraColumns } from './BitacoraColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalBitacora } from './ModalBitacora';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { useEffect, useRef, useState } from 'react';

export default () => {
    const lastCatalogsDependencies = useRef<string>('');
    const dispatch = useDispatch();
    const [fechaCreoInicio, setFechaCreoInicio] = useState<Date | null>(null);
    const [fechaCreoFin, setFechaCreoFin] = useState<Date | null>(null);
    const [nombreUsuario, setNombreUsuario] = useState('');
    const [nombreVista, setNombreVista] = useState('');
    const [tipoMovimientoFk, setTipoMovimientoFk] = useState<number>(0);
    const filtros = {
        nombreUsuario: nombreUsuario || undefined,
        nombreVista: nombreVista || undefined,
        fechaCreoInicio: fechaCreoInicio ? fechaCreoInicio.toISOString() : undefined,
        fechaCreoFinal: fechaCreoFin ? fechaCreoFin.toISOString() : undefined,
        tipoMovimientoFk: tipoMovimientoFk ? tipoMovimientoFk : undefined,
    };
    useEffect(() => {
        dispatch(actions.seguridad.bitacora.setCurrentPage(1));
    }, [nombreUsuario, nombreVista, fechaCreoInicio, fechaCreoFin, dispatch]);

    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context: 'Bitacoras',
        catalogs: {},
    });

    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(
        (state: RootState) => state.seguridad.bitacora,
    );
    const { tiposMovimientosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoMovimientoReducer,
    );

    useEffect(() => {
        dispatch(actions.seguridad.bitacora.getCatalogDependencies(validationCatalogs.context));
    }, []);

    useEffect(() => {
        if (dependenciasCatalogos.dependencies.length === 0) return;
        let catalogsDependencies: Record<string, Date> = {};

        dependenciasCatalogos.dependencies.map((value) => {
            if (value.includes('TipoMovimiento') && tiposMovimientosCombo) {
                catalogsDependencies.TipoMovimiento = tiposMovimientosCombo.lastUpdated;
            }
        });

        setValidationCatalogs((prev) => {
            if (JSON.stringify(prev.catalogs) === JSON.stringify(catalogsDependencies)) {
                return prev;
            }
            return {
                ...prev,
                catalogs: catalogsDependencies,
            };
        });
    }, [dependenciasCatalogos.dependencies]);

    useEffect(() => {
        const serialized = JSON.stringify(validationCatalogs);

        if (serialized === lastCatalogsDependencies.current) return;

        lastCatalogsDependencies.current = serialized;
        dispatch(actions.seguridad.bitacora.getCatalogDependenciesValidation(validationCatalogs));
    }, [validationCatalogs, validationCatalogs.catalogs]);

    useEffect(() => {
        if (dependenciasCatalogosValidation.missingDependencies.length > 0) {
            dispatch(actions.seguridad.bitacora.getCatalogs(validationCatalogs));
        }
    }, [dependenciasCatalogosValidation, validationCatalogs]);

    const {
        catalogSelect,
        columns,
        deleteFlag,
        handleItemsPerPageChange,
        handleRefresh,
        handlePageChange,
        info,
        orderColumns,
        results,
        setCatalogSelect,
        setDeleteFlag,
        setShowModal,
        showModal,
    } = useCatalog<_Bitacora>({
        selector: (state) => state.seguridad.bitacora,
        actions: {
            getSearch: actions.seguridad.bitacora.getSearchBitacora,
            setCurrentPage: actions.seguridad.bitacora.setCurrentPage,
            setPageSize: actions.seguridad.bitacora.setPageSize,
        },
        getColumns: GetBitacoraColumns,
        extraParams: filtros,
    });

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Nombre de usuario',
                        name: 'nombreUsuario',
                        onChange: (e) => setNombreUsuario(e.target.value),
                        value: nombreUsuario,
                        width: 260,
                        type: 'input',
                    },
                    {
                        label: 'Vista',
                        name: 'nombreVista',
                        onChange: (e) => setNombreVista(e.target.value),
                        value: nombreVista,
                        width: 260,
                        type: 'input',
                    },
                    {
                        type: 'date',
                        label: 'Fecha Inicio',
                        name: 'fechaCreoInicio',
                        value: fechaCreoInicio,
                        onChange: setFechaCreoInicio,
                        width: 360,
                        showTimeSelect: true,
                    },
                    {
                        type: 'date',
                        label: 'Fecha Fin',
                        name: 'fechaFin',
                        value: fechaCreoFin,
                        onChange: setFechaCreoFin,
                        width: 360,
                        showTimeSelect: true,
                    },
                    {
                        options: tiposMovimientosCombo
                            ? tiposMovimientosCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : [],
                        name: 'tipoMovimientoFk',
                        onChange: (e) => setTipoMovimientoFk(e as number),
                        value: tipoMovimientoFk,
                        width: 200,
                        label: 'Tipo CRUD',
                        type: 'select',
                    },
                ]}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalBitacora}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={actions.seguridad.bitacora.setUpdatetOrderColumns}
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.seguridad.bitacora.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
