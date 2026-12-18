import { useDispatch } from 'react-redux';

import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalIrradiacion } from 'models/administracion/catalogos/irradiaciones';
import { actions } from 'store/slices';
import { FormIrradiacion } from './FormIrradiacion';

export const ModalIrradiacion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalIrradiacion) => {
    const dispatch = useDispatch();

    const closeModal = () => {
        onClosedModal();
        onDelete();
    };

    const handleDelete = () => {
        if (catalog?.irradiacionId !== undefined) {
            dispatch(
                actions.administracion.catalogos.irradiacionesActions.deleteIrradiacion(
                    catalog.irradiacionId,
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
                text={`${isDelete ? 'Eliminar irradiación' : catalog?.irradiacionId ? 'Editar irradiación' : 'Agregar irradiación'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700" custom>
                        Eliminar irradiación{' '}
                        <span className="font-semibold">
                            {catalog?.clave ?? catalog?.irradiacionId}
                        </span>
                    </Text>
                    <div className="flex justify-center gap-3 mt-3">
                        <Button text="Cancelar" onClick={closeModal} />
                        <Button text="Eliminar" onClick={handleDelete} />
                    </div>
                </>
            ) : (
                <FormIrradiacion onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
