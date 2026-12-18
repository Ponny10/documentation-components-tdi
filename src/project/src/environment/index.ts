type _RuntimeSettings = {
    url: string;
    urlLocal: string;
    printApiUrl: string;
    unidadMedicaClave: string;
};

const environment: _RuntimeSettings = {
    url: '',
    urlLocal: '',
    printApiUrl: '',
    unidadMedicaClave: '',
};

export const loadEnvironment = async () => {
    const response = await fetch(`${import.meta.env.BASE_URL}appsettings.json`, {
        cache: 'no-store',
    });
    if (!response.ok) throw new Error('No se pudo cargar appsettings.json');

    const { Settings } = (await response.json()) as { Settings?: Partial<_RuntimeSettings> };
    if (!Settings?.url || !Settings.urlLocal || !Settings.printApiUrl) {
        throw new Error('appsettings.json no contiene todas las URL requeridas');
    }

    Object.assign(environment, Settings, {
        unidadMedicaClave:
            typeof Settings.unidadMedicaClave === 'string' ? Settings.unidadMedicaClave.trim() : '',
    });
};

export default environment;
