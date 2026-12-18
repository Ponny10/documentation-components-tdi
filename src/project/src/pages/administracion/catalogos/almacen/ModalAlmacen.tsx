import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { FormAlmacen } from './FormAlmacen';
import { Text } from 'components/Text';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _ModalAlmacen } from 'models/administracion/catalogos/almacen';

export const ModalAlmacen = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalAlmacen) => {
    const dispatch = useDispatch();

    const handleDeleteAlmacen = (idAlmacen: number | undefined) => {
        if (idAlmacen === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.almacenActions.deleteAlmacen(idAlmacen));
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
            <Text className="text-center text-base-700 font-medium text-xl" custom>
                {isDelete ? 'Eliminar Almacén' : 'Formulario de Almacén'}
            </Text>
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar almacén{' '}
                        <span className="font-semibold text-base-700">{catalog?.clave}</span>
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
                            onClick={() => handleDeleteAlmacen(catalog?.almacenId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormAlmacen catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
