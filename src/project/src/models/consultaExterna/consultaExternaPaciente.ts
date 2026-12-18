import type {
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente, _PacienteResponse } from 'models/administracion/catalogos/paciente';

export type _ConsultaExternaPaciente = Omit<_Paciente, 'email'> & {
    email: string | null;
};

export type _ConsultaExternaPacienteResponse = Omit<_PacienteResponse, 'email'> & {
    email: string | null;
};

export type _ConsultaExternaPacienteSearchRequest = _RequestParamsSearch & {
    externalUnidadMedicaId: number;
};

export type _ConsultaExternaPacienteState = _CatalogState<_ConsultaExternaPaciente> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalConsultaExternaPaciente = _ModalCatalog<_ConsultaExternaPaciente>;

export type _FormConsultaExternaPacienteProps = _FormCatalogProps<_ConsultaExternaPaciente>;

export type _GetConsultaExternaPacienteColumnsProps =
    _GetCatalogColumnsProps<_ConsultaExternaPaciente>;
