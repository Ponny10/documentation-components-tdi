import { FormConfiguracion } from './FormConfiguracion';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalConfiguracion } from 'models/administracion/catalogos/configuracion';

export const ModalConfiguracion = ({
    catalog,
    isOpenModal,
    onClosedModal,
}: _ModalConfiguracion) => {
    return (
        <Modal isOpen={isOpenModal} onClose={onClosedModal} sizeWidthModal={960}>
            <Text className="text-center text-base-700 font-medium text-xl" custom>
                Configuración del sistema
            </Text>
            <Divider className="mt-3 mb-3" />
            <FormConfiguracion catalog={catalog} onClose={onClosedModal} />
        </Modal>
    );
};
