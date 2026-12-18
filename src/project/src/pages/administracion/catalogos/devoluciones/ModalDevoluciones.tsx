import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormDevolucion } from './FormDevoluciones';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalDevoluciones } from 'models/administracion/catalogos/devoluciones';

export const ModalDevolucion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalDevoluciones) => {
    const dispatch = useDispatch();

    const handleDeleteDevolucion = (idDevolucion: number | undefined) => {
        if (idDevolucion === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.devolucionesActions.deleteDevolucion(idDevolucion),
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
                text={`${isDelete ? 'Eliminar devolución' : catalog?.devolucionId ? 'Editar devolución' : 'Agregar devolución'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar devolución{' '}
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
                            onClick={() => handleDeleteDevolucion(catalog?.devolucionId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormDevolucion onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
