import { actions } from 'store/slices';
import type { AppDispatch } from 'store/index';
import environment from 'environment/index';

export type _PrintLabelType = 'ingreso' | 'donador' | 'solicitud';

type _PrintConfig = {
    endpoint: string;
    bodyKey: string;
    loadingMessage: string;
    errorMessage: string;
};

type _ReprintConfig = {
    reportsPath: string;
    loadingMessage: string;
    errorMessage: string;
};

export type _PrintReportOption = {
    reporte: string;
    label: string;
};

export type _ReprintReportPayload = {
    reporte: string;
};

const PRINT_API_URL = environment.printApiUrl.replace(/\/$/, '');

const PRINT_TIMEOUT_MS = 60000;
const PRINT_MIN_VISIBLE_MS = 4000;

const activePrints = new Set<string>();

const wait = (milliseconds: number) =>
    new Promise<void>((resolve) => {
        window.setTimeout(resolve, milliseconds);
    });

const waitMinimumVisible = async (startedAt: number) => {
    const elapsed = Date.now() - startedAt;
    const remaining = PRINT_MIN_VISIBLE_MS - elapsed;

    if (remaining > 0) {
        await wait(remaining);
    }
};

const setPrintSuccessToast = (dispatch: AppDispatch, toastId: number) => {
    dispatch(
        actions.general.setToast({
            description: 'La solicitud de impresion finalizo.',
            id: toastId,
            icon: 'printer',
            loading: false,
            message: 'Etiquetas enviadas a impresion.',
            persistent: true,
            placement: 'bottom-right',
            title: 'Etiquetas enviadas a impresion',
            type: 'custom',
        }),
    );
};

const printConfigs: Record<_PrintLabelType, _PrintConfig> = {
    ingreso: {
        endpoint: '/api/imprimir/etiquetasingreso',
        bodyKey: 'ingresoid',
        loadingMessage: 'Imprimiendo etiquetas de ingreso en segundo plano...',
        errorMessage: 'No se pudieron imprimir las etiquetas de ingreso.',
    },
    donador: {
        endpoint: '/api/imprimir/etiquetasdonador/',
        bodyKey: 'bolsaid',
        loadingMessage: 'Imprimiendo etiquetas de donador en segundo plano...',
        errorMessage: 'No se pudieron imprimir las etiquetas de donador.',
    },
    solicitud: {
        endpoint: '/api/imprimir/etiquetassolicitud',
        bodyKey: 'solicitudid',
        loadingMessage: 'Imprimiendo etiquetas de solicitud en segundo plano...',
        errorMessage: 'No se pudieron imprimir las etiquetas de solicitud de transfusion.',
    },
};

const reprintConfigs: Record<_PrintLabelType, _ReprintConfig> = {
    ingreso: {
        reportsPath: '/api/imprimir/etiquetasingreso/listar',
        loadingMessage: 'Reimprimiendo etiquetas de ingreso en segundo plano...',
        errorMessage: 'No se pudieron reimprimir las etiquetas de ingreso.',
    },
    donador: {
        reportsPath: '/api/imprimir/etiquetasdonador/listar/',
        loadingMessage: 'Reimprimiendo etiquetas de donador en segundo plano...',
        errorMessage: 'No se pudieron reimprimir las etiquetas de donador.',
    },
    solicitud: {
        reportsPath: '/etiquetas/solicitud',
        loadingMessage: 'Reimprimiendo etiquetas de solicitud en segundo plano...',
        errorMessage: 'No se pudieron reimprimir las etiquetas de solicitud.',
    },
};

const getReportItems = (payload: unknown): unknown[] => {
    if (Array.isArray(payload)) return payload;

    if (!payload || typeof payload !== 'object') return [];

    const record = payload as Record<string, unknown>;
    const collectionKeys = ['reportes', 'reports', 'results', 'data', 'items'];

    for (const key of collectionKeys) {
        const value = record[key];
        if (Array.isArray(value)) return value;
    }

    return [];
};

const getReportName = (item: unknown) => {
    if (typeof item === 'string') return item.trim();

    if (!item || typeof item !== 'object') return '';

    const record = item as Record<string, unknown>;
    const value =
        record.reporte ??
        record.nombre ??
        record.name ??
        record.archivo ??
        record.fileName ??
        record.filename;

    return typeof value === 'string' ? value.trim() : '';
};

const normalizeReportOptions = (payload: unknown): _PrintReportOption[] => {
    const reports = getReportItems(payload)
        .map((item) => getReportName(item))
        .filter(Boolean);

    return Array.from(new Set(reports)).map((reporte) => ({
        reporte,
        label: reporte,
    }));
};

export const getNumericId = (source: unknown, keys: string[]) => {
    if (!source || typeof source !== 'object') return null;

    for (const key of keys) {
        const value = key.split('.').reduce<unknown>((current, segment) => {
            if (!current || typeof current !== 'object') return undefined;
            return (current as Record<string, unknown>)[segment];
        }, source);

        const numericValue = Number(value);
        if (Number.isFinite(numericValue) && numericValue > 0) {
            return numericValue;
        }
    }

    return null;
};

export const getAvailablePrintReports = async (type: _PrintLabelType, id?: number) => {
    const config = reprintConfigs[type];
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), PRINT_TIMEOUT_MS);


    console.log('PRINT ID = ', id);

    try {
        const response = await fetch(`${PRINT_API_URL}${type === 'donador' ? config.reportsPath + id : config.reportsPath}`, {
            method: 'GET',
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(`Print API error: ${response.status}`);
        }

        const payload = (await response.json()) as unknown;
        return normalizeReportOptions(payload);
    } finally {
        window.clearTimeout(timeout);
    }
};

export const getPrintLabelMessages = (type: _PrintLabelType) => {
    const config = printConfigs[type];
    return {
        loadingMessage: config.loadingMessage,
        errorMessage: config.errorMessage,
    };
};

export const postPrintLabels = async (type: _PrintLabelType, id: number) => {
    const config = printConfigs[type];
    const activePrintKey = `${type}-${id}`;

    if (activePrints.has(activePrintKey)) return;
    activePrints.add(activePrintKey);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), PRINT_TIMEOUT_MS);

    try {
        const response = await fetch(`${PRINT_API_URL}${config.endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ [config.bodyKey]: id }),
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(`Print API error: ${response.status}`);
        }
    } finally {
        window.clearTimeout(timeout);
        activePrints.delete(activePrintKey);
    }
};

export const postReprintLabels = async (
    type: _PrintLabelType,
    reportes: _ReprintReportPayload[],
    id?: number,
) => {
    if (reportes.length === 0) return;

    const activePrintKey = `reprint-${type}-${id ?? ''}-${reportes
        .map((item) => `${item.reporte}`)
        .join('|')}`;

    if (activePrints.has(activePrintKey)) return;
    activePrints.add(activePrintKey);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), PRINT_TIMEOUT_MS);

    try {
        let endpoint = '/api/imprimir';
        let body: any = {};
        switch (type) {
            case 'ingreso':
                body = {
                    ingresoid: id,
                    reportes: reportes.map(({ reporte }) => reporte),
                }
                endpoint = '/api/imprimir/etiquetasingreso/reimprimir';
                break;
            case 'donador':
                body = {
                    bolsaid: id,
                    reportes: reportes.map(({ reporte }) => reporte),
                }
                endpoint = '/api/imprimir/etiquetasdonador/reimprimir';
                break;
            default:
                body = {
                    reportes,
                }
                break;
        }

        const response = await fetch(`${PRINT_API_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(`Print API error: ${response.status}`);
        }
    } finally {
        window.clearTimeout(timeout);
        activePrints.delete(activePrintKey);
    }
};

export const printLabelsInBackground = (
    dispatch: AppDispatch,
    type: _PrintLabelType,
    id: number | null,
) => {
    if (!id) return;

    const config = printConfigs[type];
    const startedAt = Date.now();
    const toastId = startedAt;

    dispatch(
        actions.general.setToast({
            description: config.loadingMessage,
            id: toastId,
            icon: 'printer',
            loading: true,
            message: config.loadingMessage,
            persistent: true,
            placement: 'bottom-right',
            title: 'Imprimiendo etiquetas',
            type: 'custom',
        }),
    );

    void (async () => {
        try {
            await postPrintLabels(type, id);
            await waitMinimumVisible(startedAt);
            setPrintSuccessToast(dispatch, toastId);
        } catch {
            await waitMinimumVisible(startedAt);
            dispatch(actions.general.removeToast(toastId));
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: config.errorMessage,
                    type: 'error',
                }),
            );
        }
    })();
};

export const reprintLabelsInBackground = (
    dispatch: AppDispatch,
    type: _PrintLabelType,
    reportes: _ReprintReportPayload[],
    id?: number,
) => {
    if (reportes.length === 0) return;

    const config = reprintConfigs[type];
    const startedAt = Date.now();
    const toastId = startedAt;

    dispatch(
        actions.general.setToast({
            description: config.loadingMessage,
            id: toastId,
            icon: 'printer',
            loading: true,
            message: config.loadingMessage,
            persistent: true,
            placement: 'bottom-right',
            title: 'Imprimiendo etiquetas',
            type: 'custom',
        }),
    );

    void (async () => {
        try {
            await postReprintLabels(type, reportes, id);
            await waitMinimumVisible(startedAt);
            setPrintSuccessToast(dispatch, toastId);
        } catch {
            await waitMinimumVisible(startedAt);
            dispatch(actions.general.removeToast(toastId));
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: config.errorMessage,
                    type: 'error',
                }),
            );
        }
    })();
};
