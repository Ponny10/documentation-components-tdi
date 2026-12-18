import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _Diagnostico, _ModalDiagnostico } from 'models/administracion/catalogos/diagnostico';
import { FormDiagnostico } from './FormDiagnostico';

export const ModalDiagnostico = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalDiagnostico) => {
    const dispatch = useDispatch();

    const handleDeleteDiagnostico = (diagnosticoId: number | undefined) => {
        if (diagnosticoId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.diagnosticoActions.deleteDiagnostico(diagnosticoId),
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
                text={`${isDelete ? 'Eliminar diagnostico' : catalog?.diagnosticoId ? 'Editar diagnostico' : 'Agregar diagnostico'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar diagnostico{' '}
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
                            onClick={() => handleDeleteDiagnostico(catalog?.diagnosticoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormDiagnostico onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
