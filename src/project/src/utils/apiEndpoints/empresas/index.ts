import environment from 'environment/index';
import type { privados } from '../privados';
import { privadosSanVicente } from './sanVicente';

type Recursos = typeof privados;
type VersionesPorEmpresa = {
    [R in keyof Recursos]?: {
        [O in keyof Recursos[R]]?: keyof Recursos[R][O];
    };
};

const unidadMedicaClaves = {
    SAN_VICENTE: '022501252110',
} as const;

const versionesPorUnidadMedica = new Map<string, VersionesPorEmpresa>([
    [unidadMedicaClaves.SAN_VICENTE, privadosSanVicente],
]);

export const resolveEndpointVersion = <R extends keyof Recursos, O extends keyof Recursos[R]>(
    recurso: R,
    operacion: O,
): keyof Recursos[R][O] | undefined => {
    const versiones = versionesPorUnidadMedica.get(environment.unidadMedicaClave);
    return versiones?.[recurso]?.[operacion];
};
