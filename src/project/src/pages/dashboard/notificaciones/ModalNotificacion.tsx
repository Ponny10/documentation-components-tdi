import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { FormNotificacion } from './FormNotificacion';
import type { _ModalNotificacion } from 'models/dashboard/notificaciones';

export const ModalNotificacion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalNotificacion) => {
    const dispatch = useDispatch();

    const close = () => {
        onClosedModal();
        onDelete();
    };

    const handleDelete = () => {
        if (catalog) {
            dispatch(
                actions.dashboard.notificaciones.deleteNotificacion(
                    catalog.notificacionPlantillaId,
                ),
            );
        }
        close();
    };

    return (
        <Modal isOpen={isOpenModal} onClose={close} sizeWidthModal={isDelete ? 560 : 960}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={
                    isDelete
                        ? 'Eliminar notificación'
                        : catalog
                          ? 'Editar notificación'
                          : 'Agregar notificación'
                }
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar notificación{' '}
                        <span className="font-semibold text-base-700">{catalog?.titulo}</span>
                    </Text>
                    <div className="flex justify-center mt-3">
                        <Button className="mr-3" onClick={close} text="Cancelar" />
                        <Button onClick={handleDelete} text="Eliminar" />
                    </div>
                </>
            ) : (
                <FormNotificacion catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
