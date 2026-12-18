import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormLocalidad } from './FormLocalidad';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalLocalidad } from 'models/administracion/catalogos/localidad';

export const ModalLocalidad = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalLocalidad) => {
    const dispatch = useDispatch();

    const handleDeleteLocalidad = (idLocalidad: number | undefined) => {
        if (idLocalidad === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.localidadActions.deleteLocalidad(idLocalidad));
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
                text={`${isDelete ? 'Eliminar localidad' : catalog?.idLocalidad ? 'Editar localidad' : 'Agregar localidad'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar localidad{' '}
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
                            onClick={() => handleDeleteLocalidad(catalog?.idLocalidad)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormLocalidad onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
