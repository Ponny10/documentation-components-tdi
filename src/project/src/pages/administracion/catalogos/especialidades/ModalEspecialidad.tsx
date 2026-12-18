import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type {
    _Especialidad,
    _ModalEspecialidad,
} from 'models/administracion/catalogos/especialidades';
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';
import { FormEspecialidad } from './FormEspecialidad';

export const ModalEspecialidad = ({
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
    catalog,
}: _ModalEspecialidad) => {
    const dispatch = useDispatch();

    const handleDeleteEspecialidad = (especialidadId: number | undefined) => {
        if (especialidadId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.especialidadActions.deleteEspecialidad(especialidadId),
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
                text={`${isDelete ? 'Eliminar especialidad' : catalog?.especialidadId ? 'Editar especialidad' : 'Agregar especialidad'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar especialidad{' '}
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
                            onClick={() => handleDeleteEspecialidad(catalog?.especialidadId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormEspecialidad onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
