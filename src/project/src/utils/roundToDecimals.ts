const roundToDecimals = (value: string, decimals: number): string => {
    if (value.trim() === '' || Number.isNaN(Number(value))) return value;

    const rounded = Number(`${Math.round(Number(`${value}e${decimals}`))}e-${decimals}`);
    return rounded.toFixed(decimals);
};

export default roundToDecimals;
