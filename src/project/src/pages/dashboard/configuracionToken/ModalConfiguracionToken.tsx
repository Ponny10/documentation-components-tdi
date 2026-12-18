import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalConfiguracionToken } from 'models/general/configuracionToken';
import { FormConfiguracionToken } from './FormConfiguracionToken';

const ModalConfiguracionToken = ({
    catalog,
    isOpenModal,
    onClosedModal,
}: _ModalConfiguracionToken) => {
    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => {
                onClosedModal();
                return;
            }}
            sizeWidthModal={960}>
            <Text className="text-center text-base-700 font-medium text-2xl" custom>
                Editar configuración token
            </Text>
            <Divider className="mt-3 mb-3" />
            <FormConfiguracionToken catalog={catalog} onClose={onClosedModal} />
        </Modal>
    );
};

export default ModalConfiguracionToken;
