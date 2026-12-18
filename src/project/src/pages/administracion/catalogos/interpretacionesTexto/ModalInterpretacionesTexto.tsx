import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormInterpretacionesTexto } from './FormInterpretacionesTexto';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalInterpretacionesTexto } from 'models/administracion/catalogos/interpretacionesTexto';

export const ModalInterpretacionesTexto = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalInterpretacionesTexto) => {
    const dispatch = useDispatch();

    const handleDeleteInterpretacionesTexto = (idInterpretacionesTexto: number | undefined) => {
        if (idInterpretacionesTexto === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.interpretacionesTextoActions.deleteInterpretacionesTexto(
                idInterpretacionesTexto,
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
                text={`${isDelete ? 'Eliminar interpretaciones texto' : catalog?.interpretacionesTextoId ? 'Editar interpretaciones texto' : 'Agregar interpretaciones texto'}`}
            />
            <Divider className="my-4" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar interpretaciones texto{' '}
                        <span className="font-semibold text-base-700">
                            {catalog?.interpretacionesTextoId}
                        </span>
                    </Text>
                    <div className="flex justify-center flex-row flex-wrap mt-3">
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
                                handleDeleteInterpretacionesTexto(catalog?.interpretacionesTextoId)
                            }
                            className="bg-error border-error text-white hover:bg-error-hover focus:bg-error-hover active:bg-error-hover"
                        />
                    </div>
                </>
            ) : (
                <FormInterpretacionesTexto catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
