import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { useEffect } from 'react';
import { type UseFormReturn, useWatch } from 'react-hook-form';
import {
    CAMPOS_POR_TIPO,
    type _FormNotificacionPlantilla,
    type _SchemaNotificacionPlantilla,
} from './schemaNotificacion';
import { DIAS_SEMANA, months } from 'src/utils/constants';

const CamposFrecuencia = ({
    methods,
}: {
    methods: UseFormReturn<_FormNotificacionPlantilla, any, _SchemaNotificacionPlantilla>;
}) => {
    const { control, setValue } = methods;
    const frecuenciaTipo = useWatch({ control, name: 'frecuenciaTipo' });

    useEffect(() => {
        const camposTexto: (keyof _SchemaNotificacionPlantilla)[] = ['hora'];
        const todos: (keyof _SchemaNotificacionPlantilla)[] = [
            'intervaloMinutos',
            'diaSemana',
            'diaMes',
            'mes',
            'hora',
        ];

        const vigentes = CAMPOS_POR_TIPO[frecuenciaTipo] ?? [];

        todos
            .filter((campo) => !vigentes.includes(campo))
            .forEach((campo) => {
                if (camposTexto.includes(campo)) {
                    setValue(campo, '');
                } else {
                    setValue(campo, 0);
                }
            });
    }, [frecuenciaTipo, setValue]);

    switch (frecuenciaTipo) {
        case 'CadaMinutos':
            return (
                <FormField
                    component={Input}
                    label="Intervalo (minutos)"
                    name="intervaloMinutos"
                    type="number"
                    required
                />
            );
        case 'DiaSemana':
            return (
                <>
                    <FormField
                        component={SelectConBusqueda}
                        name="diaSemana"
                        label="Día de la semana"
                        options={DIAS_SEMANA}
                    />
                    <FormField component={Input} name="hora" label="Hora" type="time" required />
                </>
            );
        case 'DiaMes':
            return (
                <>
                    <FormField
                        component={Input}
                        name="diaMes"
                        label="Día del mes"
                        type="number"
                        min={1}
                        max={31}
                        required
                    />
                    <FormField component={Input} name="hora" label="Hora" type="time" required />
                </>
            );
        case 'PrimeraSemanaMes':
            return (
                <>
                    <FormField
                        component={SelectConBusqueda}
                        name="mes"
                        label="Mes"
                        options={months}
                    />
                    <FormField
                        component={SelectConBusqueda}
                        name="diaSemana"
                        label="Día de la semana (opcional)"
                        options={DIAS_SEMANA}
                    />
                    <FormField component={Input} name="hora" label="Hora" type="time" required />
                </>
            );
        default:
            return null;
    }
};

export default CamposFrecuencia;
