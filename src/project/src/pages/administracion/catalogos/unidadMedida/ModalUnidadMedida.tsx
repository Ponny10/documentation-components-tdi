import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormUnidadMedida } from './FormUnidadMedida';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalUnidadMedida } from 'models/administracion/catalogos/unidadMedida';

export const ModalUnidadMedida = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalUnidadMedida) => {
    const dispatch = useDispatch();

    const handleDeleteUnidadMedida = (idUnidadMedida: number | undefined) => {
        if (idUnidadMedida === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.unidadMedidaActions.deleteUnidadMedida(idUnidadMedida),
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
                text={`${isDelete ? 'Eliminar unidad de medida' : catalog?.simbolo ? 'Editar unidad de medida' : 'Agregar unidad de medida'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar unidad de medida{' '}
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
                            onClick={() => handleDeleteUnidadMedida(catalog?.unidadMedidaId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormUnidadMedida onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
