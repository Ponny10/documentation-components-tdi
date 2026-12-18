import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';

import type { _SolicitudCompatibilidadFila } from 'models/dashboard/solicitud';
import { solicitudRequest } from 'store/sagas/dashboard/solicitud/solicitudRequest';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { useToasts } from 'src/utils/hooks/useToasts';
import { useLoading } from 'src/utils/hooks/useLoading';

export const useCompatibilidadesSolicitud = (isOpen: boolean, solicitudId: number | undefined) => {
    const dispatch = useDispatch();
    const { toastError, toastSuccess } = useToasts();

    const [compatibilidadesBD, setCompatibilidadesBD] = useState<_SolicitudCompatibilidadFila[]>(
        [],
    );
    const [compatibilidadesLocales, setCompatibilidadesLocales] = useState<
        _SolicitudCompatibilidadFila[]
    >([]);
    const [agregando, runAgregar] = useLoading();
    const [guardando, runGuardar] = useLoading();
    const [cargando, runCargar] = useLoading();

    const compatibilidades = useMemo(
        () => [...compatibilidadesBD, ...compatibilidadesLocales],
        [compatibilidadesBD, compatibilidadesLocales],
    );

    const cargarCompatibilidadesBD = useCallback(
        async (id: number): Promise<_SolicitudCompatibilidadFila[] | undefined> => {
            const response = await solicitudRequest.solicitudCompatibilidadesSearchCompatibilidades(
                {
                    page: 1,
                    pageSize: 100,
                    busqueda: '',
                    solicitudFk: id,
                },
            );

            if (!response.success) {
                toastError(response.errors, 'No se pudieron cargar las compatibilidades');
                return undefined;
            }

            return response.data.data.results.map((fila) => ({
                ...fila,
                fechaExtraccion: formatDateDdMmYyyy(fila.fechaExtraccion),
                fechaCaducidad: formatDateDdMmYyyy(fila.fechaCaducidad),
            }));
        },
        [toastError],
    );

    useEffect(() => {
        if (!isOpen || !solicitudId) {
            setCompatibilidadesBD([]);
            setCompatibilidadesLocales([]);
            return;
        }

        let cancelado = false;

        runCargar(async () => {
            const filas = await cargarCompatibilidadesBD(solicitudId);

            if (!cancelado && filas) {
                setCompatibilidadesBD(filas);
            }
        });

        return () => {
            cancelado = true;
        };
    }, [isOpen, solicitudId, cargarCompatibilidadesBD]);

    const agregar = async (
        bolsaClave: string,
        componenteFk: number,
        fragmentacionFk: number,
    ): Promise<boolean> => {
        if (guardando) return false;
        const yaAgregada = compatibilidades.some(
            (fila) => fila.fragmentacionId === fragmentacionFk,
        );

        if (yaAgregada) {
            toastError(undefined, 'Esta fragmentación ya fue agregada');
            return false;
        }

        return runAgregar(async () => {
            try {
                const response = await solicitudRequest.solicitudCompatibilidadesFragmentacionGrid({
                    bolsaClave,
                    componenteFk: Number(componenteFk),
                });

                if (!response.success) {
                    toastError(response.errors, 'No se pudo agregar la fragmentación');
                    return false;
                }

                setCompatibilidadesLocales((prev) => [
                    ...prev,
                    {
                        ...response.data,
                        fechaExtraccion: formatDateDdMmYyyy(response.data.fechaExtraccion),
                        fechaCaducidad: formatDateDdMmYyyy(response.data.fechaCaducidad),
                    },
                ]);
                return true;
            } catch {
                toastError(undefined, 'No se pudo agregar la fragmentación');
                return false;
            }
        });
    };

    const guardar = async () => {
        if (!solicitudId || !compatibilidadesLocales.length || guardando || agregando) return;

        await runGuardar(async () => {
            try {
                const response =
                    await solicitudRequest.solicitudCompatibilidadesCreateBatchConOrden({
                        compatibilidades: compatibilidadesLocales.map((fila) => ({
                            bolsaClave: fila.bolsaClave,
                            componenteFk: fila.componenteFk,
                            solicitudFk: solicitudId,
                        })),
                    });

                if (!response.success) {
                    toastError(response.errors, 'No se pudieron guardar las compatibilidades');
                    return;
                }

                const creadas = Array.isArray(response.data) ? response.data : [response.data];
                const compatibilidadIds = creadas
                    .map((item) => item.compatibilidadId)
                    .filter((id) => Number.isInteger(id) && id > 0);
                toastSuccess('Compatibilidades guardadas correctamente');

                compatibilidadIds.forEach((id) => {
                    dispatch(actions.dashboard.solicitud.imprimirEtiquetasCruzada(id));
                });

                if (compatibilidadIds.length !== compatibilidadesLocales.length) {
                    dispatch(
                        actions.general.setToast({
                            id: crypto.randomUUID(),
                            type: 'warning',
                            message:
                                'Compatibilidades guardadas, pero no fue posible imprimir todas las etiquetas cruzadas. Actualiza el modal y utiliza la reimpresión de cada fila pendiente.',
                        }),
                    );
                }

                const filasBD = await cargarCompatibilidadesBD(solicitudId).catch(() => {
                    toastError(
                        undefined,
                        'Compatibilidades guardadas, pero no se pudo actualizar la tabla.',
                    );
                    return undefined;
                });
                if (filasBD) setCompatibilidadesBD(filasBD);
                setCompatibilidadesLocales([]);
            } catch {
                toastError(undefined, 'No se pudieron guardar las compatibilidades');
            }
        });
    };

    return {
        compatibilidades,
        compatibilidadesBD,
        hayNuevas: compatibilidadesLocales.length > 0,
        cargando,
        agregando,
        guardando,
        agregar,
        guardar,
    };
};
