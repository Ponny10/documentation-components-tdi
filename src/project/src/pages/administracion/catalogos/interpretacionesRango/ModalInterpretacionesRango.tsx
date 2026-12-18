import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormInterpretacionesRango } from './FormInterpretacionesRango';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalInterpretacionesRango } from 'models/administracion/catalogos/interpretacionesRango';

export const ModalInterpretacionesRango = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalInterpretacionesRango) => {
    const dispatch = useDispatch();

    const handleDeleteInterpretacionesRango = (idInterpretacionesRango: number | undefined) => {
        if (idInterpretacionesRango === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.interpretacionesRangoActions.deleteInterpretacionesRango(
                idInterpretacionesRango,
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
                text={`${isDelete ? 'Eliminar interpretacion rango' : catalog?.interpretacionesRangoId ? 'Editar interpretacion rango' : 'Agregar interpretacion rango'}`}
            />
            <Divider className="my-4" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar interpretacion rango{' '}
                        <span className="font-semibold text-base-700">
                            {catalog?.interpretacionesRangoId}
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
                                handleDeleteInterpretacionesRango(catalog?.interpretacionesRangoId)
                            }
                            className="bg-error border-error text-white hover:bg-error-hover focus:bg-error-hover active:bg-error-hover"
                        />
                    </div>
                </>
            ) : (
                <FormInterpretacionesRango catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
