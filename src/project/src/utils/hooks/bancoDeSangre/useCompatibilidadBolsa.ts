// hooks/bancoDeSangre/useCompatibilidadBolsa.ts
import { useEffect, useRef, useState } from 'react';
import type {
    _FragmentacionCompatibilidadBolsaRequest,
    _FragmentacionCompatibilidadBolsaResponse,
} from 'models/bancoDeSangre/fragmentaciones';
import { fragmentacionesRequest } from 'store/sagas/bancoDeSangre/fragmentaciones/fragmentacionesRequest';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';

type CompatibilidadState = {
    data: _FragmentacionCompatibilidadBolsaResponse | null;
    loading: boolean;
    error: string | null;
};

type PacienteInfo = {
    pacienteFk: number;
    grupoSanguineoFk: GrupoSanguineo | undefined;
    grupoRHFk: GrupoRH | undefined;
};

export function useCompatibilidadBolsa(
    folioBolsa: string,
    folioProducto: string,
    paciente: PacienteInfo | null,
    intento = 2,
) {
    const [state, setState] = useState<CompatibilidadState>({
        data: null,
        loading: false,
        error: null,
    });

    const requestIdRef = useRef(0);

    useEffect(() => {
        const folioListo = folioBolsa?.trim().length > 0;
        const productoListo = folioProducto?.trim().length > 0;
        const pacienteListo =
            !!paciente &&
            !!paciente.pacienteFk &&
            paciente.grupoSanguineoFk !== undefined &&
            paciente.grupoRHFk !== undefined;

        if (!folioListo || !productoListo || !pacienteListo) {
            setState({ data: null, loading: false, error: null });
            return;
        }

        const currentRequestId = ++requestIdRef.current;
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const payload: _FragmentacionCompatibilidadBolsaRequest = {
            bolsaAnalizada: {
                bolsaClave: folioBolsa,
                componenteClave: folioProducto,
            },
            paciente: {
                pacienteFk: paciente!.pacienteFk,
                grupoSanguineoFk: paciente!.grupoSanguineoFk as GrupoSanguineo,
                grupoRHFk: paciente!.grupoRHFk as GrupoRH,
            },
        };

        fragmentacionesRequest
            .compatibilidadBolsa(payload)
            .then((response) => {
                if (currentRequestId !== requestIdRef.current) return;

                if (!response.success) {
                    const mensaje =
                        response.errors?.[0]?.message ?? 'Error al validar compatibilidad';
                    setState({ data: null, loading: false, error: mensaje });
                    return;
                }

                setState({ data: response.data, loading: false, error: null });
            })
            .catch(() => {
                if (currentRequestId !== requestIdRef.current) return;
                setState({ data: null, loading: false, error: 'Error de conexión' });
            });
    }, [
        folioBolsa,
        folioProducto,
        paciente?.pacienteFk,
        paciente?.grupoSanguineoFk,
        paciente?.grupoRHFk,
        intento,
    ]);

    return state;
}
