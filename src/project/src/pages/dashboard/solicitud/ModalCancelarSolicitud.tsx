import { useEffect } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { cancelacionSolicitudSchema, type _CancelacionSolicitudSchema } from './schema';
import { FormField } from 'components/Form/FormField';
import { getMotivoCancelacion, isSolicitudCancelada } from './helpers';
import { TextArea } from 'components/TextArea';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _SolicitudRow } from 'models/dashboard/solicitud';

type _ModalCancelarSolicitudProps = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (motivoCancelacion: string) => void;
    saving: boolean;
    solicitud: _SolicitudRow | null;
};

export const ModalCancelarSolicitud = ({
    isOpen,
    onClose,
    onSubmit,
    saving,
    solicitud,
}: _ModalCancelarSolicitudProps) => {
    const canceled = isSolicitudCancelada(solicitud?.estatus);
    const methods = useForm<_CancelacionSolicitudSchema>({
        resolver: zodResolver(cancelacionSolicitudSchema),
        defaultValues: { motivoCancelacion: '' },
    });

    useEffect(() => {
        methods.reset({ motivoCancelacion: canceled ? getMotivoCancelacion(solicitud) : '' });
    }, [canceled, isOpen, methods, solicitud]);

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={720}>
            <Text
                text={canceled ? 'Motivo de cancelación' : 'Cancelar solicitud'}
                custom
                className="text-2xl text-base-700 font-semibold text-center"
            />
            <Divider className='mt-2 mb-2' />
            <Form
                methods={methods}
                onSubmit={({ motivoCancelacion }) => onSubmit(motivoCancelacion)}
                className="gap-2">
                <Input
                    name="folioCancelacion"
                    label="Folio"
                    value={solicitud?.folio ?? ''}
                    disabled
                />
                <FormField
                    component={TextArea}
                    disabled={canceled}
                    label="Motivo de cancelación"
                    name="motivoCancelacion"
                    placeholder={
                        canceled ? 'Sin motivo registrado' : 'Escribe el motivo de cancelación'
                    }
                />
                <div className="flex justify-end gap-2">
                    <Button text="Cerrar" typeButton="base" onClick={onClose} />
                    {!canceled && (
                        <Button
                            disabled={saving}
                            text={saving ? 'Cancelando...' : 'Confirmar cancelación'}
                            type="submit"
                            typeButton="base"
                        />
                    )}
                </div>
            </Form>
        </Modal>
    );
};
