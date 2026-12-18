import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import Checkbox from 'components/CheckBox';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { TextArea } from 'components/TextArea';
import { FormCatalogo } from 'pages/administracion/catalogos/general/FormCatalogo';
import {
    schemaNotificacionPlantilla,
    type _FormNotificacionPlantilla,
    type _SchemaNotificacionPlantilla,
} from './schemaNotificacion';
import type { _FormNotificacionProps } from 'models/dashboard/notificaciones';
import type { RootState } from 'store/index';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import CamposFrecuencia from './CamposFrecuencia';
import { useEffect } from 'react';

const FREQUENCY_TYPE: { label: string; value: string }[] = [
    // {
    //     label: 'Cada X minutos',
    //     value: 'CadaMinutos',
    // },
    { label: 'Dia de la semana', value: 'DiaSemana' },
    { label: 'Dia del mes', value: 'DiaMes' },
    // { label: 'Primera semana del mes', value: 'PrimeraSemanaMes' },
];

const splitFechaHora = (iso?: string | null) => {
    if (!iso) return { fecha: '', hora: '' };
    const [fecha, horaCompleta] = iso.split('T');
    return { fecha: fecha ?? '', hora: horaCompleta ? horaCompleta.slice(0, 5) : '' };
};

export const FormNotificacion = ({ catalog, onClose }: _FormNotificacionProps) => {
    const dispatch = useDispatch();
    const { perfilCombo } = useSelector((state: RootState) => state.dashboard.perfil);

    useEffect(() => {
        dispatch(actions.dashboard.perfil.getCombo());
    }, []);

    const handleAdd = (data: _SchemaNotificacionPlantilla) => {
        dispatch(actions.dashboard.notificaciones.addNotificacion(data));
    };

    const handleUpdate = (data: _SchemaNotificacionPlantilla) => {
        console.log('data', data);

        dispatch(
            actions.dashboard.notificaciones.updateNotificacion({
                catalogItemId: catalog!.notificacionPlantillaId,
                ...data,
            }),
        );
    };

    const { fecha: fechaInicioProgramada, hora: horaInicioProgramada } = splitFechaHora(
        catalog?.fechaInicioProgramada,
    );
    const { fecha: fechaFinProgramada, hora: horaFinProgramada } = splitFechaHora(
        catalog?.fechaFinProgramada,
    );

    return (
        <FormCatalogo
            defaultValues={{
                activa: catalog?.activa ?? true,
                esProgramada: catalog?.esProgramada ?? false,
                clave: catalog?.clave ?? '',
                mensaje: catalog?.mensaje ?? null,
                perfilDestinoFk: catalog?.perfilDestinoFk ?? null,
                tipo: catalog?.tipo ?? '',
                titulo: catalog?.titulo ?? '',
                // usuarioDestinoFk: catalog?.usuarioDestinoFk ?? 0,
                frecuenciaTipo: catalog?.frecuenciaTipo ?? '',
                intervaloMinutos: catalog?.intervaloMinutos ?? null,
                diaSemana: catalog?.diaSemana ?? null,
                diaMes: catalog?.diaMes ?? null,
                mes: catalog?.mes ?? null,
                hora: catalog?.hora ?? null,
                fechaInicioProgramada: fechaInicioProgramada ?? null,
                horaInicioProgramada,
                fechaFinProgramada: fechaFinProgramada ?? null,
                horaFinProgramada,
                usuarioDestinoFk: catalog?.usuarioDestinoFk ?? null,
                ultimaEjecucion: catalog?.ultimaEjecucion ?? null,
                proximaEjecucion: catalog?.proximaEjecucion ?? null,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onClose={onClose}
            onUpdate={handleUpdate}
            schema={schemaNotificacionPlantilla}>
            {(methods) => (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <FormField component={Input} label="Clave" name="clave" required />
                        <FormField component={Input} label="Tipo" name="tipo" required />
                        <FormField
                            component={SelectConBusqueda}
                            name="perfilDestinoFk"
                            label="Perfil destino"
                            options={
                                perfilCombo?.map(({ descripcion, id }) => ({
                                    label: descripcion,
                                    value: id,
                                })) ?? []
                            }
                        />
                        <div className="md:col-span-3">
                            <FormField component={Input} label="Título" name="titulo" required />
                        </div>
                        <div className="md:col-span-3">
                            <FormField
                                component={TextArea}
                                label="Mensaje"
                                name="mensaje"
                                rows={4}
                            />
                        </div>
                        <div className="md:col-span-3 flex gap-6">
                            <FormField component={Checkbox} label="Activa" name="activa" />
                            <FormField
                                component={Checkbox}
                                label="Es programada"
                                name="esProgramada"
                            />
                        </div>
                    </div>

                    <hr className="border-gray-200" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <FormField
                            component={Input}
                            name="fechaInicioProgramada"
                            label="Fecha programada inicio"
                            type="date"
                        />
                        <FormField
                            component={Input}
                            name="horaInicioProgramada"
                            label="Hora programada inicio"
                            type="time"
                        />
                        <FormField
                            component={Input}
                            name="fechaFinProgramada"
                            label="Fecha programada final"
                            type="date"
                        />
                        <FormField
                            component={Input}
                            name="horaFinProgramada"
                            label="Hora programada final"
                            type="time"
                        />
                    </div>

                    <hr className="border-gray-200" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="md:col-span-3">
                            <FormField
                                component={SelectConBusqueda}
                                name="frecuenciaTipo"
                                label="Tipo de frecuencia"
                                options={FREQUENCY_TYPE}
                            />
                        </div>
                        <CamposFrecuencia methods={methods} />
                    </div>
                </div>
            )}
        </FormCatalogo>
    );
};
