import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import type { _Mascara } from 'models/administracion/catalogos/mascara';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { GetMascaraColumns } from './MascaraColumns';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalMascara } from './ModalMascara';
import { ModalMascaraDetalles } from './ModalMascaraDetalles';

export default () => {
    const dispatch = useDispatch();
    const [showDetallesModal, setShowDetallesModal] = useState(false);
    const [mascaraDetallesSelect, setMascaraDetallesSelect] = useState<_Mascara>();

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
    } = useCatalog<_Mascara>({
        selector: (state: RootState) => state.administracion.catalogos.mascaraReducer,
        actions: {
            getSearch: actions.administracion.catalogos.mascaraActions.getSearchMascara,
            setCurrentPage: actions.administracion.catalogos.mascaraActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.mascaraActions.setPageSize,
        },
        getColumns: (params) =>
            GetMascaraColumns({
                ...params,
                onManageDetalles: (row) => {
                    setMascaraDetallesSelect(row);
                    setShowDetallesModal(true);
                },
            }),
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
                        onChange: (e) => setSearch(e.target.value),
                        placeholder: 'Realizar búsqueda...',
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
                ModalComponent={ModalMascara}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.mascaraActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.mascaraActions.updateOrderColumnsVisibility
                }
            />
            <ModalMascaraDetalles
                catalog={mascaraDetallesSelect}
                isOpen={showDetallesModal}
                onClose={() => {
                    setShowDetallesModal(false);
                    setMascaraDetallesSelect(undefined);
                }}
                onSaved={() =>
                    dispatch(
                        actions.administracion.catalogos.mascaraActions.getSearchMascara({
                            busqueda: search,
                            page: info.currentPage,
                            pageSize: info.pageSize,
                        }),
                    )
                }
            />
        </div>
    );
};
