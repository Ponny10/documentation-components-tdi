import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';

import type {
    _Donador,
    _DonadorResponseAPI,
    _FormIngresoState,
    _IngresoResponse,
    _ItemCatalogLocalidad,
    _ItemCatalogMunicipios,
    _ItemCatalogStates,
    _ModalError,
    _Paciente,
    _RequestParamsDonador,
    _IngresoRequest,
} from 'models/dashboard/ingreso/FormIngreso';

const initialState: _FormIngresoState = {
    ingreso: {
        data: {
            ingresoId: 0,
            motivoModificacion: null,
            clave: '',
            externo: false,
            puestoSangrado: false,
            donadorFk: 0,
            donador: '',
            pacienteFk: 0,
            paciente: '',
            parentescoFk: null,
            parentesco: '',
            tipoUsoTerapeuticoFk: 0,
            tipoUsoTerapeutico: '',
            estatusDonadorFk: 0,
            estatusDonador: '',
            motivoRechazoFk: null,
            motivoRechazo: '',
            complemento: null,
            comentarios: null,
            diasRechazo: null,
            turnoFk: null,
            turno: '',
            etiquetasImpresas: false,
            fkUsuarioEnHistoriaClinica: null,
            usuarioEnHistoriaClinica: '',
            fkUsuarioEvaluoHistoriaClinica: null,
            usuarioEvaluoHistoriaClinica: '',
            estatusIngresoFk: 0,
            estatusIngreso: '',
            tipoExtraccionFk: 0,
            tipoExtraccion: '',
            tipoDonacionFk: 0,
            tipoDonacion: '',
            usuarioCreoFk: 0,
            usuarioCreo: '',
            fechaCreo: undefined,
            usuarioModificoFk: 0,
            usuarioModifico: '',
            fechaModifico: undefined,
        },
        usuarioCreoFk: 0,
        usuarioCreo: null,
        fechaCreo: undefined,
        usuarioModificoFk: 0,
        usuarioModifico: null,
        fechaModifico: undefined,
    },
    orderColumnsDonador: [],
    showModalSearchPredonante: false,
    donador: {
        data: {
            info: {
                count: 0,
                currentPage: 1,
                next: '',
                pages: 0,
                pageSize: 10,
                prev: '',
            },
            results: [],
        },
        metadata: {
            vista: {
                id: 0,
                nombre: '',
            },
        },
    },
    donadorSelect: {
        donadorId: 0,
        clave: '',
        idee: '',
        nss: '',
        agregadoMedico: '',
        registroPatronal: '',
        curp: '',
        nombre: '',
        apPaterno: '',
        apMaterno: '',
        tipoDerechoHabienteFk: 0,
        fechaNacimiento: null,
        fechaDefuncion: null,
        grupoSanguineoFk: 0,
        grupoRhfk: 0,
        foto: '',
        huella: '',
        huellaImagen: '',
        identificacion: '',
        sexoFk: 0,
        procedenciaFk: 0,
        convenioFk: 0,
        documentoFk: 0,
        escolaridadFk: 0,
        religionFk: 0,
        ocupacionFk: 0,
        estadoCivilFk: 0,
        unidadMedicaFk: 0,
        paisNacimientoFk: 0,
        estadoNacimientoFk: 0,
        municipioNacimientoFk: 0,
        localidadNacimientoFk: 0,
        pais5añosFk: 0,
        estado5añosFk: 0,
        municipio5añosFk: 0,
        localidad5añosFk: 0,
        paisFk: 0,
        estadoFk: 0,
        municipioFk: 0,
        localidadFk: 0,
        colonia: '',
        calle: '',
        numExt: '',
        numInt: '',
        codigoPostal: '',
        telefono: '',
        celular: '',
        email: '',
        telefonoReferencia: '',
        nombreReferencia: '',
        empresa: '',
        domicilioEmpresa: '',
        telefonoEmpresa: '',
        registradoCsi: false,
        usuarioCreoFk: 0,
        fechaCreo: null,
        usuarioModificoFk: 0,
        fechaModifico: null,
        tipoDonadorFk: 0,
        observaciones: '',
        tipoDerechoHabiente: null,
        grupoSanguineo: null,
        grupoRh: null,
        sexo: null,
        procedencia: null,
        convenio: null,
        ocupacion: null,
        estadoCivil: null,
        unidadMedica: null,
        paisNacimiento: null,
        estadoNacimiento: null,
        municipioNacimiento: null,
        localidadNacimiento: null,
        pais5años: null,
        estado5años: null,
        municipio5años: null,
        localidad5años: null,
        pais: null,
        estado: null,
        municipio: null,
        localidad: null,
        usuarioCreo: null,
        usuarioModifico: null,
    },
    pacienteSelected: null,
    pacienteSimilar: false,
    pacienteSimilarProps: {
        nombre: '',
    },
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    loadingSubmit: false,
    modalError: {
        messageError: null,
        showModalError: false,
    },
};

export const formIngresoSlice = createSlice({
    initialState,
    name: 'formIngreso',
    reducers: {
        getCatalogDependencies: (_state, _action: PayloadAction<string>) => undefined,
        setCatalogDependencies: (state, action: PayloadAction<_CatalogDependencies>) => {
            state.dependenciasCatalogos.context = action.payload.context;
            state.dependenciasCatalogos.dependencies = action.payload.dependencies;
        },
        getCatalogDependenciesValidation: (
            _state,
            _action: PayloadAction<_CatalogValidationRequest>,
        ) => undefined,
        setCatalogDependenciesValidation: (
            state,
            action: PayloadAction<_CatalogValidationResponse>,
        ) => {
            state.dependenciasCatalogosValidation.context = action.payload.context;
            state.dependenciasCatalogosValidation.missingDependencies =
                action.payload.missingDependencies;
        },
        getCatalogs: (_state, _payload: PayloadAction<_CatalogValidationRequest>) => undefined,
        getOrderColumnsDonador: (_state, _payload: PayloadAction<number>) => undefined,
        setOrderColumnsDonador: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumnsDonador = action.payload;
        },
        getValidateDonador: (_state, _payload: PayloadAction<_Donador>) => undefined,
        setModalError: (state, action: PayloadAction<_ModalError>) => {
            state.modalError.messageError = action.payload.messageError;
            state.modalError.showModalError = action.payload.showModalError;
        },
        setShowModalSearchPredonante: (state, action: PayloadAction<boolean>) => {
            state.showModalSearchPredonante = action.payload;
        },
        getSearchDonador: (_state, _action: PayloadAction<_RequestParamsDonador>) => undefined,
        getIngresoById: (_state, _action: PayloadAction<number>) => undefined,
        setIngreso: (_state, _action: PayloadAction<_IngresoRequest>) => undefined,
        setCatalogItem: (
            state: _FormIngresoState,
            action: PayloadAction<_ResponseApi<_FormIngresoState>>,
        ) => {
            if (action.payload.success) {
                return {
                    ...state,
                };
            }
        },
        setEstados: (state: _FormIngresoState, action: PayloadAction<_ItemCatalogStates>) => {
            switch (action.payload.type) {
                case 'Estados5AniosDonador':
                    return {
                        ...state,
                        estados5AniosDonador: action.payload.data,
                    };
                case 'EstadosActualDonador':
                    return {
                        ...state,
                        estadosActualDonador: action.payload.data,
                    };
                case 'EstadosNacimientoDonador':
                    return {
                        ...state,
                        estadosNacimientoDonador: action.payload.data,
                    };
                case 'EstadosPaciente':
                    return {
                        ...state,
                        estadosPaciente: action.payload.data,
                    };
            }
        },
        setMunicipios: (
            state: _FormIngresoState,
            action: PayloadAction<_ItemCatalogMunicipios>,
        ) => {
            switch (action.payload.type) {
                case 'Municipios5AniosDonador':
                    return {
                        ...state,
                        municipios5AniosDonador: action.payload.data,
                    };
                case 'MunicipiosActualDonador':
                    return {
                        ...state,
                        municipiosActualDonador: action.payload.data,
                    };
                case 'MunicipiosNacimientoDonador':
                    return {
                        ...state,
                        municipiosNacimientoDonador: action.payload.data,
                    };
                case 'MunicipiosPaciente':
                    return {
                        ...state,
                        municipiosPaciente: action.payload.data,
                    };
            }
        },
        setLocalidades: (
            state: _FormIngresoState,
            action: PayloadAction<_ItemCatalogLocalidad>,
        ) => {
            switch (action.payload.type) {
                case 'Localidades5AniosDonador':
                    return {
                        ...state,
                        localidades5AniosDonador: action.payload.data,
                    };
                case 'LocalidadesActualDonador':
                    return {
                        ...state,
                        localidadesActualDonador: action.payload.data,
                    };
                case 'LocalidadesNacimientoDonador':
                    return {
                        ...state,
                        localidadesNacimientoDonador: action.payload.data,
                    };
                case 'LocalidadesPaciente':
                    return {
                        ...state,
                        localidadesPaciente: action.payload.data,
                    };
            }
        },
        setSearchDonador: (
            state: _FormIngresoState,
            action: PayloadAction<_ResponseApiData<_Donador>>,
        ) => {
            if (typeof action.payload.data.info === 'undefined') {
                state.donador.data.info = initialState.donador.data.info;
                state.donador.data.results = initialState.donador.data.results;
                return;
            }
            state.donador.data.info = action.payload.data.info;
            state.donador.data.results = action.payload.data.results;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.donador.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.donador.data.info.pageSize = action.payload;
        },
        setDonador: (state, action: PayloadAction<_DonadorResponseAPI>) => {
            state.donadorSelect = action.payload;
        },
        setIngresoById: (state, action: PayloadAction<_IngresoResponse>) => {
            state.ingreso = action.payload;
        },
        setPaciente: (state, action: PayloadAction<_Paciente>) => {
            state.pacienteSelected = action.payload;
        },
        setPacienteSimilar: (state, action: PayloadAction<boolean>) => {
            state.pacienteSimilar = action.payload;
        },
        setPacienteSimilarProps: (
            state,
            action: PayloadAction<{
                apePaterno?: string;
                apeMaterno?: string;
                nombre: string;
            }>,
        ) => {
            state.pacienteSimilarProps = action.payload;
        },
        resetDonador: (state: _FormIngresoState) => {
            state.donador = initialState.donador;
        },
        resetDonadorSelect: (state: _FormIngresoState) => {
            state.donadorSelect = initialState.donadorSelect;
        },
        resetPacienteSelect: (state: _FormIngresoState) => {
            state.pacienteSelected = initialState.pacienteSelected;
        },
        resetIngreso: (state: _FormIngresoState) => {
            state.donadorSelect = initialState.donadorSelect;
            state.pacienteSelected = initialState.pacienteSelected;
            state.ingreso = initialState.ingreso;
        },
        setLoadingSubmit: (state, action: PayloadAction<boolean>) => {
            state.loadingSubmit = action.payload;
        },
    },
});

export const formIngresoActions = formIngresoSlice.actions;
