import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormConvenio } from './FormConvenio';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _Convenio, _ModalConvenio } from 'models/administracion/catalogos/convenio';

export const ModalConvenio = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalConvenio) => {
    const dispatch = useDispatch();

    const handleDeleteConvenio = (idConvenio: number | undefined) => {
        if (idConvenio === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.convenioActions.deleteConvenio(idConvenio));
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
                text={`${isDelete ? 'Eliminar convenio' : catalog?.convenioId ? 'Editar convenio' : 'Agregar convenio'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar convenio{' '}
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
                            onClick={() => handleDeleteConvenio(catalog?.convenioId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormConvenio onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
