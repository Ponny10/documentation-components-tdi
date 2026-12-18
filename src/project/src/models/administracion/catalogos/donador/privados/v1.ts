import type { _DonadorRequest } from '../catalogo';

type DonadorPrivadoFields = Omit<
    _DonadorRequest,
    | 'idee'
    | 'nss'
    | 'agregadoMedico'
    | 'tipoDerechoHabienteFk'
    | 'procedenciaFk'
    | 'convenioFk'
    | 'observaciones'
    | 'grupoRhFk'
    | 'registroCsi'
    | 'curp'
    | 'nombre'
    | 'apPaterno'
    | 'fechaNacimiento'
    | 'sexoFk'
>;

export type _CrearDonadorPrivadoV1Request = {
    [K in keyof DonadorPrivadoFields]?: DonadorPrivadoFields[K] extends number
        ? number | null
        : DonadorPrivadoFields[K];
} & {
    curp: string;
    nombre: string;
    apPaterno: string;
    fechaNacimiento: string;
    sexoFk: number;
    grupoRhfk?: number | null;
    registradoCsi: boolean;
    foto?: string;
    huella?: string;
    huellaImagen?: string;
};

export type _AltaDonador<TDatosHabituales> =
    | { version: 'habitual'; data: TDatosHabituales }
    | {
          version: 'v1';
          data: Omit<_CrearDonadorPrivadoV1Request, 'registradoCsi'> & { registroCsi: boolean };
      };

export type _EdicionDonador<TDatosHabituales> = _AltaDonador<TDatosHabituales> & {
    catalogItemId: number;
};
