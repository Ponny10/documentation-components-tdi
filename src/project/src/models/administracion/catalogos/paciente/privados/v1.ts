import type { _PacienteRequest, _PacienteResponse } from '../catalogo';

type CamposAfiliacion =
    | 'idee'
    | 'nss'
    | 'agregadoMedico'
    | 'tipoDerechoHabienteFk'
    | 'procedenciaFk'
    | 'convenioFk';

type CamposRequeridosEnAlta = 'curp' | 'nombre' | 'apPaterno' | 'sexoFk' | 'registradoCsi' | 'fechaDefuncion';
type CamposOpcionalesEnAlta = Omit<
    _PacienteRequest,
    CamposAfiliacion | CamposRequeridosEnAlta | 'fechaNacimiento'
>;

export type _CrearPacientePrivadoV1Request = {
    [K in keyof CamposOpcionalesEnAlta]?: CamposOpcionalesEnAlta[K] extends number
        ? number | null
        : CamposOpcionalesEnAlta[K];
} & Pick<_PacienteRequest, CamposRequeridosEnAlta> & { fechaNacimiento: string };

export type _AltaPaciente<TDatosHabituales> =
    | { version: 'habitual'; data: TDatosHabituales }
    | {
          version: 'v1';
          data: Omit<_CrearPacientePrivadoV1Request, 'grupoRhfk'> & { grupoRhFk?: number | null };
      };

export type _ActualizarPacientePrivadoV1Request = Omit<_CrearPacientePrivadoV1Request, 'clave'> & {
    [K in CamposAfiliacion]?: _PacienteRequest[K] extends number ? number | null : _PacienteRequest[K];
} & { clave?: never };

export type _EdicionPaciente<TDatosHabituales> = { catalogItemId: number } & (
    | { version: 'habitual'; data: TDatosHabituales }
    | {
          version: 'v1';
          data: Omit<_ActualizarPacientePrivadoV1Request, 'grupoRhfk' | CamposAfiliacion> & {
              grupoRhFk?: number | null;
          } & Partial<Record<CamposAfiliacion, never>>;
      }
);

export type _PacientePrivadoV1Response = Omit<_PacienteResponse, 'descripcion'> & {
    clave: string;
    apPaterno: string;
    apMaterno: string;
};

export type _BuscarPacientesPrivadoV1Request = _PageParamsBase & {
    Busqueda?: string;
    ExternalUnidadMedicaId?: number;
    HasExternalSearch?: boolean;
};

export type _BuscarPacientesPrivadoV1Response = _ResponseApiData<_PacientePrivadoV1Response>;

export type _ObtenerOCrearPacientesPrivadoV1Request = (Pick<
    _PacienteRequest,
    | 'clave'
    | 'apMaterno'
    | 'apPaterno'
    | 'celular'
    | 'comentarios'
    | 'curp'
    | 'fechaNacimiento'
    | 'email'
    | 'idee'
    | 'nombre'
    | 'nss'
    | 'agregadoMedico'
    | 'registroPatronal'
    | 'sexoFk'
> & { pacienteId: number })[];

export type _ObtenerOCrearPacientesPrivadoV1Response = {
    concentradorId: number;
    sateliteId: number;
};
