import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { _FallaEquipoLISSeleccionada } from 'models/administracion/catalogos/fallaEquipoLIS';
import BuscadorConFiltros from 'src/shared/catalogos/BuscadorConFiltros';
import { LayaoutCatalogo } from 'src/shared/catalogos/LayoutCatalogo';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { useCatalog } from 'utils/hooks/catalogos/useCatalogo';
import { getFallaEquipoLISColumns } from './FallaEquipoLISColumns';
import { ModalFallaEquipoLIS } from './ModalFallaEquipoLIS';
import { SimbologiaFallaEquipoLIS } from './SimbologiaFallaEquipoLIS';

export default function FallaEquipoLIS() {
    const dispatch = useDispatch();
    const catalogo = actions.administracion.catalogos.fallaEquipoLISActions;
    const fallaIdEnviandoCorreo = useSelector(
        (state: RootState) =>
            state.administracion.catalogos.fallaEquipoLISReducer.fallaIdEnviandoCorreo,
    );
    const {
        catalogSelect,
        deleteFlag,
        handleItemsPerPageChange,
        handlePageChange,
        handleRefresh,
        info,
        orderColumns,
        results,
        search,
        setCatalogSelect,
        setDeleteFlag,
        setSearch,
        setShowModal,
        showModal,
    } = useCatalog<_FallaEquipoLISSeleccionada>({
        selector: (state) => state.administracion.catalogos.fallaEquipoLISReducer,
        actions: catalogo,
    });

    const columns = useMemo(
        () =>
            getFallaEquipoLISColumns({
                orderColumns,
                fallaIdEnviandoCorreo,
                onEditar: (falla) => {
                    setCatalogSelect(falla);
                    setShowModal(true);
                },
                onConfirmar: (falla, transicion) => {
                    setCatalogSelect({ ...falla, transicion });
                    setShowModal(true);
                },
                onEnviarCorreo: (falla) => {
                    dispatch(catalogo.enviarCorreo(falla.fallaEquipoLISId));
                },
            }),
        [catalogo, dispatch, fallaIdEnviandoCorreo, orderColumns, setCatalogSelect, setShowModal],
    );

    return (
        <div className="flex flex-col h-full relative bg-white">
            <BuscadorConFiltros
                filtros={[
                    {
                        label: 'Buscar',
                        name: 'search',
                        onChange: (event) => {
                            setSearch(event.target.value);
                            handlePageChange(1);
                        },
                        placeholder: 'Buscar fallas de equipo LIS',
                        type: 'input',
                        value: search,
                        width: 360,
                    },
                ]}
                onAddClick={() => {
                    setCatalogSelect(undefined);
                    setShowModal(true);
                }}
            />
            <SimbologiaFallaEquipoLIS />
            <LayaoutCatalogo
                catalogSelect={catalogSelect}
                columns={columns}
                deleteFlag={deleteFlag}
                getRowKey={(falla) => falla.fallaEquipoLISId}
                info={info}
                ModalComponent={ModalFallaEquipoLIS}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                onRefresh={handleRefresh}
                orderColumns={orderColumns}
                results={results}
                seUpdatetOrderColumns={catalogo.updateOrderColumns}
                setCatalogSelect={setCatalogSelect}
                setDeleteFlag={setDeleteFlag}
                setShowModal={setShowModal}
                showModal={showModal}
                updateOrderColumnsVisibility={catalogo.updateOrderColumnsVisibility}
            />
        </div>
    );
}
