import type { TextareaHTMLAttributes } from 'react';

export type _TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    error?: string;
    errorDisplay?: 'text' | 'tooltip';
};
