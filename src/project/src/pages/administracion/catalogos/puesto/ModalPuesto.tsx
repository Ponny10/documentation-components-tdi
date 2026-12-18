import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormPuesto } from './FormPuesto';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalPuesto } from 'models/administracion/catalogos/puesto';

export const ModalPuesto = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalPuesto) => {
    const dispatch = useDispatch();

    const handleDeletePuesto = (idPuesto: number | undefined) => {
        if (idPuesto === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.puestoActions.deletePuesto(idPuesto));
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
                text={`${isDelete ? 'Eliminar puesto' : catalog?.puestoId ? 'Editar puesto' : 'Agregar puesto'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar puesto{' '}
                        <span className="font-semibold text-base-700">{catalog?.nombre}</span>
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
                            onClick={() => handleDeletePuesto(catalog?.puestoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormPuesto onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
