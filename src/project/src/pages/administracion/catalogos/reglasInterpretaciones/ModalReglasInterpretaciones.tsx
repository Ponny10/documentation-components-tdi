import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormReglasInterpretaciones } from './FormReglasInterpretaciones';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalReglasInterpretaciones } from 'models/administracion/catalogos/reglasInterpretaciones';

export const ModalReglasInterpretaciones = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalReglasInterpretaciones) => {
    const dispatch = useDispatch();

    const handleDeleteReglasInterpretaciones = (idReglasInterpretaciones: number | undefined) => {
        if (idReglasInterpretaciones === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.reglasInterpretacionesActions.deleteReglasInterpretaciones(
                idReglasInterpretaciones,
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
                text={`${isDelete ? 'Eliminar reglas interpretaciones' : catalog?.reglaInterpretacionesId ? 'Editar reglas interpretaciones' : 'Agregar reglas interpretaciones'}`}
            />
            <Divider className="my-4" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar reglas interpretaciones{' '}
                        <span className="font-semibold text-base-700">
                            {catalog?.reglaInterpretacionesId}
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
                                handleDeleteReglasInterpretaciones(catalog?.reglaInterpretacionesId)
                            }
                            className="bg-error border-error text-white hover:bg-error-hover focus:bg-error-hover active:bg-error-hover"
                        />
                    </div>
                </>
            ) : (
                <FormReglasInterpretaciones onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
