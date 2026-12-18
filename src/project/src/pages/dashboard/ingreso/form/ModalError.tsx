import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalError } from 'models/dashboard/ingreso/FormIngreso';

type _ModalErrorProps = {
    modalError: _ModalError;
    titleModal: string;
    onCloseModal: () => void;
};

export const ModalError = ({
    modalError: { messageError, showModalError },
    onCloseModal,
    titleModal,
}: _ModalErrorProps) => {
    return (
        <Modal isOpen={showModalError} onClose={onCloseModal}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={titleModal}
            />
            <Divider className="mt-3 mb-3" />
            <Text
                className="text-center text-base-700 text-sm"
                custom
                text={messageError ?? ''}
                textAlign="center"
            />
        </Modal>
    );
};
