import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { GetEstadoColumns } from './EstadoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalEstado } from './ModalEstado';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _Estado } from 'models/administracion/catalogos/estado';
import { useState } from 'react';

export default () => {
    const { paisCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.paisReducer,
    );
    const [paisIdSelect, setPaisIdSelect] = useState<number>(143);

    useGetCatalogosDependiente({
        context: 'Estados',
        selector: (state) => state.administracion.catalogos.estadoReducer,
        catalogosDependientes: {
            Pais: paisCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.estadoActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.estadoActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.estadoActions.getCatalogs,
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
    } = useCatalog({
        actions: {
            getSearch: actions.administracion.catalogos.estadoActions.getSearchEstado,
            setCurrentPage: actions.administracion.catalogos.estadoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.estadoActions.setPageSize,
        },
        getColumns: GetEstadoColumns,
        selector: (state) => state.administracion.catalogos.estadoReducer,
        extraParams: {
            paisId: paisIdSelect ?? 0,
        },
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
                        label: 'Pais',
                        name: 'paisIdSelect',
                        onChange: (e) => setPaisIdSelect(e as number),
                        options: paisCombo
                            ? paisCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : [],
                        type: 'select',
                        value: paisIdSelect,
                        width: 360,
                    },
                    {
                        disabled: (paisIdSelect === 0 && paisIdSelect === null) || !paisIdSelect,
                        label: 'Buscar',
                        name: 'searchEstado',
                        onChange: (e) => setSearch(e.target.value),
                        placeholder: 'Realizar busqueda...',
                        type: 'input',
                        value: search,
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
                ModalComponent={ModalEstado}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.estadoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.estadoActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
