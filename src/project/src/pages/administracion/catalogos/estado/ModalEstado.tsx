import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormEstado } from './FormEstado';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalEstado } from 'models/administracion/catalogos/estado';

export const ModalEstado = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalEstado) => {
    const dispatch = useDispatch();

    const handleDeleteEstado = (idEstado: number | undefined) => {
        if (idEstado === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.estadoActions.deleteEstado(idEstado));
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
                text={`${isDelete ? 'Eliminar estado' : catalog?.estadoId ? 'Editar estado' : 'Agregar estado'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar estado{' '}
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
                            onClick={() => handleDeleteEstado(catalog?.estadoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormEstado onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
