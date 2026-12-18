import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormProcedencia } from './FormProcedencia';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _Procedencia, _ModalProcedencia } from 'models/administracion/catalogos/procedencia';

export const ModalProcedencia = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalProcedencia) => {
    const dispatch = useDispatch();

    const handleDeleteProcedencia = (idProcedencia: number | undefined) => {
        if (idProcedencia === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.procedenciaActions.deleteProcedencia(idProcedencia),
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
                text={`${isDelete ? 'Eliminar procedencia' : catalog?.procedenciaId ? 'Editar procedencia' : 'Agregar procedencia'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar procedencia{' '}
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
                            onClick={() => handleDeleteProcedencia(catalog?.procedenciaId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormProcedencia onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
