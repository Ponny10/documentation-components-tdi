import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Turno = _BaseCatalog & {
    turnoId: number;
    horaInicio?: Date | string;
    horaFinal?: Date | string;
};
export type _TurnoResponse = _BaseCatalogResponse & {
    turnoId: number;
    horaInicio: Date;
    horaFinal: Date;
};

export type _TurnoRequest = {
    clave: string;
    descripcion: string;
    horaInicio: string | null;
    horaFinal: string | null;
};
export type _TurnoState = _CatalogState<_Turno> & {
    horarioDeTurnoCombo: _ItemCatalog[];
    turnoCombo: _CatalogEntry | null;
};

export type _ModalTurno = _ModalCatalog<_Turno>;

export type _FormTurnoProps = _FormCatalogProps<_Turno>;

export type _GetTurnoColumnsProps = _GetCatalogColumnsProps<_Turno>;
