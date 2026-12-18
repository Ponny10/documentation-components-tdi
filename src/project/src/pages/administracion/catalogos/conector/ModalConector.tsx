import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormConcetor } from './FormConector';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalConector } from 'models/administracion/catalogos/conector';

export const ModalConector = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalConector) => {
    const dispatch = useDispatch();

    const handleDeleteConector = (idConector: number | undefined) => {
        if (idConector === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.conectorActions.deleteConector(idConector));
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
                text={`${isDelete ? 'Eliminar conector' : catalog?.conectorID ? 'Editar conector' : 'Agregar conector'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar conector{' '}
                        <span className="font-semibold text-base-700">{catalog?.direccion}</span>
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
                            onClick={() => handleDeleteConector(catalog?.conectorID)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormConcetor onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
