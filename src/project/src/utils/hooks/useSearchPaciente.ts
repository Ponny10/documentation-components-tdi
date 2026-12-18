// utils/hooks/useSearchPaciente.ts
import type { _Paciente, _RequestParamsPaciente } from 'models/dashboard/ingreso/FormIngreso';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from 'store/index';

import { searchPacienteActions } from 'store/slices/general/searchPacienteSlice';

export function useSearchPaciente(contextId: string) {
    const dispatch = useDispatch();

    const contextState = useSelector(
        (state: RootState) =>
            state.searchPaciente[contextId] ?? {
                showModal: false,
                pacienteSelected: null,
                orderColumns: [],
                data: {
                    info: { count: 0, currentPage: 1, next: '', pages: 0, pageSize: 10, prev: '' },
                    results: [],
                },
            },
    );

    return {
        ...contextState,
        setShowModal: (value: boolean) =>
            dispatch(searchPacienteActions.setShowModal({ contextId, value })),
        setCurrentPage: (page: number) =>
            dispatch(searchPacienteActions.setCurrentPage({ contextId, page })),
        setPageSize: (size: number) =>
            dispatch(searchPacienteActions.setPageSize({ contextId, size })),
        setPacienteSelected: (paciente: _Paciente | null) =>
            dispatch(searchPacienteActions.setPacienteSelected({ contextId, paciente })),
        search: (params: _RequestParamsPaciente) =>
            dispatch(searchPacienteActions.getSearchPaciente({ contextId, ...params })),
        reset: () => dispatch(searchPacienteActions.resetContext({ contextId })),
        setPacienteSimilar: (value: boolean) =>
            dispatch(searchPacienteActions.setPacienteSimilar({ contextId, value })),
        setPacienteSimilarProps: (props: {
            apePaterno?: string;
            apeMaterno?: string;
            nombre: string;
        }) => dispatch(searchPacienteActions.setPacienteSimilarProps({ contextId, props })),
    };
}
