import { FormConsultaExternaPaciente } from './FormConsultaExternaPaciente';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalConsultaExternaPaciente } from 'models/consultaExterna/consultaExternaPaciente';

export const ModalConsultaExternaPaciente = ({
    catalog,
    isOpenModal,
    onClosedModal,
}: _ModalConsultaExternaPaciente) => {
    return (
        <Modal isOpen={isOpenModal} onClose={onClosedModal} sizeWidthModal={1080}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text="Detalle de paciente"
            />
            <Divider className="mt-2 mb-2" />
            <div className="max-h-[70vh] overflow-y-auto pr-2">
                <FormConsultaExternaPaciente catalog={catalog} onClose={onClosedModal} />
            </div>
        </Modal>
    );
};
