import { useState } from 'react';
import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetConsultaExternaPacienteColumns } from './ConsultaExternaPacienteColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalConsultaExternaPaciente } from './ModalConsultaExternaPaciente';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _ConsultaExternaPaciente } from 'models/consultaExterna/consultaExternaPaciente';
import type { RootState } from 'store/index';

export default () => {
    const [externalUnidadMedicaId, setExternalUnidadMedicaId] = useState(0);
    const { conexionUnidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.conexionUnidadMedicaReducer,
    );

    useGetCatalogosDependiente({
        context: 'ConsultaExternaPacientes',
        selector: (state) => state.consultaExterna.consultaExternaPaciente,
        catalogosDependientes: {
            ConexionUnidadMedica: conexionUnidadMedicaCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.consultaExterna.consultaExternaPaciente.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.consultaExterna.consultaExternaPaciente.getCatalogDependenciesValidation,
            getCatalogs: actions.consultaExterna.consultaExternaPaciente.getCatalogs,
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
    } = useCatalog<_ConsultaExternaPaciente>({
        selector: (state) => state.consultaExterna.consultaExternaPaciente,
        actions: {
            getSearch:
                actions.consultaExterna.consultaExternaPaciente.getSearchConsultaExternaPaciente,
            setCurrentPage: actions.consultaExterna.consultaExternaPaciente.setCurrentPage,
            setPageSize: actions.consultaExterna.consultaExternaPaciente.setPageSize,
        },
        extraParams: {
            externalUnidadMedicaId,
        },
        getColumns: GetConsultaExternaPacienteColumns,
        autoSearch: false,
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
    });

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Buscar',
                        name: 'search',
                        onChange: (event) => setSearch(event.target.value),
                        placeholder: 'Realizar busqueda...',
                        type: 'input',
                        value: search,
                        width: 360,
                    },
                    {
                        label: 'Unidad medica externa',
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
                        placeholder: 'Seleccione unidad medica externa',
                        type: 'select',
                        value: externalUnidadMedicaId,
                        width: 360,
                    },
                ]}
                onAddClick={() => setShowModal(true)}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalConsultaExternaPaciente}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.consultaExterna.consultaExternaPaciente.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.consultaExterna.consultaExternaPaciente.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
