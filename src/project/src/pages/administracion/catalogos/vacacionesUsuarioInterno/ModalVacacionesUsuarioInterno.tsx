import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormVacacionesUsuarioInterno } from './FormVacacionesUsuarioInterno';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalVacacionesUsuarioInterno } from 'models/administracion/catalogos/vacacionesUsuarioInterno';

export const ModalVacacionesUsuarioInterno = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalVacacionesUsuarioInterno) => {
    const dispatch = useDispatch();

    const handleDeleteVacacionesUsuarioInterno = (
        idVacacionesUsuarioInterno: number | undefined,
    ) => {
        if (idVacacionesUsuarioInterno === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions.deleteVacacionesUsuarioInterno(
                idVacacionesUsuarioInterno,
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
                text={`${isDelete ? 'Eliminar vacaciones usuario interno' : catalog?.vacacionesUsuarioInternoId ? 'Editar vacaciones usuario interno' : 'Agregar vacaciones usuario interno'}`}
            />
            <Divider className="my-4" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar vacaciones usuario interno{' '}
                        <span className="font-semibold text-base-700">
                            {catalog?.vacacionesUsuarioInternoId}
                        </span>
                    </Text>
                    <div className="flex justify-center flex-row flex-wrap mt-3 gap-2">
                        <Button
                            text="Cancelar"
                            onClick={() => {
                                onClosedModal();
                                onDelete();
                            }}
                        />
                        <Button
                            text="Eliminar"
                            onClick={() =>
                                handleDeleteVacacionesUsuarioInterno(
                                    catalog?.vacacionesUsuarioInternoId,
                                )
                            }
                            className="bg-error border-error text-white hover:bg-error-hover focus:bg-error-hover active:bg-error-hover"
                        />
                    </div>
                </>
            ) : (
                <FormVacacionesUsuarioInterno catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
