export type _IngresoExternoDetalle = {
    ingresoExternoDetalleId: number;
    ingresoExternoFk: number;
    ingresoExterno: string;
    unidadMedicaOrigenFk: number;
    unidadMedicaOrigen: string;
    bolsaFk: number;
    ingresoFk: number;
    bolsaClaveOrigen: string;
    ingresoClaveOrigen: string;
    unidad: string;
    ingreso: string;
    nombre?: string | null;
    apPaterno?: string | null;
    apMaterno?: string | null;
    grupoSanguineoFk: number;
    grupoSanguineo: string;
    grupoRhFk: number;
    grupoRh: string;
    sexoFk?: number | null;
    sexo?: string | null;
    tipoExtraccionFk?: number | null;
    tipoExtraccion?: string | null;
    tipoDonacionFk?: number | null;
    tipoDonacion?: string | null;
    anticoagulanteFk?: number | null;
    anticoagulante?: string | null;
    du?: number | null;
    fechaExt: string;
    fechaNacimiento?: string | null;
    hb?: string | null;
    hto?: string | null;
    leu?: string | null;
    plt?: string | null;
    idee?: string | null;
    pacienteFk?: number | null;
    paciente?: string | null;
    activa: boolean;
    usuarioCreoFk: number;
    usuarioCreo: string | null;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string | null;
    fechaModifico: string | null;
};

export type _IngresoExterno = {
    ingresoExternoId: number;
    clave: string;
    envia: string;
    recibe?: string | null;
    unidadMedicaFk: number;
    unidadMedica?: string | null;
    unidadMedicaOrigenFk?: number | null;
    unidadMedicaOrigen?: string | null;
    comentarios?: string | null;
    egresoExternoPSFk: number | null;
    activa: boolean;
    usuarioCreoFk: number;
    usuarioCreo: string | null;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string | null;
    fechaModifico: string | null;
    totalBolsas: number;
    detalles: _IngresoExternoDetalle[];
};

export type _IngresoExternoVisualizarDetalle = {
    ingresoExternoDetalleId: number;
    claveBolsaOrigen: string;
    componenteFk: number;
    ingresoExternoFk: number;
    bolsaFk: number;
    bolsa: string;
    componente: string;
    ingresoExterno: string;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: string | null;
};

export type _IngresoExternoVisualizar = {
    ingresoExternoId: number;
    clave: string;
    nombreEnvia: string;
    unidadMedicaFk: number;
    comentarios: string;
    unidadMedicaOrigenFk: number;
    fechaRecepcion: string;
    unidadMedica: string;
    unidadMedicaOrigen: string;
    detalles: _IngresoExternoVisualizarDetalle[];
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: string | null;
};

export type _IngresoExternoSearchResponse = _ResponseApiData<_IngresoExterno>;

export type _IngresoExternoSearchRequest = {
    busqueda: string;
    page: number;
    pageSize: number;
};

export type _IngresoExternoSaveData = {
    egresoExternoPuestoSangradoClave: string;
    externalUnidadMedicaId: number;
    recibio: string;
    envio: string;
    comentarios: string;
};

export type _IngresoExternoSaveRequest = {
    ingresoExternoId?: number;
    data: _IngresoExternoSaveData;
};

export type _GuardarIngresoExternoRequest = {
    nombreEnvia: string;
    unidadMedicaOrigenFk: number;
    comentarios: string;
    detalles: {
        unidad: string;
        nombre: string;
        primerApellido: string;
        segundoApellido: string;
        sexoFk: number;
        tipoExtraccionFk: number;
        tipoDonacionFk: number;
        anticoagulanteFk: number;
        fechaExtraccion: string;
        idee: string | null;
        pacienteFk: number | null;
        hemograma: {
            hematocrito: number;
            hemoglobina: number;
            leucocitos: number;
            plaquetas: number;
        };
        fechaNacimiento: string;
        grupoSanguineos: {
            grupoSanguineoFk: number;
            grupoRhFk: number;
        };
        fragmentacion: {
            componenteClave: string;
            volumen: number;
        }[];
    }[];
};

export type _GuardarIngresoExternoEncabezado = Omit<_GuardarIngresoExternoRequest, 'detalles'>;

export type _IngresoExternoComponente = {
    clave: string;
    descripcion: string;
    volumenIdeal: number;
    fechaCaducidad: string;
    isCaducado: boolean;
    isAferisis: boolean;
};

export type _IngresoExternoComponentesRequest = {
    fechaExtraccion: string;
};

export type _IngresoExternoComponentesResponse = {
    componentes: _IngresoExternoComponente[];
};

export type _IngresoExternoPaciente = {
    pacienteFk: number;
    nombre: string;
    primerApellido: string;
    segundoApellido: string;
};

export type _FormIngresoExternoProps = {
    componentes?: _IngresoExternoComponente[];
    ingreso?: _IngresoExterno | null;
    isOpen?: boolean;
    onCancel?: () => void;
    onSubmit?: (data: _IngresoExternoSaveData) => void;
    readOnly?: boolean;
};

export type _IngresosExternosState = {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    lastMutation: 'crear' | 'actualizar' | null;
    loading: {
        catalogos: boolean;
        componentes: boolean;
        guardar: boolean;
        mutation: boolean;
        search: boolean;
        visualizar: boolean;
    };
    ingresoExternoManual: _GuardarIngresoExternoRequest;
    ingresoExternoVisualizar: _IngresoExternoVisualizar | null;
    orderColumns: _OrderColumns[];
    pacienteSeleccionado: _IngresoExternoPaciente | null;
    query: _IngresoExternoSearchRequest;
    responseComponentes: _IngresoExternoComponentesResponse;
    response: _IngresoExternoSearchResponse;
};

export type _IngresoExternoLoadingKey = keyof _IngresosExternosState['loading'];

import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _IngresosExternoState } from 'models/dashboard/ingresosExterno';
