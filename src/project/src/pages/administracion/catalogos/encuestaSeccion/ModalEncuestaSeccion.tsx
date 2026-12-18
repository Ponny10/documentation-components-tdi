import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalEncuestaSeccion } from 'models/administracion/catalogos/encuestaSeccion';
import { FormEncuestaSeccion } from './FormEncuestaSeccion';

export const ModalEncuestaSeccion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalEncuestaSeccion) => {
    const dispatch = useDispatch();

    const handleDeleteEncuestaSeccion = (idEncuestaSeccion: number | undefined) => {
        if (idEncuestaSeccion === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.encuestaSeccionActions.deleteEncuestaSeccion(idEncuestaSeccion),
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
                text={`${isDelete ? 'Eliminar encuesta sección ' : catalog?.encuestaSeccionId ? 'Editar encuesta sección ' : 'Agregar encuesta sección '}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar encuesta sección {' '}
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
                            onClick={() => handleDeleteEncuestaSeccion(catalog?.encuestaSeccionId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormEncuestaSeccion onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
