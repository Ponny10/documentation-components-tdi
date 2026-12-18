import type { _ButtonSize, _TypeButton } from '../../models/components/button';

export const variantButtonMap: Record<_TypeButton, string> = {
    // ── Jerarquía (de mayor a menor importancia) ──
    primary: [
        'bg-base-600 text-white border border-base-600 shadow-sm',
        'hover:bg-base-700 hover:border-base-700 active:bg-base-800',
    ].join(' '),
    secondary: [
        'bg-base-150 text-base-700 border border-base-250',
        'hover:bg-base-200 hover:border-base-300 active:bg-base-250',
    ].join(' '),
    tertiary: [
        'bg-white text-base-700 border border-base-300',
        'hover:bg-base-50 hover:border-base-400 active:bg-base-100',
    ].join(' '),
    ghost: [
        'bg-transparent text-base-600 border border-transparent',
        'hover:bg-base-100 hover:text-base-700 active:bg-base-150',
    ].join(' '),

    // ── Destructivas ──
    danger: 'bg-error text-error-content hover:bg-error-hover border border-error shadow-sm',
    dangerSoft: [
        'bg-error/10 text-error border border-error/30',
        'hover:bg-error/20 active:bg-error/25',
    ].join(' '),

    // ── Semánticas (sin cambios) ──
    success: 'bg-success text-success-content hover:bg-success-hover border border-success',
    warning: 'bg-warning text-warning-content hover:bg-warning-hover border border-warning',
    info: 'bg-info text-info-content hover:bg-info-hover border border-info',

    // ── Alias legacy: no rompen pantallas existentes ──
    error: 'bg-error text-error-content hover:bg-error-hover border border-error',
    outline: 'bg-white text-base-700 border border-base-300 hover:bg-base-50',
    base: 'bg-base-50 text-base-700 hover:bg-base-100 border border-base-200',
    accent: 'bg-accent text-accent-content hover:bg-accent-hover border border-accent',
    neutral: 'bg-neutral text-neutral-content hover:bg-neutral-hover border border-neutral',
    switch: 'text-base-700 border border-base-300',
    custom: '',
};

export const sizeButtonMap: Record<_ButtonSize, string> = {
    sm: 'h-8 px-3 py-0.5 text-xs',
    md: 'h-10 px-4 py-1 text-sm',
    lg: 'h-12 px-6 py-2 text-base',
};

export function getButtonClass(type: _TypeButton, size: _ButtonSize = 'md'): string {
    return [
        'flex justify-center items-center transition-all duration-150 rounded active:scale-98',
        sizeButtonMap[size],
        variantButtonMap[type],
    ].join(' ');
}
