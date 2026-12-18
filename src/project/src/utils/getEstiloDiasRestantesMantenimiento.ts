export const getEstiloDiasRestantesMantenimiento = (dias: number) => {
    if (dias <= 0) return { backgroundColor: 'var(--color-red-700)', color: 'white' };
    if (dias <= 7)
        return { backgroundColor: 'var(--color-warning)', color: 'var(--color-base-950)' };
    return { backgroundColor: 'var(--color-base-100)', color: 'var(--color-base-700)' };
};
