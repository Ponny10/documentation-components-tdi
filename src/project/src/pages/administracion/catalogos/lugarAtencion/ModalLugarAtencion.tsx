import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormLugarAtencion } from './FormLugarAtencion';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalLugarAtencion } from 'models/administracion/catalogos/lugarAtencion';

export const ModalLugarAtencion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalLugarAtencion) => {
    const dispatch = useDispatch();

    const handleDeleteLugarAtencion = (idLugarAtencion: number | undefined) => {
        if (idLugarAtencion === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.lugarAtencionActions.deleteLugarAtencion(
                idLugarAtencion,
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
                text={`${isDelete ? 'Eliminar lugar de atención' : catalog?.lugarAtencionId ? 'Editar lugar de atención' : 'Agregar lugar de atención'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar lugar atención{' '}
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
                            onClick={() => handleDeleteLugarAtencion(catalog?.lugarAtencionId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormLugarAtencion onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
