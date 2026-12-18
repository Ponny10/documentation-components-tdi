import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormInterpretacionesTabla } from './FormInterpretacionesTabla';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalInterpretacionesTabla } from 'models/administracion/catalogos/interpretacionesTabla';

export const ModalInterpretacionesTabla = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalInterpretacionesTabla) => {
    const dispatch = useDispatch();

    const handleDeleteInterpretacionesTabla = (idInterpretacionesTabla: number | undefined) => {
        if (idInterpretacionesTabla === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.interpretacionesTablaActions.deleteInterpretacionesTabla(
                idInterpretacionesTabla,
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
                text={`${isDelete ? 'Eliminar interpretacion tabla' : catalog?.interpretacionesTablaId ? 'Editar interpretacion tabla' : 'Agregar interpretacion tabla'}`}
            />
            <Divider className="my-4" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar interpretacion tabla{' '}
                        <span className="font-semibold text-base-700">
                            {catalog?.interpretacionesTablaId}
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
                                handleDeleteInterpretacionesTabla(catalog?.interpretacionesTablaId)
                            }
                            className="bg-error border-error text-white hover:bg-error-hover focus:bg-error-hover active:bg-error-hover"
                        />
                    </div>
                </>
            ) : (
                <FormInterpretacionesTabla catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
