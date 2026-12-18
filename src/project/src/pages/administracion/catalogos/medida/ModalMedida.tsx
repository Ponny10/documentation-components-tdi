import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormMedida } from './FormMedida';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalMedida } from 'models/administracion/catalogos/medida';

export const ModalMedida = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalMedida) => {
    const dispatch = useDispatch();

    const handleDeleteMedida = (medidaId: number | undefined) => {
        if (medidaId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.medidaActions.deleteMedida(medidaId));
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
                text={`${isDelete ? 'Eliminar medida' : catalog?.medidaId ? 'Editar medida' : 'Agregar medida'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar medida{' '}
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
                            onClick={() => handleDeleteMedida(catalog?.medidaId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormMedida onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
