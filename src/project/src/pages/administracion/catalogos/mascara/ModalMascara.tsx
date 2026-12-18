import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalMascara } from 'models/administracion/catalogos/mascara';
import { FormMascara } from './FormMascara';

export const ModalMascara = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalMascara) => {
    const dispatch = useDispatch();

    const handleDeleteMascara = (mascaraId: number | undefined) => {
        if (mascaraId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }

        dispatch(actions.administracion.catalogos.mascaraActions.deleteMascara(mascaraId));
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
                text={`${isDelete ? 'Eliminar máscara' : catalog?.mascaraId ? 'Editar máscara' : 'Agregar máscara'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar máscara <span className="font-semibold text-base-700">{catalog?.descripcion}</span>
                    </Text>
                    <div className="flex justify-center flex-row flex-wrap mt-3">
                        <Button
                            className="mr-3 text-base-700 hover:bg-base-500 hover:text-base-300"
                            onClick={() => {
                                onClosedModal();
                                onDelete();
                            }}
                            text="Cancelar"
                        />
                        <Button
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                            onClick={() => handleDeleteMascara(catalog?.mascaraId)}
                            text="Eliminar"
                        />
                    </div>
                </>
            ) : (
                <FormMascara catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
