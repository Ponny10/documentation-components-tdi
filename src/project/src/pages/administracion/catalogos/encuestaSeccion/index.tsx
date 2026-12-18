import { useEffect } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { GetEncuestaSeccionColumns } from './EncuestaSeccionColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalEncuestaSeccion } from './ModalEncuestaSeccion';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type { _EncuestaSeccion } from 'models/administracion/catalogos/encuestaSeccion';

export default function EncuestaSeccionPage() {
    const dispatch = useDispatch();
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
    } = useCatalog<_EncuestaSeccion>({
        selector: (state) => state.administracion.catalogos.encuestaSeccionReducer,
        actions: {
            getSearch:
                actions.administracion.catalogos.encuestaSeccionActions.getSearchEncuestaSeccion,
            setCurrentPage: actions.administracion.catalogos.encuestaSeccionActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.encuestaSeccionActions.setPageSize,
        },
        getColumns: GetEncuestaSeccionColumns,
    });

    useEffect(() => {
        dispatch(actions.administracion.catalogos.sexoActions.getSexoList());
    }, [dispatch]);

    useShortcut({ callback: () => setShowModal(true), keys: ['alt', 'n'] });

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Buscar',
                        name: 'search',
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
                ModalComponent={ModalEncuestaSeccion}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.encuestaSeccionActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.encuestaSeccionActions
                        .updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
}
