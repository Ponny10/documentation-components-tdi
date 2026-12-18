import type { Ref } from 'react';
import type { MaskOptions } from '@react-input/mask';

export type _MaskType =
    | 'phone'
    | 'card'
    | 'codigoPostal'
    | 'money'
    | 'agregadoMedico'
    | 'nss'
    | 'presion_arterial'
    | 'nombrePersona';
type _MaskMode = 'hook' | 'component';
export type _TextTransform = 'uppercase' | 'lowercase' | 'capitalize' | 'none';

export type _InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    checked?: boolean;
    className?: string;
    customMask?: MaskOptions;
    error?: string;
    label?: string;
    leftIcon?: React.ReactNode;
    /** @deprecated Both modes now use the same stable native input with useMask. */
    maskMode?: _MaskMode;
    maskType?: _MaskType;
    name?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onEnterNext?: () => void;
    ref?: Ref<HTMLInputElement | null>;
    rightIcon?: React.ReactNode;
    styles?: React.CSSProperties;
    success?: boolean;
    textTransform?: _TextTransform;
    value?: string | number;
    onLabelChange?: (value: string) => void;
    editableLabel?: boolean;
    reserveErrorSpace?: boolean;
    errorDisplay?: 'text' | 'tooltip';
};
