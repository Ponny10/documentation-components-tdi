import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormPerfil } from './FormPerfil';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalPerfil } from 'models/seguridad/perfiles';

export const ModalPerfil = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalPerfil) => {
    const dispatch = useDispatch();

    const handleDeletePerfil = (perfilId?: number) => {
        if (perfilId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }

        dispatch(actions.seguridad.perfiles.deletePerfil(perfilId));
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
                text={`${isDelete ? 'Eliminar perfil' : catalog?.perfilId ? 'Editar perfil' : 'Agregar perfil'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar perfil{' '}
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
                            onClick={() => handleDeletePerfil(catalog?.perfilId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormPerfil catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
