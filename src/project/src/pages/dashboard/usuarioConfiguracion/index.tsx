
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { actions } from 'store/slices';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import type { _PerfilUsuario } from 'models/general/perfilUsuario';
import { GetUsuarioConfiguracionColumns } from './UsuarioConfiguracionColumns';
import { ModalUsuarioConfiguracion } from './ModalUsuarioConfiguracion';
import { useShortcut } from 'src/utils/hooks/useShorcut';

export default () => {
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
    } = useCatalog<_PerfilUsuario>({
        selector: (state) => state.dashboard.usuarioConfiguracion,
        actions: {
            getSearch: actions.dashboard.usuarioConfiguracion.getSearchUsuarioConfiguracion,
            setCurrentPage: actions.dashboard.usuarioConfiguracion.setCurrentPage,
            setPageSize: actions.dashboard.usuarioConfiguracion.setPageSize,
        },
        getColumns: GetUsuarioConfiguracionColumns,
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
                        type: 'input',
                        value: search,
                        width: 360,
                    },
                ]}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalUsuarioConfiguracion}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.dashboard.usuarioConfiguracion.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.dashboard.usuarioConfiguracion.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
