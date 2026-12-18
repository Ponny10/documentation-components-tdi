import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { ModalMedida } from './ModalMedida';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import type { _Medida } from 'models/administracion/catalogos/medida';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { GetMedidaColumns } from './MedidaColumns';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

export default () => {
    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );
    const { tipoDatoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDatoReducer,
    );
    const { unidadMedidas } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedidaReducer,
    );

    useGetCatalogosDependiente({
        context: 'Medidas',
        selector: (state: RootState) => state.administracion.catalogos.medidaReducer,
        catalogosDependientes: {
            Sexo: sexoCombo,
            TipoDato: tipoDatoCombo,
            UnidadMedida: unidadMedidas,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.medidaActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.medidaActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.medidaActions.getCatalogs,
        },
    });

    useShortcut({
        callback: () => setShowModal(true),
        keys: ['alt', 'n'],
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
    } = useCatalog<_Medida>({
        actions: {
            getSearch: actions.administracion.catalogos.medidaActions.getSearchMedida,
            setCurrentPage: actions.administracion.catalogos.medidaActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.medidaActions.setPageSize,
        },
        getColumns: GetMedidaColumns,
        selector: (state: RootState) => state.administracion.catalogos.medidaReducer,
    });

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Buscar',
                        name: 'search',
                        onChange: (e) => setSearch(e.target.value),
                        placeholder: 'Realizar ,busqueda...',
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
                ModalComponent={ModalMedida}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                orderColumns={orderColumns}
                results={results}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.medidaActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.medidaActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
        </div>
    );
};
