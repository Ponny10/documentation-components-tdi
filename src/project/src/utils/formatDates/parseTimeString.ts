export const parseTimeString = (time: string | Date | undefined): Date => {
    if (!time) return new Date();
    if (time instanceof Date) return time;

    const [hours, minutes, seconds] = time.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, seconds ?? 0, 0);
    return date;
};
