const formatLocalDate = (date: Date, isFinal = false) => {
    const formattedDate = new Date(date);

    if (isFinal) {
        formattedDate.setHours(23, 59, 59, 999);
    }

    const pad = (value: number) => String(value).padStart(2, '0');

    return (
        `${formattedDate.getFullYear()}-` +
        `${pad(formattedDate.getMonth() + 1)}-` +
        `${pad(formattedDate.getDate())}T` +
        `${pad(formattedDate.getHours())}:` +
        `${pad(formattedDate.getMinutes())}:` +
        `${pad(formattedDate.getSeconds())}`
    );
};

export default formatLocalDate;
