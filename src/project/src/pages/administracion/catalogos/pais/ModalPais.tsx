import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { FormPais } from './FormPais';
import { Text } from 'components/Text';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _ModalPais } from 'models/administracion/catalogos/pais';

export const ModalPais = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalPais) => {
    const dispatch = useDispatch();

    const handleDeletePais = (idPais: number | undefined) => {
        if (idPais === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.paisActions.deletePais(idPais));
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
                text={`${isDelete ? 'Eliminar pais' : catalog?.paisId ? 'Editar pais' : 'Agregar pais'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar pais{' '}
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
                            onClick={() => handleDeletePais(catalog?.paisId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormPais onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
