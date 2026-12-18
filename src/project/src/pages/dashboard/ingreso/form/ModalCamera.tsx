import Modal from 'components/Modal';
import ImageCapture from 'src/shared/imageCapture';

type ModalCameraProps = {
    isOpen: boolean;
    onClose: () => void;
};

const ModalCamera = ({ isOpen, onClose }: ModalCameraProps) => {
    const handleConfirm = () => {
        onClose();
    };

    return (
        <Modal isOpen={isOpen} sizeWidthModal={750} sizeHeightModal={500} onClose={onClose}>
            <ImageCapture onConfirm={handleConfirm} />
        </Modal>
    );
};

export default ModalCamera;
