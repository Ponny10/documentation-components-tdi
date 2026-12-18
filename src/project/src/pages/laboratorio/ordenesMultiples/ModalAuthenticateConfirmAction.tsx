import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { FormField } from 'components/Form/FormField';
import { TextArea } from 'components/TextArea';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import {
    schemaAuthenticateConfirmAction,
    type _SchemaAuthenticateConfirmAction,
} from './schemaAuthenticateConfirmAction';

type _ModalAuthenticateConfirmAction = {
    onClose: () => void;
    onConfirm: (password: string, reason?: string) => void;
    title: string;
    description: string;
    isOpen: boolean;
    isReasonVisible?: boolean;
    loading?: boolean;
};

export const ModalAuthenticateConfirmAction = ({
    onClose,
    onConfirm,
    title,
    description,
    isReasonVisible = false,
    isOpen,
    loading,
}: _ModalAuthenticateConfirmAction) => {
    const methods = useForm<_SchemaAuthenticateConfirmAction>({
        resolver: zodResolver(schemaAuthenticateConfirmAction(isReasonVisible)),
        defaultValues: {
            motivoCancelacion: '',
            password: '',
        },
    });

    const isLoading = Boolean(loading);

    const handleClose = () => {
        if (isLoading) return;
        onClose();
        methods.reset();
    };

    const handleConfirm = (data: _SchemaAuthenticateConfirmAction) => {
        if (isLoading) return;

        onConfirm(data.password, isReasonVisible ? data.motivoCancelacion : undefined);
        methods.reset();
        if (loading === undefined) onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} sizeWidthModal={560}>
            <Form methods={methods} onSubmit={handleConfirm}>
                <Text
                    className="text-center text-base-700 font-medium text-xl"
                    custom
                    text={title}
                />
                <Divider className="mt-3 mb-3" />
                <Text className="text-base-700 text-sm" custom>
                    {description}
                </Text>
                <FormField
                    autoComplete="off"
                    component={Input}
                    label="Contraseña"
                    name="password"
                    placeholder="Contraseña"
                    type="password"
                    errorDisplay="tooltip"
                />
                {isReasonVisible && (
                    <FormField
                        component={TextArea}
                        label="Motivo de cancelación"
                        name="motivoCancelacion"
                        errorDisplay="tooltip"
                    />
                )}
                <div className="flex justify-center flex-row flex-wrap mt-2 gap-x-4">
                    <Button
                        text="Cancelar"
                        onClick={handleClose}
                        disabled={loading}
                        typeButton="tertiary"
                    />
                    <Button text="Confirmar" type="submit" loading={loading} typeButton="primary" />
                </div>
            </Form>
        </Modal>
    );
};
