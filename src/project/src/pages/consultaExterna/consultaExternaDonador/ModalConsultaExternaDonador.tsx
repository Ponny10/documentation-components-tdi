import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { DetalleConsultaExternaDonador } from './DetalleConsultaExternaDonador';
import type { _ModalConsultaExternaDonador } from 'models/consultaExterna/consultaExternaDonador';

export const ModalConsultaExternaDonador = ({
    catalog,
    isOpenModal,
    onClosedModal,
}: _ModalConsultaExternaDonador) => (
    <Modal isOpen={isOpenModal} onClose={onClosedModal} sizeWidthModal={1080}>
        <Text className="text-center text-base-700 font-medium text-xl" custom>
            Detalle de donador
        </Text>
        <Divider className="mt-2 mb-2" />
        <div className="max-h-[70vh] overflow-y-auto pr-2">
            <DetalleConsultaExternaDonador donador={catalog} />
            <div className="flex justify-end mt-2">
                <Button
                    className="text-base-700 cursor-pointer"
                    onClick={onClosedModal}
                    text="Cerrar"
                />
            </div>
        </div>
    </Modal>
);
