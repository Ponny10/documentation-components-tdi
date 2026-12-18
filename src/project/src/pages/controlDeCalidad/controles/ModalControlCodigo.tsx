import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormControlCodigo } from './FormControlCodigo';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalControlCodigo } from 'models/administracion/catalogos/controlCodigo';

type ModalControlCodigoInternalProps = _ModalControlCodigo & {
    controlFk: number;
};

export const ModalControlCodigo = ({
    catalog,
    controlFk,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: ModalControlCodigoInternalProps) => {
    const dispatch = useDispatch();

    const handleDelete = (codigoId: number | undefined) => {
        if (codigoId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }

        dispatch(actions.administracion.catalogos.controlCodigoActions.deleteControlCodigo(codigoId));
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
            sizeWidthModal={isDelete ? 560 : 900}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar prueba' : catalog?.codigoId ? 'Editar prueba' : 'Agregar prueba'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar prueba <span className="font-semibold">{catalog?.descripcion}</span>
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
                            onClick={() => handleDelete(catalog?.codigoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormControlCodigo onClose={onClosedModal} catalog={catalog} controlFk={controlFk} />
            )}
        </Modal>
    );
};
