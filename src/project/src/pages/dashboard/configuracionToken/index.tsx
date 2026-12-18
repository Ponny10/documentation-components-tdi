
import { actions } from 'store/slices';
import { GetConfiguracionTokenColumns } from './ConfiguracionTokenColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import ModalConfiguracionToken from './ModalConfiguracionToken';
import type { _ConfiguracionToken } from 'models/general/configuracionToken';

export const ConfiguracionToken = () => {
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
    } = useCatalog<_ConfiguracionToken>({
        selector: (state) => state.configuracionToken,
        actions: {
            getSearch: actions.configuracionToken.getConfiguracionToken,
            setCurrentPage: actions.configuracionToken.setCurrentPage,
            setPageSize: actions.configuracionToken.setPageSize,
        },
        getColumns: GetConfiguracionTokenColumns,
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
                ModalComponent={ModalConfiguracionToken}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={actions.configuracionToken.setUpdatetOrderColumns}
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.configuracionToken.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
