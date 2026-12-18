// ModalConfirmAction.tsx
import { Text } from 'components/Text';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import Button from 'components/Button';

type ModalConfirmActionProps = {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
    closeOnConfirm?: boolean;
    loading?: boolean;
};

export const ModalConfirmAction = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    closeOnConfirm = true,
    loading = false,
}: ModalConfirmActionProps) => {
    const handleConfirm = () => {
        onConfirm();
        if (closeOnConfirm) onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={loading ? undefined : onClose} sizeWidthModal={560}>
            <Text className="text-center text-base-700 font-medium text-xl" custom text={title} />
            <Divider className="mt-3 mb-3" />
            <Text className="text-base-700 text-sm my-4" custom>
                {description}
            </Text>
            <div className="flex justify-center flex-row flex-wrap gap-2 mt-2">
                <Button
                    text={cancelText}
                    onClick={onClose}
                    typeButton="tertiary"
                    disabled={loading}
                />
                <Button
                    text={confirmText}
                    onClick={handleConfirm}
                    typeButton="primary"
                    loading={loading}
                />
            </div>
        </Modal>
    );
};

export default ModalConfirmAction;
