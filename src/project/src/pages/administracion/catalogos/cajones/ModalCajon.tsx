import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { FormCajon } from './FormCajon';
import type { _ModalCajon } from 'models/administracion/catalogos/cajones';

export const ModalCajon = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalCajon) => {
    const dispatch = useDispatch();

    const closeModal = () => {
        onClosedModal();
        onDelete();
    };

    const handleDelete = () => {
        if (catalog?.tanqueCajonId !== undefined) {
            dispatch(
                actions.administracion.catalogos.cajonesActions.deleteCajon(catalog.tanqueCajonId),
            );
        }
        closeModal();
    };

    return (
        <Modal isOpen={isOpenModal} onClose={closeModal} sizeWidthModal={isDelete ? 560 : 960}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar cajón' : catalog?.tanqueCajonId ? 'Editar cajón' : 'Agregar cajón'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700" custom>
                        Eliminar cajón{' '}
                        <span className="font-semibold">
                            {catalog?.clave ?? catalog?.tanqueCajonId}
                        </span>
                    </Text>
                    <div className="flex justify-center flex-row flex-wrap mt-3">
                        <Button text="Cancelar" onClick={closeModal} className="mr-3" />
                        <Button text="Eliminar" onClick={handleDelete} />
                    </div>
                </>
            ) : (
                <FormCajon onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
