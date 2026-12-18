import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente } from 'models/dashboard/ingreso/FormIngreso';

export type _PacienteSimilarProps = {
    apePaterno?: string;
    apeMaterno?: string;
    nombre: string;
};

export type _SearchPacienteContextState = {
    showModal: boolean;
    orderColumns: _OrderColumns[];
    pacienteSelected: _Paciente | null;
    pacienteSimilar: boolean;
    pacienteSimilarProps: _PacienteSimilarProps;
    data: {
        info: {
            count: number;
            currentPage: number;
            next: string;
            pages: number;
            pageSize: number;
            prev: string;
        };
        results: _Paciente[];
    };
};

export type _SearchPacienteState = Record<string, _SearchPacienteContextState>;
