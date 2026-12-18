import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormAnticoagulante } from './FormAnticoagulante';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalAnticoagulante } from 'models/administracion/catalogos/anticoagulante';

export const ModalAnticoagulante = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalAnticoagulante) => {
    const dispatch = useDispatch();

    const handleDeleteAnticoagulante = (idAnticoagulante: number | undefined) => {
        if (idAnticoagulante === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.anticoagulanteActions.deleteAnticoagulante(
                idAnticoagulante,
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
                text={`${isDelete ? 'Eliminar anticoagulante' : catalog?.anticoagulanteId ? 'Editar anticoagulante' : 'Agregar anticoagulante'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar anticoagulante{' '}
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
                            onClick={() => handleDeleteAnticoagulante(catalog?.anticoagulanteId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormAnticoagulante onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
