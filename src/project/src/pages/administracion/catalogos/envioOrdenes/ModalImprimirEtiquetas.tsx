import { useDispatch, useSelector } from 'react-redux';
import Button from 'components/Button';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';

const ModalImprimirEtiquetas = () => {
    const dispatch = useDispatch();
    const isOpen = useSelector(
        (state: RootState) => state.administracion.catalogos.envioOrdenesReducer.showPrintTagsModal,
    );

    const handleClose = () => {
        dispatch(actions.administracion.catalogos.envioOrdenesActions.setShowPrintTagsModal(false));
    };

    const handleAccept = () => {
        console.log('Imprimiendo etiquetas...');
        handleClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} sizeHeightModal={200} sizeWidthModal={300}>
            <Text
                className="text-center text-base-700 font-medium text-xl mt-10"
                custom
                text="¿Desea imprimir etiquetas?"
            />
            <div className="flex justify-center items-center space-x-4 mt-6">
                <Button text="Aceptar" onClick={handleAccept} />
                <Button text="Cancelar" onClick={handleClose} />
            </div>
        </Modal>
    );
};

export default ModalImprimirEtiquetas;
