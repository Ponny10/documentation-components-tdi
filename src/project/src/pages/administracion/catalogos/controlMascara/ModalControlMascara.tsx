import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormControlMascara } from './FormControlMascara';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalControlMascara } from 'models/administracion/catalogos/controlMascara';

export const ModalControlMascara = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalControlMascara) => {
    const dispatch = useDispatch();

    const handleDeleteControlMascara = (controlMascaraId: number | undefined) => {
        if (controlMascaraId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.controlMascaraActions.deleteControlMascara(
                controlMascaraId,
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
                text={`${isDelete ? 'Eliminar control mascara' : catalog?.controlMascaraId ? 'Editar control mascara' : 'Agregar control mascara'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar control mascara{' '}
                        <span className="font-semibold text-base-700">{catalog?.valor}</span>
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
                            onClick={() => handleDeleteControlMascara(catalog?.controlMascaraId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormControlMascara onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
