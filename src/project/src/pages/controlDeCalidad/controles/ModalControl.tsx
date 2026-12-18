import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormControl } from './FormControl';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalControl } from 'models/administracion/catalogos/control';

export const ModalControl = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalControl) => {
    const dispatch = useDispatch();

    const handleDelete = (controlId: number | undefined) => {
        if (controlId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }

        dispatch(actions.administracion.catalogos.controlActions.deleteControl(controlId));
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
            sizeWidthModal={isDelete ? 560 : 900}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar control' : catalog?.controlId ? 'Editar control' : 'Agregar control'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar control <span className="font-semibold">{catalog?.descripcion}</span>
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
                            onClick={() => handleDelete(catalog?.controlId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormControl onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
