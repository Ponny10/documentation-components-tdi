import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalUnidadMedica } from 'models/administracion/catalogos/unidadMedica';
import { FormUnidadMedica } from './FormUnidadMedica';

export const ModalUnidadMedica = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalUnidadMedica) => {
    const dispatch = useDispatch();

    const handleDeleteUnidadMedica = (idUnidadMedica: number | undefined) => {
        if (idUnidadMedica === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.unidadMedicaActions.deleteUnidadMedica(idUnidadMedica),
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
                text={`${isDelete ? 'Eliminar unidad médica' : catalog?.unidadMedicaId ? 'Editar unidad médica' : 'Agregar unidad médica'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar unidad médica{' '}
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
                            onClick={() => handleDeleteUnidadMedica(catalog?.unidadMedicaId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormUnidadMedica onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
