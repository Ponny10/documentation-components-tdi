import { useEffect, useState } from 'react';
import type { UseFormReturn } from 'react-hook-form';

import type { CompatibilidadFormValues } from 'models/dashboard/solicitud';
import type { _PacienteResponse } from 'models/administracion/catalogos/paciente';
import { pacienteRequest } from 'store/sagas/administracion/catalogos/paciente/pacientesRequest';
import { calculateAge } from 'src/utils/personData';
import { useToasts } from 'src/utils/hooks/useToasts';

export const usePacienteSolicitud = (
    isOpen: boolean,
    pacienteId: number | undefined,
    methods: UseFormReturn<CompatibilidadFormValues>,
) => {
    const { toastError } = useToasts();
    const [paciente, setPaciente] = useState<_PacienteResponse | undefined>();
    const { setValue } = methods;

    useEffect(() => {
        if (!isOpen || !pacienteId) {
            setPaciente(undefined);
            return;
        }

        let cancelado = false;

        const fetchPaciente = async () => {
            const response = await pacienteRequest.getById(pacienteId);

            if (cancelado) return;

            if (!response.success) {
                toastError(response.errors, 'No se pudo cargar la información del paciente');
                return;
            }

            const { data } = response;

            setPaciente(data);
            setValue(
                'nombrePaciente',
                `${data.nombre ?? ''} ${data.apellidoPaterno ?? ''} ${data.apellidoMaterno ?? ''}`.trim(),
                { shouldValidate: true },
            );
            setValue('edadPaciente', String(calculateAge(data.fechaNacimiento) ?? ''), {
                shouldValidate: true,
            });
        };

        fetchPaciente();

        return () => {
            cancelado = true;
        };
    }, [isOpen, pacienteId, setValue, toastError]);

    return paciente;
};
