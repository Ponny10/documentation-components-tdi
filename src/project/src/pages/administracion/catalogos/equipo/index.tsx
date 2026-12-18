import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { GetEquipoColumns } from './EquipoColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalEquipo } from './ModalEquipo';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import { useTabParams } from 'utils/hooks/useTabParams';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import type {
    _EquipoLIS,
    _MantenimientosEquipoLISParams,
} from 'models/administracion/catalogos/equipoLIS';

const equipoPath = 'administracion/catalogos/equipolis';

export const Equipo = () => {
    const dispatch = useDispatch();
    const params = useTabParams<_MantenimientosEquipoLISParams>(equipoPath);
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
    } = useCatalog<_EquipoLIS>({
        actions: {
            getSearch: actions.administracion.catalogos.equipoActions.getSearchEquipos,
            setCurrentPage: actions.administracion.catalogos.equipoActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.equipoActions.setPageSize,
        },
        getColumns: GetEquipoColumns,
        selector: (state) => state.administracion.catalogos.equipoReducer,
    });

    useShortcut({
        callback: () => {
            if (!params?.equipo) setShowModal(true);
        },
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
                ModalComponent={ModalEquipo}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.equipoActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.equipoActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
            {params?.equipo && (
                <ModalEquipo
                    key={params.solicitudId}
                    catalog={params.equipo}
                    isOpenModal
                    isDelete={false}
                    abrirEnMantenimientos
                    onClosedModal={() =>
                        dispatch(actions.dashboard.tabs.clearTabParams(equipoPath))
                    }
                    onDelete={() => undefined}
                />
            )}
        </div>
    );
};
