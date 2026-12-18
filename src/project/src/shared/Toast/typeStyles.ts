import type { _ToastType } from 'models/components/toast';

export const taypeStyles: Record<_ToastType, string> = {
    custom: '',
    error: 'bg-red-100 text-red-900 border-red-300',
    info: 'bg-blue-100 text-blue-900 border-blue-300',
    success: 'bg-green-100 text-green-900 border-green-300',
    warning: 'bg-yellow-100 text-yellow-900 border-yellow-300',
};
