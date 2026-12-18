import { useState } from 'react';

import { Divider } from 'components/Divider';
import { Text } from 'components/Text';
import { TextArea } from 'components/TextArea';
import Button from 'components/Button';
import Modal from 'components/Modal';

type ModalMotivoProps = {
    onClosedModal: () => void;
    isOpenModal: boolean;
    onSend: (motivo: string) => void;
};

const ModalMotivo = ({ onClosedModal, isOpenModal, onSend }: ModalMotivoProps) => {
    const [motivo, setMotivo] = useState('');
    const [showError, setShowError] = useState(false);

    const isEmpty = !motivo.trim();

    const handleSend = () => {
        if (isEmpty) {
            setShowError(true);
            return;
        }
        onSend(motivo);
        setMotivo('');
        setShowError(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setMotivo(e.target.value);
        if (showError && e.target.value.trim()) {
            setShowError(false);
        }
    };

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => {
                setMotivo('');
                setShowError(false);
                onClosedModal();
            }}
            sizeWidthModal={560}
            sizeHeightModal={300}>
            <Text className="text-center text-base-700 font-medium text-2xl" custom>
                Agregar motivo
            </Text>
            <Divider className="mt-3 mb-3" />
            <TextArea
                placeholder="Llego de imprevisto un químico temporalmente..."
                className={`h-full ${showError ? 'border border-red-500 text-red-600 placeholder:text-red-400' : ''}`}
                value={motivo}
                onChange={handleChange}
            />
            {showError && (
                <Text className="text-red-500 text-sm mt-1">El motivo no puede estar vacío</Text>
            )}
            <div className="w-full flex justify-end mt-5">
                <Button
                    text="Guardar"
                    onClick={handleSend}
                    className="text-base-700 hover:bg-base-500 hover:text-base-300"
                />
            </div>
        </Modal>
    );
};

export default ModalMotivo;
