export const formatTime = (date: string | Date) =>
    date
        ? new Date(date).toLocaleTimeString('es-MX', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true,
          })
        : '';

export const formatLocalDateToCustomString = (date?: Date): string => {
    const pad = (n: number, len = 2) => n.toString().padStart(len, '0');

    if (!date) return '';

    return (
        date.getFullYear() +
        '-' +
        pad(date.getMonth() + 1) +
        '-' +
        pad(date.getDate()) +
        'T' +
        pad(date.getHours()) +
        ':' +
        pad(date.getMinutes()) +
        ':' +
        pad(date.getSeconds()) +
        '.' +
        pad(Math.floor(date.getMilliseconds() / 10)) // solo 2 dígitos
    );
};
