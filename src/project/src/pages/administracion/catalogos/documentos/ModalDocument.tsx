import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalDocumento } from 'models/administracion/catalogos/documentos';
import { FormDocument } from 'pages/administracion/catalogos/documentos/FormDocument';
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';

export const ModalDocument = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalDocumento) => {
    const dispatch = useDispatch();

    const handleDeleteDocument = (idDocument: number | undefined) => {
        if (idDocument === undefined) {
            onDelete();
            onClosedModal();
            return;
        }
        dispatch(actions.administracion.catalogos.documentosActions.deleteDocument(idDocument));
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
                text={`${isDelete ? 'Eliminar documento' : catalog?.documentoId ? 'Editar documento' : 'Agregar documento'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700" custom>
                        Eliminar el documento{' '}
                        <span className="font-semibold text-base-700">{catalog?.documentoId}</span>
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
                            onClick={() => handleDeleteDocument(catalog?.documentoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormDocument onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
