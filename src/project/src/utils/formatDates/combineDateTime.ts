export const combineDateTime = (fecha: Date, hora: Date) => {
    const combined = new Date(fecha);
    combined.setHours(hora.getHours());
    combined.setMinutes(hora.getMinutes());
    combined.setSeconds(hora.getSeconds());
    combined.setMilliseconds(hora.getMilliseconds());
    return combined;
};
