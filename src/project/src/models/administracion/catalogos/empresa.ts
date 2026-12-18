export type _EmpresaConfiguracion = {
    empresaId: number;
    nombreComercial: string;
    razonSocial: string;
    calle: string | null;
    noExterior: string | null;
    noInterior: string | null;
    colonia: string | null;
    paisFk: number;
    pais: string;
    estadoFk: number;
    estado: string;
    municipioFk: number;
    municipio: string;
    codigoPostal: string | null;
    telefono: string | null;
    rfc: string | null;
    jefeServicioFk: number;
    jefeServicio: string;
    delegacionFk: number;
    delegacion: string;
    servicioFk: number;
    servicio: string;
    unidadMedicaFk: number;
    unidadMedica: string;
    claveUnidadMedica: string;
    tipoBancoSangreFk: number;
    tipoBancoSangre: string;
    claveAplicacion: string;
    clavePresupuestal: string;
    contrato: string;
    version: string | null;
    instalacionIsbt: number | null;
    puestoSangrado: boolean;
    edadMinPaciente: number | null;
    edadMaxPaciente: number;
    edadMinDonador: number;
    edadMaxDonador: number;
    imagen: string | null;
};

export type _EmpresaConfiguracionRequest = Omit<
    _EmpresaConfiguracion,
    | 'empresaId'
    | 'pais'
    | 'estado'
    | 'municipio'
    | 'jefeServicio'
    | 'delegacion'
    | 'servicio'
    | 'unidadMedica'
    | 'claveUnidadMedica'
    | 'tipoBancoSangre'
    | 'imagen'
> & {
    imagenBase64: string | null;
};

export type _EmpresaConfiguracionState = {
    combos: {
        delegaciones: _ItemCatalog[];
        estados: _ItemCatalog[];
        jefesServicio: _ItemCatalog[];
        municipios: _ItemCatalog[];
        paises: _ItemCatalog[];
        servicios: _ItemCatalog[];
        tiposBancoSangre: _ItemCatalog[];
        unidadesMedicas: _ItemCatalog[];
    };
    data: _EmpresaConfiguracion | null;
    loading: boolean;
};
