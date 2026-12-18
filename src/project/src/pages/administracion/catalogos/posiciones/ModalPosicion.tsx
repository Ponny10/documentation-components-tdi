import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { FormPosicion } from './FormPosicion';
import type { _ModalPosicion } from 'models/administracion/catalogos/posiciones';

export const ModalPosicion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalPosicion) => {
    const dispatch = useDispatch();

    const closeModal = () => {
        onClosedModal();
        onDelete();
    };

    const handleDelete = () => {
        if (catalog?.rackPosicionId !== undefined) {
            dispatch(
                actions.administracion.catalogos.posicionesActions.deletePosicion(
                    catalog.rackPosicionId,
                ),
            );
        }
        closeModal();
    };

    return (
        <Modal isOpen={isOpenModal} onClose={closeModal} sizeWidthModal={isDelete ? 560 : 960}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar posición' : catalog?.rackPosicionId ? 'Editar posición' : 'Agregar posición'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700" custom>
                        Eliminar posición{' '}
                        <span className="font-semibold">
                            {catalog?.clave ?? catalog?.rackPosicionId}
                        </span>
                    </Text>
                    <div className="flex justify-center gap-3 mt-3">
                        <Button text="Cancelar" onClick={closeModal} />
                        <Button text="Eliminar" onClick={handleDelete} />
                    </div>
                </>
            ) : (
                <FormPosicion onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
