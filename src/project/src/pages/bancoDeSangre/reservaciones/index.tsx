import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { GetReservacionesColumns } from './ReservacionesColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalReservaciones } from './ModalReservaciones';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import ModalDetallesReservacion from './ModalDetallesReservacion';
import type { _Reservacion } from 'models/bancoDeSangre/reservaciones';

const ReservacionesPage = () => {
    const dispatch = useDispatch();

    const {
        catalogSelect,
        columns,
        deleteFlag,
        viewFlag,
        handleItemsPerPageChange,
        handleRefresh,
        handlePageChange,
        info,
        orderColumns,
        results,
        search,
        setCatalogSelect,
        setDeleteFlag,
        setViewFlag,
        setSearch,
        setShowModal,
        showModal,
    } = useCatalog<_Reservacion>({
        selector: (state) => state.bancoDeSangre.reservaciones,
        actions: {
            getSearch: actions.bancoDeSangre.reservaciones.getSearchReservaciones,
            setCurrentPage: actions.bancoDeSangre.reservaciones.setCurrentPage,
            setPageSize: actions.bancoDeSangre.reservaciones.setPageSize,
        },
        getColumns: GetReservacionesColumns,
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
                        placeholder: 'Realizar busqueda...',
                        value: search,
                        width: 360,
                        type: 'input',
                    },
                ]}
                onAddClick={() => {
                    dispatch(
                        actions.dashboard.tabs.addTab({
                            label: 'Crear reservación',
                            path: 'bancodesangre/reservaciones/crear',
                        }),
                    );
                }}
            />
            <LayaoutCatalogo
                columns={columns}
                info={info}
                results={results}
                deleteFlag={deleteFlag}
                catalogSelect={catalogSelect}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
                orderColumns={orderColumns}
                ModalComponent={ModalReservaciones}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={actions.bancoDeSangre.reservaciones.setUpdatetOrderColumns}
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.bancoDeSangre.reservaciones.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
            <ModalDetallesReservacion
                isOpen={viewFlag}
                onClose={() => setViewFlag(false)}
                reservacionId={catalogSelect?.reservacionId}
            />
        </div>
    );
};

export default ReservacionesPage;
