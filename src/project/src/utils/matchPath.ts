export const matchPath = (
    pathPattern: string,
    realPath: string,
): { match: boolean; params: Record<string, string> } => {
    const patternParts = pathPattern.split('/');
    const realParts = realPath.split('/');

    if (patternParts.length !== realParts.length) {
        return { match: false, params: {} };
    }

    const params: Record<string, string> = {};
    for (let i = 0; i < patternParts.length; i++) {
        const patternPart = patternParts[i];
        const realPart = realParts[i];

        if (patternPart.startsWith(':')) {
            const paramName = patternPart.slice(1);
            params[paramName] = realPart;
        } else if (patternPart !== realPart) {
            return { match: false, params: {} };
        }
    }

    return { match: true, params };
};
