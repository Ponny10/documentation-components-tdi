import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormEncuesta } from './FormEncuesta';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalEncuesta } from 'models/administracion/catalogos/encuesta';

export const ModalEncuesta = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalEncuesta) => {
    const dispatch = useDispatch();

    const handleDeleteEncuesta = (idEncuesta: number | undefined) => {
        if (idEncuesta === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.encuestaActions.deleteEncuesta(idEncuesta));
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
                className="text-center text-base-700 font-medium text-xl custom"
                custom
                text={`${isDelete ? 'Eliminar encuesta' : catalog?.encuestaId ? 'Editar encuesta' : 'Agregar encuesta'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar encuesta{' '}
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
                            onClick={() => handleDeleteEncuesta(catalog?.encuestaId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormEncuesta onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
