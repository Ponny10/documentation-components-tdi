import { useState } from 'react';
import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { GetConsultaExternaBolsaColumns } from './ConsultaExternaBolsaColumns';
import { ModalConsultaExternaBolsa } from './ModalConsultaExternaBolsa';
import type { _ConsultaExternaBolsa } from 'models/consultaExterna/consultaExternaBolsa';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import type { RootState } from 'store/index';

export default () => {
    const [externalUnidadMedicaId, setExternalUnidadMedicaId] = useState(0);
    const { conexionUnidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.conexionUnidadMedicaReducer,
    );

    useGetCatalogosDependiente({
        context: 'ConsultaExternaBolsas',
        selector: (state) => state.consultaExterna.consultaExternaBolsa,
        catalogosDependientes: {
            ConexionUnidadMedica: conexionUnidadMedicaCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.consultaExterna.consultaExternaBolsa.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.consultaExterna.consultaExternaBolsa.getCatalogDependenciesValidation,
            getCatalogs: actions.consultaExterna.consultaExternaBolsa.getCatalogs,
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
    } = useCatalog<_ConsultaExternaBolsa>({
        selector: (state) => state.consultaExterna.consultaExternaBolsa,
        actions: {
            getSearch: actions.consultaExterna.consultaExternaBolsa.getSearchConsultaExternaBolsa,
            setCurrentPage: actions.consultaExterna.consultaExternaBolsa.setCurrentPage,
            setPageSize: actions.consultaExterna.consultaExternaBolsa.setPageSize,
        },
        extraParams: { externalUnidadMedicaId },
        getColumns: GetConsultaExternaBolsaColumns,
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
                ModalComponent={ModalConsultaExternaBolsa}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.consultaExterna.consultaExternaBolsa.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.consultaExterna.consultaExternaBolsa.updateOrderColumnsVisibility
                }
            />
        </div>
    );
};
