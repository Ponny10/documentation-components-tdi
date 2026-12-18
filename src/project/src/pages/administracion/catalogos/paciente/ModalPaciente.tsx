import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormPaciente } from './FormPaciente';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalPaciente } from 'models/administracion/catalogos/paciente';

export const ModalPaciente = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalPaciente) => {
    const dispatch = useDispatch();

    const handleDeletePaciente = (idPaciente: number | undefined) => {
        if (idPaciente === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.pacienteActions.deletePaciente(idPaciente));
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
            sizeWidthModal={isDelete ? 560 : 960}
            sizeHeightModal={isDelete ? 400 : 760}>
            <Text custom className="text-center text-base-700 font-medium text-2xl">
                {isDelete ? 'Eliminar Paciente' : 'Formulario de Paciente'}
            </Text>
            <Divider className="mt-2 mb-2" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar paciente{' '}
                        <span className="font-semibold text-base-700">{catalog?.clave}</span>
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
                            onClick={() => handleDeletePaciente(catalog?.pacienteId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormPaciente catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
