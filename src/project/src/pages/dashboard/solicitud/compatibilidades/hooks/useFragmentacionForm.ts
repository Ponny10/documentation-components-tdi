import { useCallback, useEffect, useState, type KeyboardEventHandler, type RefObject } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import type {
    _SolicitudCompatibilidadesValidarFragmentacionResponse,
    CompatibilidadFormValues,
} from 'models/dashboard/solicitud';
import { bolsasRequest } from 'store/sagas/bancoDeSangre/bolsas/bolsasRequest';
import { solicitudRequest } from 'store/sagas/dashboard/solicitud/solicitudRequest';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { useToasts } from 'src/utils/hooks/useToasts';
import type { _Sangre } from 'models/bancoDeSangre/fragmentacionPediatrica';

export const useFragmentacionForm = (
    methods: UseFormReturn<CompatibilidadFormValues>,
    solicitudId: number | undefined,
    componenteRef?: RefObject<HTMLInputElement | null>,
) => {
    const { toastError } = useToasts();
    const { watch, setValue, resetField } = methods;

    const [componentes, setComponentes] = useState<_ItemCatalog[]>([]);
    const [sangre, setSangre] = useState<_Sangre | undefined>();
    const [validacion, setValidacion] = useState<
        _SolicitudCompatibilidadesValidarFragmentacionResponse | undefined
    >();
    const [validacionRespondida, setValidacionRespondida] = useState(false);
    const [validacionError, setValidacionError] = useState<string>();
    const [folioConsultado, setFolioConsultado] = useState('');

    const folioBolsa = watch('folioBolsa');
    const componenteFk = watch('componenteFk');

    const confirmarFolio = useCallback(() => {
        setFolioConsultado((folioBolsa ?? '').trim());
    }, [folioBolsa]);

    const handleFolioKeyDown: KeyboardEventHandler<HTMLInputElement> = useCallback(
        (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                confirmarFolio();
            } else if (e.key === 'Tab') {
                confirmarFolio();
            }
        },
        [confirmarFolio],
    );

    useEffect(() => {
        resetField('componenteFk');
        resetField('donador');
        setValidacion(undefined);
        setSangre(undefined);

        if (!folioConsultado) {
            setComponentes([]);
            return;
        }

        let cancelado = false;

        const fetchGrupoComponentes = async () => {
            if (!solicitudId) return;

            const response = await bolsasRequest.bolsaGrupoComponentesCompatibilidad({
                bolsaFolio: folioConsultado,
                solicitudFk: solicitudId,
            });

            if (cancelado) return;

            if (!response.success) {
                setComponentes([]);
                setSangre(undefined);
                toastError(response.errors, 'No se pudo cargar los componentes de la bolsa');
                return;
            }

            setComponentes([...response.data.componentes]);
            setSangre(response.data.sangre);
            setValue('donador', response.data.donador.donador, { shouldValidate: true });
        };

        fetchGrupoComponentes();

        return () => {
            cancelado = true;
        };
    }, [folioConsultado, resetField, toastError, setValue, solicitudId]);

    useEffect(() => {
        if (!folioConsultado || !componenteFk || !solicitudId) {
            setValidacion(undefined);
            setValidacionRespondida(false);
            setValidacionError(undefined);
            resetField('fechaExtraccion');
            resetField('fechaCaducidad');
            return;
        }

        let cancelado = false;
        setValidacion(undefined);
        setValidacionRespondida(false);
        setValidacionError(undefined);

        const validarFragmentacion = async () => {
            const response = await solicitudRequest.solicitudCompatibilidadesValidarFragmentacion({
                bolsaClave: folioConsultado,
                componenteFk: Number(componenteFk),
                solicitudFk: solicitudId,
            });

            if (cancelado) return;

            if (!response.success) {
                setValidacion(undefined);
                setValidacionRespondida(true);
                setValidacionError(
                    response.errors?.[0]?.message ?? 'No se pudo validar la fragmentación',
                );
                toastError(response.errors, 'No se pudo validar la fragmentación');
                return;
            }

            const { bolsa } = response.data;
            setValidacion(response.data);
            setValidacionRespondida(true);
            setValidacionError(undefined);
            setValue('fechaExtraccion', formatDateDdMmYyyy(bolsa.fechaExtraccion), {
                shouldValidate: true,
            });
            setValue('fechaCaducidad', formatDateDdMmYyyy(bolsa.fechaCaducidad), {
                shouldValidate: true,
            });
        };

        validarFragmentacion();

        return () => {
            cancelado = true;
        };
    }, [folioConsultado, componenteFk, solicitudId, setValue, resetField, toastError]);

    useEffect(() => {
        if (componentes.length > 0) {
            componenteRef?.current?.focus();
        }
    }, [componentes, componenteRef]);

    const limpiar = useCallback(() => {
        resetField('folioBolsa');
        resetField('componenteFk');
        setFolioConsultado('');
        setComponentes([]);
        setSangre(undefined);
        setValidacion(undefined);
        setValidacionRespondida(false);
        setValidacionError(undefined);
    }, [resetField]);

    return {
        componentes,
        sangre,
        validacion,
        validacionRespondida,
        validacionError,
        folioConsultado,
        componenteFk,
        handleFolioKeyDown,
        limpiar,
    };
};
