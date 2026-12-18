import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { FormPerfilUsuario } from './FormChangePassword';

type ModalPerfilUsuarioProps = {
    isOpenModal: boolean;
    onCloseModal: () => void;
};

export const ModalPerfilUsuario = ({ isOpenModal, onCloseModal }: ModalPerfilUsuarioProps) => {
    return (
        <Modal isOpen={isOpenModal} onClose={onCloseModal} sizeWidthModal={560}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text="Cambiar contraseña"
            />

            <Divider className="mt-3 mb-3" />

            <FormPerfilUsuario onClose={onCloseModal} />
        </Modal>
    );
};
