import { useDispatch, useSelector } from 'react-redux';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { useEffect, useMemo } from 'react';
import { OrdenesMultiplesColumns } from 'pages/laboratorio/ordenesMultiples/OrdenesMultiplesColumns';
import { FiltroOrdenMultiples } from 'pages/laboratorio/ordenesMultiples/FiltroOrdenMultiples';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import { TablaOrdenesMultiples } from 'pages/laboratorio/ordenesMultiples/TablaOrdenesMultiples';
import { actions } from 'store/slices';
import { Pagination } from 'components/Pagination';
import { pageSizeOptions } from 'src/utils/constants';

import type { _ModalEnvioResultados } from 'models/administracion/catalogos/envioResultados';
import type { RootState } from 'store/index';
import type { _Analito, _OrdenesMultiples } from 'models/laboratorio/ordenesMultiples';
import type { _Column } from 'models/components/table';
import type { _OrdenesMultiplesSliceActions } from 'models/laboratorio/ordenesMultiples';

const ALLOW_COLUMNS_DETAILS = ['Descripcion', 'UnidadMedida', 'Value'];
const ALLOW_COLUMNS_SEND = [
    'Descripcion',
    'UnidadMedida',
    'Value',
    'UsuarioValida',
    'TipoMetodoInterpretaciones',
    'UsuarioDesvalida',
    'FechaTomaMuestra',
    'FechaDesvalida',
    'FechaValido',
];

const mappedActions: _OrdenesMultiplesSliceActions = {
    setFilters: actions.administracion.catalogos.envioResultadosActions.setOrdenesFilters,
    setCurrentPage: actions.administracion.catalogos.envioResultadosActions.setCurrentPageOrdenes,
    setPageSize: actions.administracion.catalogos.envioResultadosActions.setPageSizeOrdenes,
    getSearchOrdenesMultiples:
        actions.administracion.catalogos.envioResultadosActions.getSearchOrdenes,
    toggleAll: actions.administracion.catalogos.envioResultadosActions.toggleAll,
    toggleOrden: actions.administracion.catalogos.envioResultadosActions.toggleOrden,
    toggleEstudio: actions.administracion.catalogos.envioResultadosActions.toggleEstudio,
    removeOrdenesMultiplesToUpdate:
        actions.administracion.catalogos.envioResultadosActions.removeOrdenesMultiplesToUpdate,
};

export const ModalEnvioResultados = ({
    catalog,
    isOpenModal,
    onClosedModal,
    onDelete,
    isSendModal = false,
    onSend,
}: _ModalEnvioResultados) => {
    const dispatch = useDispatch();
    const sliceSelector = (state: RootState) =>
        state.administracion.catalogos.envioResultadosReducer;
    const envioSelector = useSelector(sliceSelector);

    const envioResultadoId = catalog?.envioResultadosId;
    const currentData = isSendModal ? envioSelector.response : envioSelector.responseDetalles;
    const orderColumns = envioSelector.orderColumnsOrdenes;

    const columns = useMemo(
        () =>
            OrdenesMultiplesColumns({
                orderColumns: isSendModal
                    ? orderColumns.filter((col) => ALLOW_COLUMNS_SEND.includes(col.nombre))
                    : orderColumns.filter((col) => ALLOW_COLUMNS_DETAILS.includes(col.nombre)),
                dispatch,
                showModal: () => {},
                valueEditable: false,
                actions: mappedActions,
            }),
        [orderColumns, dispatch, isSendModal],
    );

    const handlePageChangeSend = (page: number) => {
        dispatch(
            actions.administracion.catalogos.envioResultadosActions.setCurrentPageOrdenes(page),
        );
    };

    const handleItemsPerPageChangeSend = (size: number) => {
        dispatch(actions.administracion.catalogos.envioResultadosActions.setPageSizeOrdenes(size));
        dispatch(actions.administracion.catalogos.envioResultadosActions.setCurrentPageOrdenes(1));
    };

    const handlePageChangeDetails = (page: number) => {
        dispatch(
            actions.administracion.catalogos.envioResultadosActions.setCurrentPageDetalles(page),
        );
        dispatch(
            actions.administracion.catalogos.envioResultadosActions.getSearchResultadoDetalles({
                envioId: envioResultadoId!,
                queryNameEnvioFk: 'EnvioResultadosFk',
                page,
                pageSize: currentData.data.info.pageSize,
            }),
        );
    };

    const handleItemsPerPageChangeDetails = (size: number) => {
        dispatch(actions.administracion.catalogos.envioResultadosActions.setPageSizeDetalles(size));
        dispatch(actions.administracion.catalogos.envioResultadosActions.setCurrentPageDetalles(1));
        dispatch(
            actions.administracion.catalogos.envioResultadosActions.getSearchResultadoDetalles({
                envioId: envioResultadoId!,
                queryNameEnvioFk: 'EnvioResultadosFk',
                page: 1,
                pageSize: size,
            }),
        );
    };

    useEffect(() => {
        if (isOpenModal && isSendModal) {
            const { currentPage, pageSize } = envioSelector.response.data.info;
            dispatch(
                actions.administracion.catalogos.envioResultadosActions.getSearchOrdenes({
                    ...envioSelector.filters,
                    page: currentPage,
                    pageSize,
                }),
            );
        }
    }, [
        isOpenModal,
        isSendModal,
        envioSelector.filters,
        envioSelector.response.data.info.currentPage,
        envioSelector.response.data.info.pageSize,
        dispatch,
    ]);

    useEffect(() => {
        if (isOpenModal && !isSendModal && envioResultadoId) {
            dispatch(
                actions.administracion.catalogos.envioResultadosActions.setCurrentPageDetalles(1),
            );
            dispatch(
                actions.administracion.catalogos.envioResultadosActions.setPageSizeDetalles(10),
            );

            dispatch(
                actions.administracion.catalogos.envioResultadosActions.getSearchResultadoDetalles({
                    envioId: envioResultadoId!,
                    queryNameEnvioFk: 'EnvioResultadosFk',
                    page: 1,
                    pageSize: 10,
                }),
            );
        }
    }, [isOpenModal, isSendModal, envioResultadoId, dispatch]);

    const handleEnviar = () => {
        dispatch(
            actions.administracion.catalogos.envioResultadosActions.updateOrdenesResultados({
                ordensToSend: envioSelector.updatedOrdenesMultiples,
            }),
        );
        dispatch(
            actions.administracion.catalogos.envioResultadosActions.setOrdenesMultiplesToUpdate([]),
        );

        onSend?.();
    };

    const paginationInfo = currentData.data.info;

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => {
                onClosedModal();
                onDelete();
                onSend?.();
                dispatch(
                    actions.administracion.catalogos.envioResultadosActions.setOrdenesMultiplesToUpdate(
                        [],
                    ),
                );
            }}
            sizeHeightModal={550}
            sizeWidthModal={1100}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={isSendModal ? 'Enviar resultados' : 'Detalles de la orden'}
            />
            <Divider className="mt-3 mb-3" />
            <div className="flex-1 min-h-0 flex flex-col space-y-5">
                {isSendModal && (
                    <FiltroOrdenMultiples
                        showOnlyFilters
                        filters={envioSelector.filters}
                        onFilterChange={(newFilters) =>
                            dispatch(
                                actions.administracion.catalogos.envioResultadosActions.setOrdenesFilters(
                                    newFilters,
                                ),
                            )
                        }
                        isEnvio
                    />
                )}
                <TablaOrdenesMultiples
                    columns={columns}
                    orderColumns={orderColumns}
                    info={paginationInfo}
                    onRefresh={() => {
                        if (isSendModal) {
                            dispatch(
                                actions.administracion.catalogos.envioResultadosActions.getSearchOrdenes(
                                    envioSelector.filters,
                                ),
                            );
                        } else if (envioResultadoId) {
                            dispatch(
                                actions.administracion.catalogos.envioResultadosActions.getSearchResultadoDetalles(
                                    {
                                        envioId: envioResultadoId!,
                                        queryNameEnvioFk: 'EnvioResultadosFk',
                                        page: paginationInfo.currentPage,
                                        pageSize: paginationInfo.pageSize,
                                    },
                                ),
                            );
                        }
                    }}
                    onPageChange={isSendModal ? handlePageChangeSend : handlePageChangeDetails}
                    onItemsPerPageChange={
                        isSendModal ? handleItemsPerPageChangeSend : handleItemsPerPageChangeDetails
                    }
                    showCommentModal={false}
                    onCloseCommentModal={() => {}}
                    readOnly={!isSendModal}
                    showFooterControls={false}
                    responseData={!isSendModal ? currentData : undefined}
                    sliceSelector={sliceSelector}
                    sliceActions={mappedActions}
                />
            </div>
            <div className="p-2 w-full flex justify-between">
                <div className="flex flex-wrap items-center gap-2">
                    <Pagination
                        currentPage={paginationInfo.currentPage}
                        totalPages={paginationInfo.pages}
                        itemsPerPage={paginationInfo.pageSize}
                        totalItems={paginationInfo.count}
                        onPageChange={isSendModal ? handlePageChangeSend : handlePageChangeDetails}
                        onItemsPerPageChange={
                            isSendModal ? handleItemsPerPageChangeSend : handleItemsPerPageChangeDetails
                        }
                        itemsPerPageOptions={pageSizeOptions}
                    />
                    <Svg
                        className="text-base-700"
                        name="refresh"
                        tooltip="Refrescar"
                        onClick={() => {
                            if (isSendModal) {
                                dispatch(
                                    actions.administracion.catalogos.envioResultadosActions.setCurrentPageOrdenes(
                                        1,
                                    ),
                                );
                                dispatch(
                                    actions.administracion.catalogos.envioResultadosActions.getSearchOrdenes(
                                        envioSelector.filters,
                                    ),
                                );
                            } else {
                                dispatch(
                                    actions.administracion.catalogos.envioResultadosActions.setCurrentPageDetalles(
                                        1,
                                    ),
                                );
                                dispatch(
                                    actions.administracion.catalogos.envioResultadosActions.getSearchResultadoDetalles(
                                        {
                                            envioId: envioResultadoId!,
                                            queryNameEnvioFk: 'EnvioResultadosFk',
                                            page: 1,
                                            pageSize: paginationInfo.pageSize,
                                        },
                                    ),
                                );
                            }
                        }}
                    />
                </div>
                {isSendModal && (
                    <Button text="Enviar" className="self-center" onClick={handleEnviar} />
                )}
            </div>
        </Modal>
    );
};
