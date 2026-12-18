export function base64ToBlob(base64: string, mimeType = 'application/octet-stream'): Blob {
    const encodedData = base64.includes(',') ? base64.slice(base64.indexOf(',') + 1) : base64;
    const byteCharacters = atob(encodedData);

    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);

    return new Blob([byteArray], {
        type: mimeType,
    });
}
