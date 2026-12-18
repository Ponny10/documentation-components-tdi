import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormDonador } from './FormDonador';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _Donador, _ModalDonador } from 'models/administracion/catalogos/donador';

export const ModalDonador = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalDonador) => {
    const dispatch = useDispatch();

    const handleClose = () => {
        onClosedModal();
        dispatch(actions.dashboard.ingreso.donadorBlobIngreso.resetDonadorBlob());
    };

    const handleDeleteDonador = (idDonador: number | undefined) => {
        if (idDonador === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.donadorActions.deleteDonador(idDonador));
        onClosedModal();
        onDelete();
    };

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => {
                handleClose();
                onDelete();
            }}
            sizeWidthModal={isDelete ? 560 : 960}>
            <Text className="text-center text-base-700 font-medium text-xl" custom>
                {isDelete ? 'Eliminar Donador' : 'Formulario de Donador'}
            </Text>
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar donador{' '}
                        <span className="font-semibold text-base-700">{catalog?.clave}</span>
                    </Text>
                    <div className="flex justify-center flex-row flex-wrap mt-3">
                        <Button
                            text="Cancelar"
                            onClick={() => {
                                handleClose();
                                onDelete();
                            }}
                            className="mr-3 text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                        <Button
                            text="Eliminar"
                            onClick={() => handleDeleteDonador(catalog?.donadorId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormDonador catalog={catalog} onClose={handleClose} />
            )}
        </Modal>
    );
};
