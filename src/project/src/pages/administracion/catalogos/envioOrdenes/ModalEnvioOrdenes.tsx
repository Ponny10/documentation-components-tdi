import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FiltroOrdenMultiples } from 'pages/laboratorio/ordenesMultiples/FiltroOrdenMultiples';
import { OrdenesMultiplesColumns } from 'pages/laboratorio/ordenesMultiples/OrdenesMultiplesColumns';
import { pageSizeOptions } from 'src/utils/constants';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TablaOrdenesMultiples } from 'pages/laboratorio/ordenesMultiples/TablaOrdenesMultiples';
import { useEffect, useMemo, useState } from 'react';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type { RootState } from 'store/index';
import type {
    _EnvioOrdenes,
    _ModalEnvioOrdenes,
} from 'models/administracion/catalogos/envioOrdenes';
import type {
    _Analito,
    _OrdenesMultiples,
    _OrdenesMultiplesSliceActions,
} from 'models/laboratorio/ordenesMultiples';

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
    setFilters: actions.administracion.catalogos.envioOrdenesActions.setOrdenesFilters,
    setCurrentPage: actions.administracion.catalogos.envioOrdenesActions.setCurrentPageOrdenes,
    setPageSize: actions.administracion.catalogos.envioOrdenesActions.setPageSizeOrdenes,
    getSearchOrdenesMultiples:
        actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenes,
    toggleAll: actions.administracion.catalogos.envioOrdenesActions.toggleAll,
    toggleOrden: actions.administracion.catalogos.envioOrdenesActions.toggleOrden,
    removeOrdenesMultiplesToUpdate:
        actions.administracion.catalogos.envioOrdenesActions.removeOrdenesMultiplesToUpdate,
};

export const ModalEnvioOrdenes = ({
    catalog,
    isOpenModal,
    onClosedModal,
    onDelete,
    isSendModal = false,
    onSend,
}: _ModalEnvioOrdenes) => {
    const dispatch = useDispatch();

    const sliceSelector = (state: RootState) => state.administracion.catalogos.envioOrdenesReducer;
    const envioSelector = useSelector(sliceSelector);

    const { estudiosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
    );

    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    const { tipoOrdenCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoOrdenReducer,
    );

    useGetCatalogosDependiente({
        context: 'OrdenesMultiples',
        selector: (state) => state.laboratorio.ordenesMultiples,
        catalogosDependientes: {
            Estudio: estudiosCombo,
            UnidadMedica: unidadMedicaCombo,
            TipoOrden: tipoOrdenCombo,
        },
        actions: {
            getCatalogDependencies: actions.laboratorio.ordenesMultiples.getDependencies,
            getCatalogDependenciesValidation:
                actions.laboratorio.ordenesMultiples.getDependenciesValidation,
            getCatalogs: actions.laboratorio.ordenesMultiples.getCatalogs,
        },
    });
    const [unidadMedicaId, setUnidadMedicaId] = useState<number | null>(null);
    const [hasUnidadMedicaError, setHasUnidadMedicaError] = useState(false);
    const envioOrdenesId = catalog?.envioOrdenesId;
    const currentData = isSendModal ? envioSelector.response : envioSelector.responseDetalles;
    const paginationInfo = currentData.data.info;

    const orderColumns = envioSelector.orderColumnsOrdenes;

    const columns: _Column<
        _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean }
    >[] = useMemo(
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
        dispatch(actions.administracion.catalogos.envioOrdenesActions.setCurrentPageOrdenes(page));
        dispatch(
            actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenes({
                ...envioSelector.filters,
                page,
                pageSize: currentData.data.info.pageSize,
            }),
        );
    };

    const handleItemsPerPageChangeSend = (size: number) => {
        dispatch(actions.administracion.catalogos.envioOrdenesActions.setPageSizeOrdenes(size));
        dispatch(actions.administracion.catalogos.envioOrdenesActions.setCurrentPageOrdenes(1));
    };

    const handlePageChangeDetails = (page: number) => {
        dispatch(actions.administracion.catalogos.envioOrdenesActions.setCurrentPageDetalles(page));
        dispatch(
            actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenesDetalles({
                envioId: envioOrdenesId!,
                page,
                pageSize: currentData.data.info.pageSize,
                queryNameEnvioFk: 'EnvioOrdenFk',
            }),
        );
    };

    const handleItemsPerPageChangeDetails = (size: number) => {
        dispatch(actions.administracion.catalogos.envioOrdenesActions.setPageSizeDetalles(size));
        dispatch(actions.administracion.catalogos.envioOrdenesActions.setCurrentPageDetalles(1));
        dispatch(
            actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenesDetalles({
                envioId: envioOrdenesId!,
                page: 1,
                pageSize: size,
                queryNameEnvioFk: 'EnvioOrdenFk',
            }),
        );
    };

    useEffect(() => {
        if (isOpenModal && isSendModal) {
            const { currentPage, pageSize } = envioSelector.response.data.info;
            dispatch(
                actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenes({
                    ...envioSelector.filters,
                    page: currentPage,
                    pageSize,
                }),
            );
        }
    }, [isOpenModal, isSendModal, envioSelector.filters, dispatch]);

    useEffect(() => {
        if (!isOpenModal) return;

        if (isSendModal) {
            const { currentPage, pageSize } = envioSelector.response.data.info;
            dispatch(
                actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenes({
                    ...envioSelector.filters,
                    page: currentPage,
                    pageSize,
                }),
            );
            return;
        }

        if (!envioOrdenesId) return;

        dispatch(actions.administracion.catalogos.envioOrdenesActions.setCurrentPageDetalles(1));
        dispatch(actions.administracion.catalogos.envioOrdenesActions.setPageSizeDetalles(10));
        dispatch(
            actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenesDetalles({
                envioId: envioOrdenesId,
                page: 1,
                pageSize: 10,
                queryNameEnvioFk: 'EnvioOrdenFk',
            }),
        );
    }, [isOpenModal, isSendModal, envioOrdenesId, envioSelector.filters, dispatch]);

    const handleEnviar = () => {
        if (!unidadMedicaId) {
            setHasUnidadMedicaError(true);
            return;
        }
        setHasUnidadMedicaError(false);
        dispatch(
            actions.administracion.catalogos.envioOrdenesActions.createAndSendOrden({
                unidadMedicaId: unidadMedicaId!,
                ordensToSend: envioSelector.updatedOrdenesMultiples,
            }),
        );
        dispatch(
            actions.administracion.catalogos.envioOrdenesActions.setOrdenesMultiplesToUpdate([]),
        );
        dispatch(
            actions.administracion.catalogos.envioOrdenesActions.toggleAll({ checked: false }),
        );
        onSend?.();
    };

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => {
                onClosedModal();
                onDelete();
                onSend?.();
                dispatch(
                    actions.administracion.catalogos.envioOrdenesActions.setOrdenesMultiplesToUpdate(
                        [],
                    ),
                );
            }}
            sizeHeightModal={550}
            sizeWidthModal={1100}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={isSendModal ? 'Enviar órdenes' : 'Detalle de órdenes'}
            />
            <Divider className="mt-3 mb-3" />
            <div className="flex-1 flex flex-col">
                {isSendModal && (
                    <FiltroOrdenMultiples
                        showOnlyFilters
                        filters={envioSelector.filters}
                        onFilterChange={(newFilters) =>
                            dispatch(
                                actions.administracion.catalogos.envioOrdenesActions.setOrdenesFilters(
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
                        console.log('refresh');
                        if (isSendModal) {
                            dispatch(
                                actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenes(
                                    envioSelector.filters,
                                ),
                            );
                        } else if (envioOrdenesId) {
                            dispatch(
                                actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenesDetalles(
                                    {
                                        envioId: envioOrdenesId!,
                                        page: paginationInfo.currentPage,
                                        pageSize: paginationInfo.pageSize,
                                        queryNameEnvioFk: 'EnvioOrdenFk',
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
                    showChildren={false}
                    showFooterControls={false}
                    responseData={!isSendModal ? currentData : undefined}
                    sliceSelector={sliceSelector}
                    sliceActions={mappedActions}
                />
            </div>
            <div className="flex justify-between items-center">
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
                                    actions.administracion.catalogos.envioOrdenesActions.setCurrentPageOrdenes(
                                        1,
                                    ),
                                );
                                dispatch(
                                    actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenes(
                                        envioSelector.filters,
                                    ),
                                );
                            } else {
                                dispatch(
                                    actions.administracion.catalogos.envioOrdenesActions.setCurrentPageDetalles(
                                        1,
                                    ),
                                );
                                dispatch(
                                    actions.administracion.catalogos.envioOrdenesActions.getSearchOrdenesDetalles(
                                        {
                                            envioId: envioOrdenesId!,
                                            page: 1,
                                            pageSize: paginationInfo.pageSize,
                                            queryNameEnvioFk: 'EnvioOrdenFk',
                                        },
                                    ),
                                );
                            }
                        }}
                    />
                </div>
                {isSendModal && (
                    <>
                        <SelectConBusqueda
                            label="Unidad médica"
                            options={
                                unidadMedicaCombo
                                    ? unidadMedicaCombo.data.map(({ descripcion, id }) => ({
                                          label: descripcion,
                                          value: id,
                                      }))
                                    : []
                            }
                            value={unidadMedicaId ? unidadMedicaId : ''}
                            placeholder="Seleccionar unidad médica"
                            required
                            onChange={(value) => {
                                setUnidadMedicaId(value ? Number(value) : null);
                                setHasUnidadMedicaError(false);
                            }}
                            className={hasUnidadMedicaError ? 'border-red-500 border rounded' : ''}
                        />
                        <Button
                            className="self-end"
                            text="Enviar"
                            disabled={envioSelector.updatedOrdenesMultiples.length < 1}
                            onClick={handleEnviar}
                        />
                    </>
                )}
            </div>
        </Modal>
    );
};
