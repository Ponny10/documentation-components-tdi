import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormEstudio } from './FormEstudio';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type {
    _Estudio,
    _EstudioState,
    _ModalEstudio,
} from 'models/administracion/catalogos/estudio';
import { useEffect, useState } from 'react';
import { ModalAnalito } from '../analito/ModalAnalito';
import type { RootState } from 'store/index';

export const ModalEstudio = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalEstudio) => {
    const dispatch = useDispatch();
    const [addAnalitosModalOpen, setAddAnalitosModalOpen] = useState(false);
    const [showAnalitoModal, setShowAnalitoModal] = useState(false);
    const { orderColumns } = useSelector(
        (state: RootState) => state.administracion.catalogos.analitoReducer,
    );
    const { analitosOfSelectedEstudio } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
    );

    const handleDeleteMotivoSalida = (estudioId: number | undefined) => {
        if (estudioId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.estudioActions.deleteEstudio(estudioId));
        onClosedModal();
        onDelete();
    };

    const handleOpenNewAnalito = () => {
        dispatch(actions.administracion.catalogos.estudioActions.initNewAnalito());
        setAddAnalitosModalOpen(true);
    };

    useEffect(() => {
        if (!orderColumns || orderColumns.length === 0) {
            dispatch(actions.administracion.catalogos.analitoActions.getOrderColumns(38));
        }
    }, []);

    useEffect(() => {
        if (catalog?.estudioId) {
            dispatch(
                actions.administracion.catalogos.estudioActions.setSelectedEstudioId(
                    catalog.estudioId,
                ),
            );
            dispatch(
                actions.administracion.catalogos.estudioActions.getEstudioAnalitosById(
                    catalog.estudioId,
                ),
            );
        } else {
            dispatch(actions.administracion.catalogos.estudioActions.setSelectedEstudioId(null));
        }
    }, [catalog?.estudioId]);

    return (
        <>
            <Modal
                isOpen={isOpenModal}
                onClose={() => {
                    onClosedModal();
                    onDelete();
                    dispatch(actions.administracion.catalogos.estudioActions.selectAnalito(null));
                    dispatch(
                        actions.administracion.catalogos.estudioActions.clearEstudioAnalitos(),
                    );
                }}
                sizeWidthModal={isDelete ? 560 : 960}>
                <Text
                    className="text-center text-base-700 font-medium text-xl"
                    custom
                    text={`${isDelete ? 'Eliminar estudio' : catalog?.estudioId ? 'Editar estudio' : 'Agregar estudio'}`}
                />
                <Divider className="mt-3 mb-3" />
                {isDelete ? (
                    <>
                        <Text className="text-base-700 text-sm" custom>
                            Eliminar estudio{' '}
                            <span className="font-semibold text-base-700">
                                {catalog?.descripcion}
                            </span>
                        </Text>
                        <div className="flex justify-center flex-row flex-wrap mt-3">
                            <Button
                                text="Cancelar"
                                onClick={() => {
                                    onClosedModal();
                                    onDelete();
                                }}
                                className="mr-3 text-base-700 hover:bg-base-500 hover:text-base-300"
                            />
                            <Button
                                text="Eliminar"
                                onClick={() => handleDeleteMotivoSalida(catalog?.estudioId)}
                                className="text-base-700 hover:bg-base-500 hover:text-base-300"
                            />
                        </div>
                    </>
                ) : (
                    <FormEstudio
                        onClose={onClosedModal}
                        catalog={catalog}
                        openAddModal={handleOpenNewAnalito}
                        openShowModal={() => setShowAnalitoModal(true)}
                    />
                )}
            </Modal>
            {addAnalitosModalOpen && (
                <ModalAnalito
                    isDelete={false}
                    isOpenModal={addAnalitosModalOpen}
                    onClosedModal={() => {
                        setAddAnalitosModalOpen(false);
                        dispatch(
                            actions.administracion.catalogos.estudioActions.selectAnalito(null),
                        );
                    }}
                    onDelete={() => {}}
                    showReglasInterpretacionesTable
                />
            )}
            {showAnalitoModal && (
                <Modal
                    isOpen={showAnalitoModal}
                    onClose={() => setShowAnalitoModal(false)}
                    sizeWidthModal={960}
                    sizeHeightModal={500}>
                    <Text
                        className="text-center text-base-700 font-medium text-xl"
                        custom
                        text={'Lista Analitos'}
                    />
                    <Divider className="mt-3 mb-3" />
                    <ul>
                        {analitosOfSelectedEstudio.map((analito) => (
                            <li
                                key={analito.analitosId}
                                className="flex items-center justify-between p-4 hover:bg-base-50">
                                {analito.clave} {analito.descripcion}
                                <div className="flex gap-x-4">
                                    <Button
                                        svgName="pencil"
                                        svgSize={24}
                                        onClick={() => {
                                            dispatch(
                                                actions.administracion.catalogos.estudioActions.selectAnalito(
                                                    analito.analitosId.toString(),
                                                ),
                                            );
                                            setShowAnalitoModal(false);
                                            setAddAnalitosModalOpen(true);
                                        }}
                                    />
                                    <Button
                                        svgFill="#FF0000"
                                        svgName="trash"
                                        svgSize={24}
                                        onClick={() => {
                                            dispatch(
                                                actions.administracion.catalogos.estudioActions.removeEstudioAnalito(
                                                    analito.analitosId.toString(),
                                                ),
                                            );
                                        }}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </Modal>
            )}
        </>
    );
};
