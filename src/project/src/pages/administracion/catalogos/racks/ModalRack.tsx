import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormRack } from './FormRack';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalRack } from 'models/administracion/catalogos/racks';

export const ModalRack = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalRack) => {
    const dispatch = useDispatch();

    const closeModal = () => {
        onClosedModal();
        onDelete();
    };

    const handleDelete = () => {
        if (catalog?.rackId !== undefined) {
            dispatch(actions.administracion.catalogos.racksActions.deleteRack(catalog.rackId));
        }
        closeModal();
    };

    return (
        <Modal isOpen={isOpenModal} onClose={closeModal} sizeWidthModal={isDelete ? 560 : 920}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar rack' : catalog?.rackId ? 'Detalles de rack' : 'Agregar rack'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700" custom>
                        Eliminar rack{' '}
                        <span className="font-semibold">{catalog?.clave ?? catalog?.rackId}</span>
                    </Text>
                    <div className="flex justify-center gap-3 mt-3">
                        <Button text="Cancelar" onClick={closeModal} />
                        <Button text="Eliminar" onClick={handleDelete} />
                    </div>
                </>
            ) : (
                <FormRack onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
