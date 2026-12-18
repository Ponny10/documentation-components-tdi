import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { FormTanque } from './FormTanque';
import type { _ModalTanque } from 'models/administracion/catalogos/tanques';

export const ModalTanque = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalTanque) => {
    const dispatch = useDispatch();

    const closeModal = () => {
        onClosedModal();
        onDelete();
    };

    const handleDelete = () => {
        if (catalog?.tanqueId !== undefined) {
            dispatch(
                actions.administracion.catalogos.tanquesActions.deleteTanque(catalog.tanqueId),
            );
        }
        closeModal();
    };

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={closeModal}
            sizeWidthModal={isDelete ? 560 : 1200}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar tanque' : catalog?.tanqueId ? 'Detalles de tanque' : 'Agregar tanque'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700" custom>
                        Eliminar tanque{' '}
                        <span className="font-semibold">{catalog?.clave ?? catalog?.tanqueId}</span>
                    </Text>
                    <div className="flex justify-center gap-3 mt-3">
                        <Button text="Cancelar" onClick={closeModal} />
                        <Button text="Eliminar" onClick={handleDelete} />
                    </div>
                </>
            ) : (
                <FormTanque onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
