import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';
export type _EncuestaSeccion = Omit<_BaseCatalog, 'idUsuarioModifico'> & {
    encuestaSeccionId: number;
    descripcion: string;
    orden: number;
    encuestaFk: number;
    encuesta: string;
    encuestaSeccionCatalogoFk: number;
    encuestaSeccionCatalgo: string;
    sexoFk: number | null;
    sexo: string;
    idUsuarioModifico: number | null;
};

export type _EncuestaSeccionResponse = Omit<
    _BaseCatalogResponse,
    'descripcion' | 'fechaModifico' | 'usuarioModificoFk'
> & {
    encuestaSeccionId: number;
    descripcion: string;
    orden: number;
    encuestaFk: number;
    encuesta: string;
    encuestaSeccionCatalogoFk: number;
    encuestaSeccionCatalgo: string;
    sexoFk: number | null;
    sexo: string;
    fechaModifico: string | null;
    usuarioModificoFk: number | null;
};

export type _EncuestaSeccionRequest = {
    descripcion: string;
    orden: number;
    encuestaFk: number;
    sexoFk: number | null;
};

export type _EncuestaSeccionState = _CatalogState<_EncuestaSeccion> & {
    encuestaSeccionCombo: _CatalogEntry | null;
};

export type _ModalEncuestaSeccion = _ModalCatalog<_EncuestaSeccion>;

export type _FormEncuestaSeccionProps = _FormCatalogProps<_EncuestaSeccion>;

export type _GetEncuestaSeccionColumnsProps = _GetCatalogColumnsProps<_EncuestaSeccion>;

export type _SeccionOption = {
    id: string | number;
    label: string;
    value: string;
    esDefault: boolean;
    motivoRechazoFk: number;
};

export type _SeccionQuestion = {
    id: string | number;
    type: _ItemCatalog;
    question: string;
    answer: string | _SeccionOption[] | number;
    feminineOnly: number;
    options: _SeccionOption[];
};

export type _Seccion = {
    id: number | string;
    seccionName: string;
    sexoFk: number;
    encuestaSeccionCatalogoFk: number;
    questions: _SeccionQuestion[];
};

export type _EncuestaSeccionCompleteResponse = {
    encuestaSeccionId: number;
    encuestaSeccionCatalogoFk: number;
    descripcion: string;
    sexoFk: number;
    sexo?: string;
    preguntas: _QuestionCompleteResponse[];
};

export type _QuestionCompleteResponse = {
    encuestaPreguntaId: number;
    descripcion: string;
    sexoFk: number | null;
    sexo?: string;
    tipoDatoRespuestaFk: number;
    tipoDatoRespuesta: string;
    respuestaDefault: null | string;
    opcionesDisponibles: _OptionCompleteResponse[];
};

export type _OptionCompleteResponse = {
    encuestaOpcionId: number;
    texto: string;
    valor: number;
    orden: number;
    isDefault: boolean;
    motivosRechazo: _MotivoRechazo | null;
};

export type _EncuestaCompleteBodyRequest = {
    encuesta: {
        encuestaId: number;
    };
    secciones: {
        encuestaSeccionId: number | string;
        descripcion: string;
        sexoFk: number | null;
        encuestaSeccionCatalogoFk: number;
        preguntas: {
            encuestaPreguntaId: number | string;
            descripcion: string;
            tipoDatoRespuestaFk: number;
            sexoFk: number | null;
            respuestaDefault: null | string;
            opciones: {
                id: number | string;
                texto: string;
                valor: number;
                esDefault: boolean;
                motivoRechazoFk: number | null;
            }[];
        }[];
    }[];
};

export type _MotivoRechazo = {
    motivoRechazoFk: number;
    motivoRechazoDescripcion: string;
};
