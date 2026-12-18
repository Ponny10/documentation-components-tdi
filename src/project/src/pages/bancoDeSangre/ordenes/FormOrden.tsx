import { useEffect, useState } from 'react';

import { momentLocalizer } from 'react-big-calendar';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import moment from 'moment';

import { actions } from 'store/slices';
import { resolveEndpointVersion } from 'utils/apiEndpoints';
import { CalendarFormField } from './CalendarFormField';
import { DiagnosticoSelect } from 'src/shared/catalogos/DiagnosticoSelect';
import { FormField } from 'components/Form/FormField';
import { Header } from 'src/shared/bancoDeSangre/Header';
import { schemaOrden, type _SchemaOrden } from './schemaOrden';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TextArea } from 'components/TextArea';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _Dia } from 'models/laboratorio/calendario';
import type { _FormOrdenProps } from 'models/bancoDeSangre/orden';
import type { RootState } from 'store/index';

moment.locale('es');
const localizer = momentLocalizer(moment);
moment.updateLocale('es', {
    week: {
        dow: 1,
    },
});

export const FormOrden = (props: _FormOrdenProps) => {
    const [eventos, setEventos] = useState<_Dia[]>([]);
    const mostrarNss = resolveEndpointVersion('paciente', 'create') === undefined;

    const {
        calendario: { infoCalendario, turnos },
    } = useSelector((state: RootState) => state.laboratorio.calendario);
    const { horarioDeTurnoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.turnoReducer,
    );

    const { user } = useSelector((state: RootState) => state.auth.log);

    const {
        estudiosCombo,
        lugarAtentcionCombo,
        medicoCombo,
        recepcionCombo,
        selectedPaciente,
        setModalOpen,
        tipoOrigenCombo,
        turnoCombo,
        unidadMedicaCombo,
    } = props;

    const dispatch = useDispatch();

    const methods = useForm({
        resolver: zodResolver(schemaOrden),
        defaultValues: {
            cama: undefined,
            cita: undefined,
            consultorio: undefined,
            diagnosticoFk: undefined,
            diagnosticoProbable: undefined,
            enviada: undefined,
            esExterno: undefined,
            fechaCita: undefined,
            horaCita: undefined,
            idEstudios: undefined,
            lugarAtencionFk: undefined,
            medicoFk: 3,
            pacienteFk: selectedPaciente?.pacienteId,
            recepcionFk: undefined,
            tipoOrigenFk: 1,
            turnoFk: user.turnoFk ?? undefined,
            // TODO: Actualizar unidad medica
            unidadMedicaFk: 704,
            urgente: undefined,
        },
    });

    const { enviada, turnoFk } = methods.watch();

    useEffect(() => {
        if (selectedPaciente?.pacienteId) {
            methods.setValue('pacienteFk', selectedPaciente.pacienteId, {
                shouldValidate: true,
                shouldDirty: true,
            });
        }
    }, [selectedPaciente, methods.setValue]);

    useEffect(() => {
        if (turnoFk) {
            dispatch(
                actions.administracion.catalogos.turnoActions.getHorariosDeTurno(turnoFk as number),
            );
            dispatch(
                actions.laboratorio.calendario.getCalendarioSearch({
                    anio: infoCalendario.anio,
                    mes: infoCalendario.mes,
                }),
            );
        }
    }, [turnoFk]);

    useEffect(() => {
        if (turnos.length === 0) return;
        if (!turnoFk) return;
        const donadoresTurno =
            turnos.find((turno) => Number(turno.turnoId) === Number(turnoFk))?.dias ?? [];
        setEventos(donadoresTurno);
    }, [turnos, turnoFk]);

    const onSubmit = (data: _SchemaOrden) => {
        const { horaCita, ...payload } = data;
        const fechaCita = moment(payload.fechaCita)
            .set({
                hour: Math.floor(horaCita / 100),
                minute: horaCita % 100,
                second: 0,
                millisecond: 0,
            })
            .format('YYYY-MM-DDTHH:mm:ss.SSS');
        if (data) {
            dispatch(
                actions.laboratorio.orden.addOrden({
                    ...payload,
                    unidadMedicaFk:
                        typeof data.unidadMedicaFk === 'number' ? data.unidadMedicaFk : 0,
                    turnoFk: typeof data.turnoFk === 'number' ? data.turnoFk : 0,
                    tipoOrigenFk: typeof data.tipoOrigenFk === 'number' ? data.tipoOrigenFk : 0,
                    recepcionFk: data.recepcionFk ?? undefined,
                    pacienteFk: typeof data.pacienteFk === 'number' ? data.pacienteFk : 0,
                    medicoFk: typeof data.medicoFk === 'number' ? data.medicoFk : 0,
                    lugarAtencionFk: data.lugarAtencionFk ?? 0,
                    diagnosticoFk: data.diagnosticoFk ?? undefined,
                    fechaCita,
                    idEstudios: [data.idEstudios],
                }),
            );
        }
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaOrden) => onSubmit(data)}>
            <div className="flex flex-col flex-wrap">
                <Header text="Paciente" />
                <div
                    className={`grid auto-rows-auto gap-2 ${mostrarNss ? 'grid-cols-5' : 'grid-cols-4'}`}>
                    <Input
                        disabled
                        label="Nombre"
                        name="nombre"
                        placeholder="Nombre del paciente"
                        onChange={() => {}}
                        value={
                            selectedPaciente
                                ? `${selectedPaciente?.nombre} ${selectedPaciente?.apPaterno} ${selectedPaciente?.apMaterno}`
                                : ''
                        }
                    />
                    <Input
                        disabled
                        label="Fecha nacimiento"
                        name="fechaNacimiento"
                        placeholder="Fecha de nacimiento"
                        onChange={() => {}}
                        value={selectedPaciente ? selectedPaciente?.fechaNacimiento : ''}
                    />
                    <Input
                        disabled
                        label="Sexo"
                        name="sexo"
                        placeholder="Sexo"
                        onChange={() => {}}
                        value={selectedPaciente ? selectedPaciente?.sexo : ''}
                    />
                    {mostrarNss && (
                        <Input
                            disabled
                            label="NSS"
                            name="nss"
                            placeholder="NSS"
                            onChange={() => {}}
                            value={selectedPaciente ? selectedPaciente?.nss : ''}
                        />
                    )}
                    <div className="flex justify-start items-center">
                        <Svg
                            className="text-base-700 bg-base-200 rounded-md p-1 hover:cursor-pointer"
                            name="search"
                            onClick={() => setModalOpen(true)}
                            size={44}
                        />
                    </div>
                </div>
            </div>
            <div className="flex my-2 gap-4">
                {/* ORDEN */}
                <div className="flex flex-col py-2 w-full">
                    <Header text="Orden" />
                    <div className="grid grid-cols-4 auto-rows-auto gap-2">
                        <FormField
                            component={SelectConBusqueda}
                            label="Turno"
                            name="turnoFk"
                            options={
                                turnoCombo
                                    ? turnoCombo.data.map(({ descripcion, id }) => ({
                                          label: descripcion,
                                          value: id,
                                      }))
                                    : []
                            }
                        />
                        <FormField
                            className="relative"
                            component={CalendarFormField}
                            eventos={eventos}
                            label="Fecha"
                            localizer={localizer}
                            name="fechaCita"
                            disabled={!turnoFk}
                        />
                        <FormField
                            component={SelectConBusqueda}
                            disabled={!turnoFk}
                            label="Hora"
                            name="horaCita"
                            options={horarioDeTurnoCombo.map(({ descripcion, id }) => ({
                                label: descripcion,
                                value: id,
                            }))}
                        />
                        <FormField
                            component={SelectConBusqueda}
                            label="Origen"
                            name="tipoOrigenFk"
                            options={
                                tipoOrigenCombo
                                    ? tipoOrigenCombo.data.map(({ descripcion, id }) => ({
                                          label: descripcion,
                                          value: id,
                                      }))
                                    : []
                            }
                        />
                    </div>
                </div>
                {/* CITA */}
                <div className="flex flex-col border-l border-base-300 py-2 pl-4">
                    <Header text="Cita" />
                    <div className="flex flex-row gap-2 w-full">
                        <div className="flex flex-col items-center w-16 gap-1 border border-base-300 rounded-sm mt-1">
                            <Text
                                custom
                                className="text-base-700 text-xs font-semibold"
                                text="Cita"
                            />
                            <FormField
                                component={Checkbox}
                                name="cita"
                                styles={{ width: 20, height: 20 }}
                            />
                        </div>
                        <div className="flex flex-col items-center w-16 gap-1 border border-base-300 rounded-sm mt-1">
                            <Text
                                custom
                                className="text-base-700 text-xs font-semibold"
                                text="Externa"
                            />
                            <FormField
                                component={Checkbox}
                                name="esExterno"
                                styles={{ width: 20, height: 20 }}
                            />
                        </div>
                        <div className="flex flex-col items-center w-16 gap-1 border border-base-300 rounded-sm mt-1">
                            <Text
                                custom
                                className="text-base-700 text-xs font-semibold"
                                text="Urgente"
                            />
                            <FormField
                                component={Checkbox}
                                name="urgente"
                                styles={{ width: 20, height: 20 }}
                            />
                        </div>
                        <div className="flex flex-col items-center w-16 gap-1 border border-base-300 rounded-sm mt-1">
                            <Text
                                custom
                                className="text-base-700 text-xs font-semibold"
                                text="Enviada"
                            />
                            <FormField
                                component={Checkbox}
                                name="enviada"
                                styles={{ width: 20, height: 20 }}
                            />
                        </div>
                        {enviada && (
                            <FormField
                                component={SelectConBusqueda}
                                label="Recepción"
                                name="recepcionFk"
                                options={
                                    recepcionCombo
                                        ? recepcionCombo.data.map(({ descripcion, id }) => ({
                                              label: descripcion,
                                              value: id,
                                          }))
                                        : []
                                }
                                width={260}
                            />
                        )}
                    </div>
                </div>
            </div>
            <div className="flex flex-col flex-wrap">
                <Header text="Unidad médica" />
                <div className="grid grid-cols-6 auto-rows-auto gap-2 mb-2">
                    <FormField
                        component={SelectConBusqueda}
                        label="Unidad"
                        name="unidadMedicaFk"
                        options={
                            unidadMedicaCombo
                                ? unidadMedicaCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                    />
                    <div className="col-span-2">
                        <FormField
                            component={SelectConBusqueda}
                            label="Médico"
                            name="medicoFk"
                            options={
                                medicoCombo
                                    ? medicoCombo.data.map(({ descripcion, id }) => ({
                                          label: descripcion,
                                          value: id,
                                      }))
                                    : []
                            }
                        />
                    </div>
                    <FormField component={Input} name="consultorio" label="Consultorio" />
                    <FormField component={Input} name="cama" label="Cama" />
                    <FormField
                        component={SelectConBusqueda}
                        label="Lugar atención"
                        name="lugarAtencionFk"
                        options={
                            lugarAtentcionCombo
                                ? lugarAtentcionCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                    />
                </div>
            </div>
            <div className="flex flex-col flex-wrap py-4">
                <Header text="Detalles" />
                <div className="grid grid-cols-4 auto-rows-auto gap-2 mb-2">
                    <div className="col-span-2">
                        <FormField
                            component={DiagnosticoSelect}
                            label="Diagnóstico"
                            name="diagnosticoFk"
                            placeholder="Buscar diagnóstico"
                        />
                    </div>
                    <div className="col-span-2">
                        <FormField
                            component={SelectConBusqueda}
                            label="Estudio"
                            name="idEstudios"
                            options={
                                estudiosCombo
                                    ? estudiosCombo.data.map(({ descripcion, id }) => ({
                                          label: descripcion,
                                          value: id,
                                      }))
                                    : []
                            }
                        />
                    </div>
                </div>
                <Text
                    custom
                    className="text-base-700 text-xs font-semibold"
                    text="Diagnóstico probable"
                />
                <FormField name="diagnosticoProbable" component={TextArea} />
            </div>
            <div className="flex justify-end">
                <Button
                    type="submit"
                    text="Guardar"
                    typeButton="custom"
                    className="border border-base-300 text-base-500 min-w-24 cursor-pointer hover:bg-base-100 hover:text-base-700"
                />
            </div>
        </Form>
    );
};
