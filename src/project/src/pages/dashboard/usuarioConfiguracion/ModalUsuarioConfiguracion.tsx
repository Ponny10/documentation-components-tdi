import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { FormUsuarioConfiguracion } from './FormUsuarioConfiguracion';
import type { _ModalUsuarioConfiguracion } from 'models/general/usuarioConfiguracion';

export const ModalUsuarioConfiguracion = ({
    catalog,
    isOpenModal,
    onClosedModal,
}: _ModalUsuarioConfiguracion) => {
    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => onClosedModal()}
            sizeWidthModal={960}
            sizeHeightModal={200}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text="Editar Permisos"
            />
            <Divider className="mt-3 mb-3" />
            <FormUsuarioConfiguracion onClose={onClosedModal} catalog={catalog} />
        </Modal>
    );
};
