import { FormSolicitud } from './FormSolicitud';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { ComponentProps } from 'react';

type _ModalSolicitudProps = ComponentProps<typeof FormSolicitud> & {
    isOpen: boolean;
};

export const ModalSolicitud = ({ isOpen, onCancel, ...formProps }: _ModalSolicitudProps) => (
    <Modal isOpen={isOpen} onClose={onCancel} sizeWidthModal={1200}>
        <Text
            text="Agregar solicitud de transfusión"
            custom
            className="text-2xl text-base-700 font-semibold text-center"
        />
        <Divider className="mt-2 mb-2" />
        <div className="flex flex-col gap-2 overflow-auto">
            <FormSolicitud {...formProps} onCancel={onCancel} />
        </div>
    </Modal>
);
