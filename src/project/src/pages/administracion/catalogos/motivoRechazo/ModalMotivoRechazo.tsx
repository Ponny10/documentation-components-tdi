import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormMotivoRechazo } from './FormMotivoRechazo';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalMotivoRechazo } from 'models/administracion/catalogos/motivoRechazo';

export const ModalMotivoRechazo = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalMotivoRechazo) => {
    const dispatch = useDispatch();

    const handleDeleteMotivoSalida = (motivoRechazoId: number | undefined) => {
        if (motivoRechazoId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.motivoRechazoActions.deleteMotivoRechazo(
                motivoRechazoId,
            ),
        );
        onClosedModal();
        onDelete();
    };

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => {
                onClosedModal();
                onDelete();
            }}
            sizeWidthModal={isDelete ? 560 : 960}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar motivo rechazo' : catalog?.motivoRechazoId ? 'Editar motivo rechazo' : 'Agregar motivo rechazo'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar motivo rechazo{' '}
                        <span className="font-semibold text-base-700">{catalog?.descripcion}</span>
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
                            onClick={() => handleDeleteMotivoSalida(catalog?.motivoRechazoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormMotivoRechazo onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
