import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormTipoTransporte } from './FormTipoTransporte';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalTipoTransporte } from 'models/administracion/catalogos/tipoTransporte';

export const ModalTipoTransporte = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalTipoTransporte) => {
    const dispatch = useDispatch();

    const handleDeleteTipoTransporte = (tipoTransporteID: number | undefined) => {
        if (tipoTransporteID === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.tipoTransporteActions.deleteTipoTransporte(tipoTransporteID),
        );
        onClosedModal();
        onDelete();
    };
    console.log(catalog);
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
                text={`${isDelete ? 'Eliminar tipo transporte' : catalog?.tipoTransporteID ? 'Editar tipo transporte' : 'Agregar tipo transporte'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar tipo transporte{' '}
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
                            onClick={() => handleDeleteTipoTransporte(catalog?.tipoTransporteID)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormTipoTransporte onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
