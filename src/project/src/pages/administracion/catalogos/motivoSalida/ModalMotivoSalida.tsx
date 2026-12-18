import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormMotivoSalida } from './FormMotivoSalida';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalMotivoSalida } from 'models/administracion/catalogos/motivoSalida';

export const ModalMotivoSalida = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalMotivoSalida) => {
    const dispatch = useDispatch();

    const handleDeleteMotivoSalida = (motivoSalidaId: number | undefined) => {
        if (motivoSalidaId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.motivoSalidaActions.deleteMotivoSalida(motivoSalidaId),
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
                text={`${isDelete ? 'Eliminar motivo salida' : catalog?.motivoSalidaId ? 'Editar motivo salida' : 'Agregar motivo salida'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar motivo salida{' '}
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
                            onClick={() => handleDeleteMotivoSalida(catalog?.motivoSalidaId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormMotivoSalida onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
