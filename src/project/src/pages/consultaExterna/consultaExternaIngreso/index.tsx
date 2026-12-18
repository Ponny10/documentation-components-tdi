import { useState } from 'react';
import { useSelector } from 'react-redux';
import { format } from 'date-fns';

import { actions } from 'store/slices';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { GetConsultaExternaIngresoColumns } from './ConsultaExternaIngresoColumns';
import { ModalConsultaExternaIngreso } from './ModalConsultaExternaIngreso';
import type { _ConsultaExternaIngreso } from 'models/consultaExterna/consultaExternaIngreso';
import type { RootState } from 'store/index';

export default () => {
    const [fechaInicio, setFechaInicio] = useState(() => new Date());
    const [fechaFin, setFechaFin] = useState<Date | null>(null);
    const [externalUnidadMedicaId, setExternalUnidadMedicaId] = useState(0);
    const { conexionUnidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.conexionUnidadMedicaReducer,
    );

    useGetCatalogosDependiente({
        context: 'ConsultaExternaIngresos',
        selector: (state) => state.consultaExterna.consultaExternaIngreso,
        catalogosDependientes: {
            ConexionUnidadMedica: conexionUnidadMedicaCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.consultaExterna.consultaExternaIngreso.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.consultaExterna.consultaExternaIngreso.getCatalogDependenciesValidation,
            getCatalogs: actions.consultaExterna.consultaExternaIngreso.getCatalogs,
        },
    });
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
        search,
        setCatalogSelect,
        setDeleteFlag,
        setSearch,
        setShowModal,
        showModal,
        suppressNextSearch,
    } = useCatalog<_ConsultaExternaIngreso>({
        selector: (state) => state.consultaExterna.consultaExternaIngreso,
        actions: {
            getSearch:
                actions.consultaExterna.consultaExternaIngreso.getSearchConsultaExternaIngreso,
            setCurrentPage: actions.consultaExterna.consultaExternaIngreso.setCurrentPage,
            setPageSize: actions.consultaExterna.consultaExternaIngreso.setPageSize,
        },
        extraParams: {
            externalUnidadMedicaId,
            fechainicio: format(fechaInicio, 'yyyy-MM-dd'),
            fechafin: fechaFin ? format(fechaFin, 'yyyy-MM-dd') : null,
        },
        getColumns: GetConsultaExternaIngresoColumns,
        autoSearch: false,
    });

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Buscar',
                        name: 'search',
                        onChange: (event) => setSearch(event.target.value),
                        placeholder: 'Realizar búsqueda...',
                        type: 'input',
                        value: search,
                        width: 320,
                    },
                    {
                        label: 'Fecha inicio',
                        maxDate: fechaFin ?? undefined,
                        name: 'fechainicio',
                        onChange: (date) => setFechaInicio(date ?? new Date()),
                        type: 'date',
                        value: fechaInicio,
                    },
                    {
                        label: 'Fecha fin',
                        minDate: fechaInicio,
                        name: 'fechafin',
                        onChange: setFechaFin,
                        type: 'date',
                        value: fechaFin,
                    },
                    {
                        label: 'Unidad médica externa',
                        name: 'externalUnidadMedicaId',
                        onChange: (value) => setExternalUnidadMedicaId(Number(value) || 0),
                        onClear: () => {
                            suppressNextSearch();
                            setExternalUnidadMedicaId(0);
                        },
                        options: conexionUnidadMedicaCombo
                            ? conexionUnidadMedicaCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : [],
                        placeholder: 'Seleccione unidad médica externa',
                        type: 'select',
                        value: externalUnidadMedicaId,
                        width: 360,
                    },
                ]}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalConsultaExternaIngreso}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.consultaExterna.consultaExternaIngreso.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.consultaExterna.consultaExternaIngreso.updateOrderColumnsVisibility
                }
            />
        </div>
    );
};
