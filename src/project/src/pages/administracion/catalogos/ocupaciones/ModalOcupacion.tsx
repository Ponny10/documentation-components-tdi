import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormOcupacion } from './FormOcupacion';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalOcupacion, _Ocupacion } from 'models/administracion/catalogos/ocupaciones';

export const ModalOcupacion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalOcupacion) => {
    const dispatch = useDispatch();

    const handleDeleteOcupacion = (ocupacionId: number | undefined) => {
        if (ocupacionId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.ocupacionActions.deleteOcupacion(ocupacionId));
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
                text={`${isDelete ? 'Eliminar ocupación' : catalog?.ocupacionId ? 'Editar ocupación' : 'Agregar ocupación'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar ocupación{' '}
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
                            onClick={() => handleDeleteOcupacion(catalog?.ocupacionId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormOcupacion onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
