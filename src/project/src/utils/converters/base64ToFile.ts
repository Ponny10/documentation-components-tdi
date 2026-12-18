export function base64ToFile(base64: string, filename: string) {
    const cleanBase64 = base64.includes(',') ? base64.split(',')[1] : base64;

    const byteCharacters = atob(cleanBase64);

    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);

    return new File([byteArray], filename, {
        type: 'application/octet-stream',
    });
}
