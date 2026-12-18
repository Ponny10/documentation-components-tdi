
import { actions } from 'store/slices';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { GetPerfilColumns } from './PerfilColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalPerfil } from './ModalPerfil';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _Perfil } from 'models/seguridad/perfiles';

export default function PerfilesPage() {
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
    } = useCatalog<_Perfil>({
        selector: (state) => state.seguridad.perfiles,
        actions: {
            getSearch: actions.seguridad.perfiles.getSearchPerfil,
            setCurrentPage: actions.seguridad.perfiles.setCurrentPage,
            setPageSize: actions.seguridad.perfiles.setPageSize,
        },
        getColumns: GetPerfilColumns,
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
                ]}
                onAddClick={() => setShowModal(true)}
            />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                info={info}
                ModalComponent={ModalPerfil}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={actions.seguridad.perfiles.setUpdatetOrderColumns}
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.seguridad.perfiles.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
}
