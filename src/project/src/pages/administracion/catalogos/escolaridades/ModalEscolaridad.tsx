import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { useDispatch } from 'react-redux';
import { FormEscolaridad } from './FormEscolaridad';
import type {
    _Escolaridad,
    _ModalEscolaridad,
} from 'models/administracion/catalogos/escolaridades';
import { actions } from 'store/slices';

export const ModalEscolaridad = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalEscolaridad) => {
    const dispatch = useDispatch();

    const handleDeleteDelegacion = (escolaridadId: number | undefined) => {
        if (escolaridadId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.escolaridadActions.deleteEscolaridad(escolaridadId),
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
                text={`${isDelete ? 'Eliminar escolaridad' : catalog?.escolaridadId ? 'Editar escolaridad' : 'Agregar escolaridad'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar escolaridad{' '}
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
                            onClick={() => handleDeleteDelegacion(catalog?.escolaridadId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormEscolaridad onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
