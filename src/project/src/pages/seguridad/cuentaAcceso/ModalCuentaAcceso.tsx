import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { FormCuentaAcceso } from './FormCuentaAcceso';
import { Text } from 'components/Text';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _ModalCuentaAcceso } from 'models/seguridad/cuentaAcceso';

export const ModalCuentaAcceso = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalCuentaAcceso) => {
    const dispatch = useDispatch();

    const handleDeleteCuentaAcceso = (idCuentaAcceso: string | undefined) => {
        if (idCuentaAcceso === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.seguridad.cuentaAcceso.deleteCuentaAcceso(idCuentaAcceso));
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
            <Text className="text-center text-base-700 font-medium text-2xl" custom>
                {isDelete ? 'Desactivar cuenta de acceso' : 'Formulario de cuenta de acceso'}
            </Text>
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar almacén{' '}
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
                            text="Desactivar"
                            onClick={() => handleDeleteCuentaAcceso(catalog?.matricula)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormCuentaAcceso catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
