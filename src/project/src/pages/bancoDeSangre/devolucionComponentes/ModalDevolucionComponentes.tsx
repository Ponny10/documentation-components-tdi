import { useEffect, useMemo, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { defaultOrderColumnsDevolucionComponentes } from './defaultOrderColumns';
import { Divider } from 'components/Divider';
import { GetCrearDevolucionComponentesColumns } from './GetCrearDevolucionComponentesColumns';
import { Input } from 'components/Input';
import { ModalAgregarBolsas } from './ModalAgregarBolsas';
import { SkeletonTable } from 'components/Skeleton';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import { TextArea } from 'components/TextArea';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _ModalDevolucionComponente } from 'models/bancoDeSangre/devolucionComponentes';
import type { RootState } from 'store/index';

export const ModalDevolucionComponentes = ({
    catalog,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalDevolucionComponente) => {
    const dispatch = useDispatch();
    const isCreationMode = !catalog;

    const [showModalAgregarBolsas, setShowModalAgregarBolsas] = useState(
        isOpenModal && isCreationMode,
    );
    const [previousMode, setPreviousMode] = useState({ isOpenModal, isCreationMode });
    if (
        previousMode.isOpenModal !== isOpenModal ||
        previousMode.isCreationMode !== isCreationMode
    ) {
        setPreviousMode({ isOpenModal, isCreationMode });
        setShowModalAgregarBolsas(isOpenModal && isCreationMode);
    }
    const [observaciones, setObservaciones] = useState('');

    const { fragmentosSeleccionados, devolucionSeleccionada, loading } = useSelector(
        (state: RootState) => state.bancoDeSangre.devolucionComponentes,
    );

    useEffect(() => {
        if (isOpenModal && !isCreationMode && catalog?.devolucionComponentesId) {
            dispatch(
                actions.bancoDeSangre.devolucionComponentes.getDevolucionById(
                    catalog.devolucionComponentesId,
                ),
            );
        }
    }, [isOpenModal, isCreationMode, catalog?.devolucionComponentesId, dispatch]);

    const handleAddRow = () => {
        setShowModalAgregarBolsas(true);
    };

    const closeModal = () => {
        dispatch(actions.bancoDeSangre.devolucionComponentes.limpiarFragmentosSeleccionados());
        dispatch(actions.bancoDeSangre.devolucionComponentes.limpiarDevolucionSeleccionada());
        setObservaciones('');
        onClosedModal();
        onDelete();
    };

    const handleClose = () => {
        if (loading.create) return;
        closeModal();
    };

    const handleGuardar = () => {
        dispatch(
            actions.bancoDeSangre.devolucionComponentes.createFragmentacionesDevolucionComponentes({
                observaciones,
                fragmentaciones: fragmentosSeleccionados.map((f) => ({
                    fragmentacionId: f.fragmentacionId,
                    devolucionesMotivosFk: f.devolucionMotivosFk,
                })),
                onSuccess: closeModal,
            }),
        );
    };

    const columns = useMemo(
        () =>
            GetCrearDevolucionComponentesColumns({
                orderColumns: defaultOrderColumnsDevolucionComponentes,
                isReadOnly: !isCreationMode,
                onDelete: (row) =>
                    dispatch(
                        actions.bancoDeSangre.devolucionComponentes.quitarFragmentoSeleccionado(
                            row.fragmentacionId,
                        ),
                    ),
            }),
        [dispatch, isCreationMode],
    );

    return (
        <>
            <Modal
                isOpen={isOpenModal}
                onClose={handleClose}
                sizeWidthModal={960}
                sizeHeightModal={700}>
                <Text className="shrink-0 text-center text-base-700 font-medium text-xl">
                    {isCreationMode ? 'Nueva Devolución de Componentes' : 'Detalle de Devolución'}
                </Text>
                <Divider className="shrink-0 mt-3 mb-3" />
                <div className="flex-1 min-h-0 flex flex-col gap-3">
                    {!isCreationMode && (
                        <div className="grid grid-cols-2 gap-2">
                            <Input
                                label="Devolución"
                                value={devolucionSeleccionada?.devolucionComponenteId ?? ''}
                                disabled
                            />
                            <Input
                                label="Fecha"
                                type="text"
                                value={devolucionSeleccionada?.fechaCreacion ?? ''}
                                disabled
                            />
                            <div className="col-span-2">
                                <Input
                                    label="Responsable"
                                    value={devolucionSeleccionada?.responsable ?? ''}
                                    disabled
                                />
                            </div>
                        </div>
                    )}
                    <TextArea
                        id="observaciones"
                        label="Observaciones"
                        placeholder="No necesito el componente"
                        rows={6}
                        className="shrink-0 resize-none"
                        value={
                            isCreationMode
                                ? observaciones
                                : (devolucionSeleccionada?.observaciones ?? '')
                        }
                        onChange={(e) => setObservaciones(e.target.value)}
                        disabled={!isCreationMode}
                    />
                    <div className="flex-1 min-h-0 flex flex-col">
                        {!isCreationMode && loading.detail ? (
                            <SkeletonTable columns={5} />
                        ) : (
                            <Table
                                columns={columns}
                                data={
                                    isCreationMode
                                        ? fragmentosSeleccionados
                                        : (devolucionSeleccionada?.fragmentaciones ?? [])
                                }
                                onAddRow={isCreationMode ? handleAddRow : undefined}
                            />
                        )}
                    </div>
                    {isCreationMode && (
                        <div className="flex justify-end">
                            <Button
                                className="shrink-0"
                                text="Guardar"
                                size="md"
                                onClick={handleGuardar}
                                loading={loading.create}
                                disabled={fragmentosSeleccionados.length === 0 || loading.create}
                                typeButton="primary"
                            />
                        </div>
                    )}
                </div>
            </Modal>

            {isCreationMode && (
                <ModalAgregarBolsas
                    isOpenModal={isOpenModal && showModalAgregarBolsas}
                    onClosedModal={() => setShowModalAgregarBolsas(false)}
                />
            )}
        </>
    );
};
