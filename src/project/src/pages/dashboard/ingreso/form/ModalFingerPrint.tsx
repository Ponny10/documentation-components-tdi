import FingerCapture from 'src/shared/fingerprint';
import Modal from 'components/Modal';

type ModalFingerPrintProps = {
    isOpen: boolean;
    onClose: () => void;
};

const ModalFingerPrint = ({ isOpen, onClose }: ModalFingerPrintProps) => {
    return (
        <Modal isOpen={isOpen} sizeWidthModal={1250} sizeHeightModal={800} onClose={onClose}>
            <FingerCapture isOpen={isOpen} />
        </Modal>
    );
};

export default ModalFingerPrint;
