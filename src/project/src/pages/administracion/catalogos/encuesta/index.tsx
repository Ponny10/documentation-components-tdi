import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { GetEncuestaColumns } from './EncuestaColumns';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import { ModalEncuesta } from './ModalEncuesta';
import { useCatalog } from 'src/utils/hooks/catalogos/useCatalogo';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import ModalEncuestaInnerCRUD from './ModalEncuestaInnerCRUD';
import type { _Encuesta } from 'models/administracion/catalogos/encuesta';
import type { RootState } from 'store/index';

export const Encuesta = () => {
    const { encuestaSeccionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.encuestaSeccionReducer,
    );
    const { tipoDatoRespuestaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDatoRespuestaReducer,
    );

    const { motivosRechazoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.motivoRechazoReducer,
    );

    useGetCatalogosDependiente({
        context: 'EncuestasCatalogos',
        selector: (state: RootState) => state.administracion.catalogos.encuestaReducer,
        catalogosDependientes: {
            EncuestaSeccion: encuestaSeccionCombo,
            TipoDatoRespuesta: tipoDatoRespuestaCombo,
            MotivoRechazo: motivosRechazoCombo,
        },
        actions: {
            getCatalogDependencies:
                actions.administracion.catalogos.encuestaActions.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.administracion.catalogos.encuestaActions.getCatalogDependenciesValidation,
            getCatalogs: actions.administracion.catalogos.encuestaActions.getCatalogs,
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
    } = useCatalog<_Encuesta>({
        selector: (state) => state.administracion.catalogos.encuestaReducer,
        actions: {
            getSearch: actions.administracion.catalogos.encuestaActions.getSearchEncuesta,
            setCurrentPage: actions.administracion.catalogos.encuestaActions.setCurrentPage,
            setPageSize: actions.administracion.catalogos.encuestaActions.setPageSize,
        },
        getColumns: GetEncuestaColumns,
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
                onAddClick={() => setShowModal(true)}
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
                ModalComponent={ModalEncuesta}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                seUpdatetOrderColumns={
                    actions.administracion.catalogos.encuestaActions.setUpdatetOrderColumns
                }
                showModal={showModal}
                updateOrderColumnsVisibility={
                    actions.administracion.catalogos.encuestaActions.updateOrderColumnsVisibility
                }
                onRefresh={handleRefresh}
            />
            <ModalEncuestaInnerCRUD />
        </div>
    );
};
