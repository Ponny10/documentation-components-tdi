import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormTipoExtraccion } from './FormTipoExtraccion';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalTipoExtraccion } from 'models/administracion/catalogos/tipoExtraccion';

export const ModalTipoExtraccion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalTipoExtraccion) => {
    const dispatch = useDispatch();

    const handleDeleteTipoExtraccion = (tipoExtraccionId: number | undefined) => {
        if (tipoExtraccionId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.tipoExtraccionActions.deleteTipoExtraccion(
                tipoExtraccionId,
            ),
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
                text={`${isDelete ? 'Eliminar tipo extracción' : catalog?.tipoExtraccionId ? 'Editar tipo extracción' : 'Agregar tipo extracción'}`}
            />
            <Divider className="mt-2 mb-2" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar tipo extracción{' '}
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
                            onClick={() => handleDeleteTipoExtraccion(catalog?.tipoExtraccionId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormTipoExtraccion onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
