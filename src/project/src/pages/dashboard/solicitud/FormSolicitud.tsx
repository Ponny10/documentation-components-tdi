import { useEffect } from 'react';

import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { DiagnosticoSelect } from 'src/shared/catalogos/DiagnosticoSelect';
import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { solicitudSchema, type _SolicitudSchema } from './schema';
import { TextArea } from 'components/TextArea';
import Button from 'components/Button';
import CheckBox from 'components/CheckBox';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _Option } from 'models/components/select';
import type { _SolicitudCreateRequest } from 'models/dashboard/solicitud';
import { useSearchPaciente } from 'src/utils/hooks/useSearchPaciente';
import { ModalSearchPacienteGeneral } from 'src/shared/general/ModalSearchPacienteGeneral';

type _FormSolicitudProps = {
    componenteOptions: _Option[];
    diagnosticoLoading: boolean;
    diagnosticoOptions: _Option[];
    estadoOptions: _Option[];
    medicoOptions: _Option[];
    onCancel: () => void;
    onDiagnosticoSearch: (value: string) => void;
    onSubmit: (data: _SolicitudCreateRequest) => void;
    prioridadOptions: _Option[];
    saving: boolean;
    servicioOptions: _Option[];
};

const toLocalDateTimeInput = (date: Date) =>
    new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

const CONTEXT_ID = 'solicitud';

export const FormSolicitud = ({
    componenteOptions,
    diagnosticoLoading: _diagnosticoLoading,
    diagnosticoOptions: _diagnosticoOptions,
    estadoOptions,
    medicoOptions,
    onCancel,
    onDiagnosticoSearch: _onDiagnosticoSearch,
    onSubmit,
    prioridadOptions,
    saving,
    servicioOptions,
}: _FormSolicitudProps) => {
    const dispatch = useDispatch();
    const {
        showModal: showSearchPaciente,
        pacienteSelected,
        setShowModal: setShowSearchPaciente,
        setPacienteSelected,
        reset: resetSearchPaciente,
    } = useSearchPaciente(CONTEXT_ID);

    const optionalNumber = (value: string | number | null | undefined) =>
        value === '' || value === null || value === undefined ? null : Number(value);
    const optionalDate = (value: string | null | undefined) => value || null;
    const methods = useForm<_SolicitudSchema>({
        resolver: zodResolver(solicitudSchema),
        defaultValues: {
            diagnosticoFk: undefined,
            diagnosticoDetalle: '',
            medicoFk: 0,
            medicoDetalle: '',
            servicioFk: 0,
            comentarios: '',
            pacienteFk: 0,
            paciente: '',
            fechaHoraSolicitud: toLocalDateTimeInput(new Date()),
            numCama: null,
            brazalete: '',
            prioridadSolicitudFk: 0,
            volumenSolicitadoMl: null,
            aplicacionInmediataOquirofanoMl: 0,
            enReservaMl: null,
            seIgnoraGrupoSanguineo: false,
            hto: null,
            hb: null,
            plaq: null,
            externo: false,
            hospitalizado: false,
            transfusionesPrevias: false,
            fechaUltimaTransfusion: '',
            reaccionesTransfusionales: false,
            detalleReaccionTransfusional: '',
            embarazosPrevios: false,
            numeroGestaciones: null,
            neonatoEnfermedadHemolitica: false,
            indicacionTransfusion: '',
            fechaHoraTransfusion: '',
            componentes: [{ componenteFk: 0, cantidad: 1 }],
        },
    });
    const { fields, append, remove } = useFieldArray({
        control: methods.control,
        name: 'componentes',
    });
    const transfusionesPrevias = methods.watch('transfusionesPrevias');
    const reaccionesTransfusionales = methods.watch('reaccionesTransfusionales');
    const embarazosPrevios = methods.watch('embarazosPrevios');

    useEffect(() => {
        if (!pacienteSelected?.pacienteId) return;
        methods.setValue('pacienteFk', pacienteSelected.pacienteId, { shouldValidate: true });
        methods.setValue(
            'paciente',
            [pacienteSelected.nombre, pacienteSelected.apPaterno, pacienteSelected.apMaterno]
                .filter(Boolean)
                .join(' ')
                .trim(),
            { shouldValidate: true },
        );
        setPacienteSelected(null);
    }, [methods, pacienteSelected, setPacienteSelected]);

    useEffect(() => {
        return () => {
            dispatch(actions.searchPaciente.resetContext({ contextId: CONTEXT_ID }));
        };
    }, [dispatch]);

    useEffect(() => {
        const subscription = methods.watch((value, { name }) => {
            if (name === 'externo' && value.externo) {
                methods.setValue('hospitalizado', false, { shouldValidate: true });
            }
            if (name === 'hospitalizado' && value.hospitalizado) {
                methods.setValue('externo', false, { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [methods]);

    useEffect(() => {
        if (!methods.getValues('prioridadSolicitudFk') && prioridadOptions[0]) {
            methods.setValue('prioridadSolicitudFk', Number(prioridadOptions[0].value));
        }
    }, [estadoOptions, methods, prioridadOptions]);

    const submit = ({ ...data }: _SolicitudSchema) =>
        onSubmit({
            ...data,
            check: true,
            numCama:
                data.numCama === '' || data.numCama === null || data.numCama === undefined
                    ? null
                    : data.numCama.trim(),
            fechaHoraSolicitud: optionalDate(data.fechaHoraSolicitud),
            volumenSolicitadoMl: optionalNumber(data.volumenSolicitadoMl),
            aplicacionInmediataOquirofanoMl: Number(data.aplicacionInmediataOquirofanoMl),
            enReservaMl: optionalNumber(data.enReservaMl),
            hto: optionalNumber(data.hto),
            hb: optionalNumber(data.hb),
            plaq: optionalNumber(data.plaq),
            fechaUltimaTransfusion: data.transfusionesPrevias
                ? optionalDate(data.fechaUltimaTransfusion)
                : null,
            detalleReaccionTransfusional: data.reaccionesTransfusionales
                ? data.detalleReaccionTransfusional
                : '',
            numeroGestaciones: data.embarazosPrevios
                ? optionalNumber(data.numeroGestaciones)
                : null,
            fechaHoraTransfusion: optionalDate(data.fechaHoraTransfusion),
            componentes: data.componentes.map(({ cantidad, componenteFk }) => ({
                componenteFk,
                cantidad: Number(cantidad),
            })),
        });

    const { errors } = methods.formState;

    const errorTipoAtencion = errors.externo?.message ?? errors.hospitalizado?.message;

    return (
        <>
            <Form methods={methods} onSubmit={submit} className="gap-2">
                <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                    <div>
                        <FormField
                            className="hidden"
                            component={Input}
                            name="pacienteFk"
                            readOnly
                            type="hidden"
                            required
                        />
                        <FormField
                            component={Input}
                            disabled
                            label="Paciente"
                            name="paciente"
                            placeholder="Seleccione un paciente"
                            rightIcon={
                                <Svg
                                    name="search"
                                    size={20}
                                    tooltip="Buscar paciente"
                                    onClick={() => setShowSearchPaciente(true)}
                                    className="fill-base-700 hover:fill-base-400"
                                />
                            }
                            required
                        />
                    </div>
                    <FormField
                        component={SelectConBusqueda}
                        label="Médico"
                        name="medicoFk"
                        options={medicoOptions}
                        required
                    />
                    <FormField
                        component={SelectConBusqueda}
                        label="Servicio"
                        name="servicioFk"
                        options={servicioOptions}
                        required
                    />
                    <FormField
                        component={DiagnosticoSelect}
                        label="Diagnóstico"
                        name="diagnosticoFk"
                        remoteSearch
                        required
                    />
                    <FormField
                        component={SelectConBusqueda}
                        label="Prioridad"
                        name="prioridadSolicitudFk"
                        options={prioridadOptions}
                        required
                    />
                    <FormField
                        component={Input}
                        label="Fecha/hora solicitud"
                        name="fechaHoraSolicitud"
                        type="datetime-local"
                    />
                    <FormField component={Input} label="Número de cama" name="numCama" />
                    <FormField component={Input} label="Brazalete" name="brazalete" />
                    <FormField
                        component={Input}
                        label="Detalle de diagnóstico"
                        name="diagnosticoDetalle"
                    />
                    <FormField component={Input} label="Detalle de médico" name="medicoDetalle" />
                    <FormField
                        component={Input}
                        label="Volumen solicitado (mL)"
                        name="volumenSolicitadoMl"
                        type="number"
                    />
                    <FormField
                        component={Input}
                        label="Aplicación inmediata/quirófano (mL)"
                        name="aplicacionInmediataOquirofanoMl"
                        type="number"
                        required
                    />
                    <FormField
                        component={Input}
                        label="En reserva (mL)"
                        name="enReservaMl"
                        type="number"
                    />
                    <FormField component={Input} label="Hematocrito" name="hto" type="number" />
                    <FormField component={Input} label="Hemoglobina" name="hb" type="number" />
                    <FormField component={Input} label="Plaquetas" name="plaq" type="number" />
                    <FormField
                        component={Input}
                        label="Fecha/hora transfusión estimada"
                        name="fechaHoraTransfusion"
                        type="datetime-local"
                    />
                    <FormField
                        component={Input}
                        label="Indicación transfusión"
                        name="indicacionTransfusion"
                    />
                    <div className="grid gap-2 md:col-span-3 md:grid-cols-3">
                        <fieldset
                            className="flex flex-col gap-1 mb-4 md:col-span-3"
                            aria-describedby={
                                errorTipoAtencion ? 'error-tipo-atencion' : undefined
                            }>
                            <legend className='text-xs text-base-700 font-semibold after:content-["*"] after:text-lg after:ml-0.5 after:text-error after:leading-none after:align-middle'>
                                Externo o Hospitalizado
                            </legend>
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                <FormField component={CheckBox} label="Externo" name="externo" />
                                <FormField
                                    component={CheckBox}
                                    label="Hospitalizado"
                                    name="hospitalizado"
                                />
                            </div>
                            {errorTipoAtencion && (
                                <p
                                    id="error-tipo-atencion"
                                    role="alert"
                                    className="text-sm text-error">
                                    {errorTipoAtencion}
                                </p>
                            )}
                        </fieldset>

                        <FormField
                            component={CheckBox}
                            label="Ignora grupo sanguíneo"
                            name="seIgnoraGrupoSanguineo"
                        />
                        <FormField
                            component={CheckBox}
                            label="Transfusiones previas"
                            name="transfusionesPrevias"
                        />
                        <FormField
                            component={CheckBox}
                            label="Reacciones transfusionales"
                            name="reaccionesTransfusionales"
                        />
                        <FormField
                            component={CheckBox}
                            label="Embarazos previos"
                            name="embarazosPrevios"
                        />
                        <FormField
                            component={CheckBox}
                            label="Neonato con enfermedad hemolítica"
                            name="neonatoEnfermedadHemolitica"
                        />
                    </div>
                    {transfusionesPrevias && (
                        <FormField
                            component={Input}
                            label="Fecha última transfusión"
                            name="fechaUltimaTransfusion"
                            type="date"
                        />
                    )}
                    {reaccionesTransfusionales && (
                        <FormField
                            className="md:col-span-2"
                            component={TextArea}
                            label="Fecha y datos clínicos principales"
                            name="detalleReaccionTransfusional"
                            placeholder="Ejemplo: 15/08/2026 Taquicardia, diaforesis y rubicundez."
                        />
                    )}
                    {embarazosPrevios && (
                        <FormField
                            component={Input}
                            label="Número de gestaciones"
                            name="numeroGestaciones"
                            type="number"
                        />
                    )}
                    <FormField
                        className="md:col-span-3"
                        component={TextArea}
                        label="Comentarios"
                        name="comentarios"
                    />
                </div>

                <div className="flex items-center justify-between gap-2">
                    <Text
                        text="Componentes solicitados"
                        custom
                        className="text-xl text-base-700 font-semibold"
                    />
                    <Button
                        text="Agregar componente"
                        typeButton="base"
                        svgName="add"
                        onClick={() => append({ componenteFk: 0, cantidad: 1 })}
                    />
                </div>
                <div className="grid gap-2">
                    {fields.map((field, index) => (
                        <div
                            className="grid grid-cols-1 gap-2 rounded-sm border border-gray-200 p-2 md:grid-cols-[1fr_180px_120px]"
                            key={field.id}>
                            <FormField
                                component={SelectConBusqueda}
                                label={`Componente ${index + 1}`}
                                name={`componentes.${index}.componenteFk`}
                                options={componenteOptions}
                            />
                            <FormField
                                component={Input}
                                label="Cantidad"
                                name={`componentes.${index}.cantidad`}
                                type="number"
                            />
                            <div className="flex items-end">
                                <Button
                                    className="w-full"
                                    disabled={fields.length === 1}
                                    text="Quitar"
                                    typeButton="base"
                                    svgName="x"
                                    onClick={() => remove(index)}
                                />
                            </div>
                        </div>
                    ))}
                </div>
                <div
                    className="sticky bottom-0 z-10 flex just
                ify-end gap-2 border-t border-gray-200 bg-white py-2">
                    <Button text="Cancelar" onClick={onCancel} typeButton="tertiary" />
                    <Button loading={saving} text={'Guardar'} type="submit" typeButton="primary" />
                </div>
            </Form>
            {showSearchPaciente && (
                <ModalSearchPacienteGeneral
                    contextId={CONTEXT_ID}
                    isOpen={showSearchPaciente}
                    allowAddPaciente
                    onClose={() => {
                        setShowSearchPaciente(false);
                        resetSearchPaciente();
                    }}
                />
            )}
        </>
    );
};
