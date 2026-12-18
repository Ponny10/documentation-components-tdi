import type { MaskOptions } from '@react-input/mask';

import type { _MaskType } from '../../models/components/input';
import { caracterNombrePersona, maxNombrePersona } from '../../utils/validations/nombrePersona';

export const DATE_MASK: MaskOptions = {
    mask: '__/__/____',
    replacement: { _: /\d/ },
};

export const DATE_TIME_MASK: MaskOptions = {
    ...DATE_MASK,
    mask: '__/__/____ __:__',
};

export const MASKS: Record<_MaskType, MaskOptions> = {
    nombrePersona: {
        mask: '_'.repeat(maxNombrePersona),
        replacement: { _: caracterNombrePersona },
        track: ({ inputType, data }) =>
            inputType === 'insert'
                ? [...data.normalize()]
                      .filter((char) => caracterNombrePersona.test(char))
                      .join('')
                      .toUpperCase()
                : undefined,
    },
    phone: {
        mask: '__________',
        replacement: { _: /\d/ },
    },
    card: {
        mask: '____ ____ ____ ____',
        replacement: { _: /\d/ },
        showMask: true,
    },
    codigoPostal: {
        mask: '_____',
        replacement: { _: /\d/ },
    },
    money: {
        mask: '$___.__',
        replacement: { _: /\d/ },
    },
    agregadoMedico: {
        mask: '_S____LL',
        replacement: {
            _: /\d/,
            S: /[MFmf]/,
            L: /[A-Za-z]/,
        },
    },
    nss: {
        mask: '__________',
        replacement: {
            _: /\d/,
        },
    },
    presion_arterial: {
        mask: '___/___',
        replacement: {
            _: /\d/,
        },
    },
};
