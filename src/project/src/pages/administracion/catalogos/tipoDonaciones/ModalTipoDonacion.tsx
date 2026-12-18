import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormTipoDonacion } from './FormTipoDonacion';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type {
    _TipoDonacion,
    _ModalTipoDonacion,
} from 'models/administracion/catalogos/tiposDonacion';

export const ModalTipoDonacion = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalTipoDonacion) => {
    const dispatch = useDispatch();

    const handleDeleteTipoDonacion = (idTipoDonacion: number | undefined) => {
        if (idTipoDonacion === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.tipoDonacionesActions.deleteTipoDonacion(
                idTipoDonacion,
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
                text={`${isDelete ? 'Eliminar tipo donación' : catalog?.tipoDonacionId ? 'Editar tipo donación' : 'Agregar tipo donación'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar tipo donación{' '}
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
                            onClick={() => handleDeleteTipoDonacion(catalog?.tipoDonacionId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormTipoDonacion onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
