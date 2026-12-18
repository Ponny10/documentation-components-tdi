import { useState } from 'react';
import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { GetConsultaExternaDonadorColumns } from './ConsultaExternaDonadorColumns';
import { ModalConsultaExternaDonador } from './ModalConsultaExternaDonador';
import type { _ConsultaExternaDonador } from 'models/consultaExterna/consultaExternaDonador';
import type { RootState } from 'store/index';

export default () => {
    const [externalUnidadMedicaId, setExternalUnidadMedicaId] = useState(0);
    const { conexionUnidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.conexionUnidadMedicaReducer,
    );

    useGetCatalogosDependiente({
        context: 'ConsultaExternaDonadores',
        selector: (state) => state.consultaExterna.consultaExternaDonador,
        catalogosDependientes: {
            ConexionUnidadMedica: conexionUnidadMedicaCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.consultaExterna.consultaExternaDonador.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.consultaExterna.consultaExternaDonador.getCatalogDependenciesValidation,
            getCatalogs: actions.consultaExterna.consultaExternaDonador.getCatalogs,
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
    } = useCatalog<_ConsultaExternaDonador>({
        selector: (state) => state.consultaExterna.consultaExternaDonador,
        actions: {
            getSearch:
                actions.consultaExterna.consultaExternaDonador.getSearchConsultaExternaDonador,
            setCurrentPage: actions.consultaExterna.consultaExternaDonador.setCurrentPage,
            setPageSize: actions.consultaExterna.consultaExternaDonador.setPageSize,
        },
        extraParams: { externalUnidadMedicaId },
        getColumns: GetConsultaExternaDonadorColumns,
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
                        width: 360,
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
                ModalComponent={ModalConsultaExternaDonador}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.consultaExterna.consultaExternaDonador.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.consultaExterna.consultaExternaDonador.updateOrderColumnsVisibility
                }
            />
        </div>
    );
};
