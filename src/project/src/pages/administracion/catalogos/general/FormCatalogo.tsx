import { useDispatch, useSelector } from 'react-redux';
import { useForm, type DefaultValues, type FieldValues, type UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ZodType } from 'zod';

import { actions } from 'store/slices';
import { useEffect, useRef } from 'react';
import Button from 'components/Button';
import Form from 'components/Form';
import type { RootState } from 'store/index';

type _FormCatalogoProps<
    TFieldValues extends FieldValues,
    TTransformed extends FieldValues = TFieldValues,
> = {
    children?:
        | React.ReactNode
        | ((methods: UseFormReturn<TFieldValues, any, TTransformed>) => React.ReactNode);
    closeClassName?: string;
    closeLabel?: string;
    defaultValues?: DefaultValues<TFieldValues>;
    isEditing?: boolean;
    onAdd?: (data: TTransformed) => void;
    onClose?: () => void;
    onUpdate?: (data: TTransformed) => void;
    schema: ZodType<TTransformed, TFieldValues>;
    submitLabel?: string;
    loading?: boolean;
};

export const FormCatalogo = <
    TFieldValues extends FieldValues,
    TTransformed extends FieldValues = TFieldValues,
>({
    onClose,
    schema,
    defaultValues,
    onAdd,
    onUpdate,
    isEditing,
    children,
    closeClassName = 'min-w-28',
    submitLabel = 'Guardar',
    closeLabel = 'Cancelar',
    loading = false,
}: _FormCatalogoProps<TFieldValues, TTransformed>) => {
    const dispatch = useDispatch();
    const hasSubmitted = useRef(false);

    const catalogStatus = useSelector((state: RootState) => state.general.catalogStatus);

    useEffect(() => {
        return () => {
            dispatch(actions.general.setCatalogStatus('idle'));
        };
    }, [dispatch]);

    useEffect(() => {
        if (catalogStatus === 'success') {
            if (hasSubmitted.current) {
                hasSubmitted.current = false;
                onClose?.();
            }
            dispatch(actions.general.setCatalogStatus('idle'));
        }
    }, [catalogStatus, dispatch, onClose]);

    const methods = useForm<TFieldValues, any, TTransformed>({
        resolver: zodResolver(schema),
        defaultValues,
    });

    const onSubmit = (data: TTransformed) => {
        hasSubmitted.current = true;
        if (isEditing) onUpdate?.(data);
        else onAdd?.(data);
    };

    return (
        <Form<TFieldValues, TTransformed>
            methods={methods}
            onSubmit={onSubmit}
            className="flex flex-col h-full">
            <div className="space-y-2">
                {typeof children === 'function' ? children(methods) : children}
            </div>

            <div className="mt-auto flex justify-end gap-2">
                <Button
                    text={closeLabel || 'Cancelar'}
                    onClick={onClose}
                    className={closeClassName}
                    disabled={loading}
                    typeButton="tertiary"
                />
                {(onAdd || onUpdate) && (
                    <Button
                        text={submitLabel}
                        type="submit"
                        className="min-w-28"
                        loading={loading}
                        typeButton="primary"
                    />
                )}
            </div>
        </Form>
    );
};
