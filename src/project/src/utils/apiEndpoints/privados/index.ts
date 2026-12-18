import { donador } from './donador';
import { ingresoCreation } from './ingresoCreation';
import { ingresoExternoManual } from './ingresoExternoManual';
import { paciente } from './paciente';

type Endpoint = Pick<_RequestAPiProps, 'method' | 'target'>;

export const privados = { donador, ingresoCreation, ingresoExternoManual, paciente } satisfies Record<
    string,
    Record<string, Record<string, Endpoint>>
>;
