import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { FormTipoMovimiento } from './FormTipoMovimiento';
import { Text } from 'components/Text';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _ModalTipoMovimiento } from 'models/administracion/catalogos/tipoMovimiento';

export const ModalTipoMovimiento = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalTipoMovimiento) => {
    const dispatch = useDispatch();

    const handleDeleteTipoMovimiento = (idTipoMovimiento: number | undefined) => {
        if (idTipoMovimiento === undefined) {
            onClosedModal();
            onDelete();
            return;
        }

        dispatch(
            actions.administracion.catalogos.tipoMovimientoActions.deleteTipoMovimiento(
                idTipoMovimiento,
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
            <Text className="text-center text-base-700 font-medium text-xl" custom>
                {isDelete ? 'Eliminar tipo movimiento' : 'Formulario de tipo movimiento'}
            </Text>
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar tipo movimiento{' '}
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
                            onClick={() => handleDeleteTipoMovimiento(catalog?.tipoMovimientoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormTipoMovimiento catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
