import type { _TextTransform } from '../../models/components/input';

const transformationMap: Record<_TextTransform, string> = {
    capitalize: 'capitalize',
    none: '',
    uppercase: 'uppercase',
    lowercase: 'lowercase',
};

export const getTextTransformClass = (textTransform: _TextTransform) =>
    transformationMap[textTransform];
