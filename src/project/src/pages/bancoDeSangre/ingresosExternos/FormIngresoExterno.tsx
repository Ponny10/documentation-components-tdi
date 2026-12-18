import { useEffect, useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type z from 'zod';

import { actions } from 'store/slices';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { SchemaFieldsProvider, SchemaFormField } from 'components/Form/SchemaFormField';
import { getSchemaFieldPresentation } from 'components/Form/schemaFields';
import { getMayorEdad } from 'src/utils/constants';
import { ingresoExternoComponentesColumns } from './IngresoExternoComponentesColumns';
import { getIngresoExternoManualSchema } from './schema';
import { ModalIngresoExternoDetalle } from './ModalIngresoExternoDetalle';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { useSearchPaciente } from 'src/utils/hooks/useSearchPaciente';
import { TextArea } from 'components/TextArea';
import Button from 'components/Button';
import DatePickerInput from 'components/DatePicker';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { Table } from 'components/Table';
import type { AppDispatch, RootState } from 'store/index';
import type { _InputProps } from 'models/components/input';
import type {
    _FormIngresoExternoProps,
    _GuardarIngresoExternoRequest,
} from 'models/bancoDeSangre/ingresosExternos';
import { Text } from 'components/Text';
import { ModalSearchPacienteGeneral } from 'src/shared/general/ModalSearchPacienteGeneral';

const CONTEXT_ID = 'ingresosExternos';

const HemogramaInput = ({ onChange, ...props }: _InputProps) => (
    <Input
        {...props}
        type="number"
        inputMode="decimal"
        min={Number.MIN_VALUE}
        step="any"
        onKeyDown={(event) => {
            if (event.key === '-' && !event.ctrlKey && !event.metaKey) event.preventDefault();
        }}
        onPaste={(event) => {
            if (/^[-−]/.test(event.clipboardData.getData('text/plain').trimStart())) {
                event.preventDefault();
            }
        }}
        onChange={(event) => {
            if (!event.currentTarget.value.startsWith('-')) onChange?.(event);
        }}
    />
);

export const FormIngresoExterno = ({
    componentes,
    isOpen,
    onCancel,
    readOnly,
}: _FormIngresoExternoProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const { ingresoExternoManual, pacienteSeleccionado } = useSelector(
        (state: RootState) => state.bancoDeSangre.ingresosExternos,
    );
    const formScrollRef = useRef<HTMLDivElement>(null);
    const tableScrollRef = useRef<HTMLDivElement>(null);
    const [showModalIngresoExternoDetalle, setShowModalIngresoExternoDetalle] = useState(false);

    const {
        showModal: showModalSearchPaciente,
        pacienteSelected,
        setShowModal: setShowModalSearchPaciente,
        reset: resetSearchPaciente,
    } = useSearchPaciente(CONTEXT_ID);

    const { anticoagulanteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.anticoagulanteReducer,
    );
    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );
    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );
    const { tipoDonacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDonacionReducer,
    );
    const { tipoExtraccionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoExtraccionReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    const schema = getIngresoExternoManualSchema();
    const methods = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
        defaultValues: { fechaExtraccion: new Date(), idee: undefined },
        resolver: zodResolver(schema),
    });
    const { getValues, setValue } = methods;
    const values = methods.watch();
    const presentation = (name: string) => getSchemaFieldPresentation(schema.shape, name, values);
    const muestraPaciente = presentation('pacienteFk').visible;
    const fechaExtraccion = useWatch({
        control: methods.control,
        name: 'fechaExtraccion',
    });
    const tipoExtraccionFk = useWatch({
        control: methods.control,
        name: 'tipoExtraccionFk',
    });
    const esAferesis =
        tipoExtraccionCombo?.data.find(({ id }) => id === tipoExtraccionFk)?.descripcion ===
        'Aféresis';
    const fechaExtraccionFormateada =
        fechaExtraccion instanceof Date && !Number.isNaN(fechaExtraccion.getTime())
            ? formatDateDdMmYyyy(fechaExtraccion)
            : null;

    useEffect(() => {
        if (!isOpen || !ingresoExternoManual.detalles.length) return;

        const ultimoDetalle =
            ingresoExternoManual.detalles[ingresoExternoManual.detalles.length - 1];

        setValue('unidad', ultimoDetalle.unidad);
        setValue('nombreEnvia', ingresoExternoManual.nombreEnvia);
        setValue('unidadMedicaOrigenFk', ingresoExternoManual.unidadMedicaOrigenFk);
        setValue('comentarios', ingresoExternoManual.comentarios);
    }, [ingresoExternoManual, isOpen, setValue]);

    useEffect(() => {
        if (!pacienteSeleccionado) return;

        const pacienteFk = pacienteSeleccionado.pacienteFk;

        if (getValues('pacienteFk') === pacienteFk) return;

        setValue('pacienteFk', pacienteFk, { shouldValidate: true });
    }, [getValues, pacienteSeleccionado, setValue]);

    useEffect(() => {
        if (isOpen === false || !fechaExtraccionFormateada) return;

        dispatch(
            actions.bancoDeSangre.ingresosExternos.getComponentes({
                fechaExtraccion: fechaExtraccionFormateada,
            }),
        );
    }, [dispatch, fechaExtraccionFormateada, isOpen]);

    useEffect(() => {
        if (!fechaExtraccionFormateada && componentes?.length) {
            dispatch(actions.bancoDeSangre.ingresosExternos.setComponentes({ componentes: [] }));
        }
    }, [componentes?.length, dispatch, fechaExtraccionFormateada]);

    useEffect(() => {
        if (isOpen === false || !pacienteSelected?.pacienteId) return;
        dispatch(
            actions.bancoDeSangre.ingresosExternos.setPaciente({
                pacienteFk: pacienteSelected.pacienteId,
                nombre: pacienteSelected.nombre ?? '',
                primerApellido: pacienteSelected.apPaterno ?? '',
                segundoApellido: pacienteSelected.apMaterno ?? '',
            }),
        );
        dispatch(actions.searchPaciente.resetContext({ contextId: CONTEXT_ID }));
    }, [pacienteSelected, dispatch, isOpen]);

    useEffect(() => {
        if (isOpen === false) return;

        return () => {
            dispatch(actions.searchPaciente.resetContext({ contextId: CONTEXT_ID }));
        };
    }, [dispatch, isOpen]);

    const submit = (data: z.output<typeof schema>) => {
        const volumeInputs = Array.from(
            document.querySelectorAll<HTMLInputElement>('input[name^="volumen-"]'),
        );
        const fragmentacion =
            componentes
                ?.map(({ clave }) => {
                    const input = volumeInputs.find(
                        (element) => element.name === `volumen-${clave}`,
                    );
                    const value = input?.value.trim() ?? '';
                    const volumen = Number(value);

                    if (!value || Number.isNaN(volumen)) return null;

                    return {
                        componenteClave: clave,
                        volumen,
                    };
                })
                .filter(
                    (
                        item,
                    ): item is _GuardarIngresoExternoRequest['detalles'][number]['fragmentacion'][number] =>
                        Boolean(item),
                ) ?? [];

        dispatch(
            actions.bancoDeSangre.ingresosExternos.agregarIngresoExterno({
                nombreEnvia: data.nombreEnvia.trim(),
                unidadMedicaOrigenFk: data.unidadMedicaOrigenFk,
                comentarios: data.comentarios.trim(),
                detalles: [
                    {
                        unidad: data.unidad.trim(),
                        nombre: data.nombre.trim(),
                        primerApellido: data.primerApellido.trim(),
                        segundoApellido: data.segundoApellido?.trim() ?? '',
                        sexoFk: data.sexoFk,
                        tipoExtraccionFk: data.tipoExtraccionFk,
                        tipoDonacionFk: data.tipoDonacionFk,
                        anticoagulanteFk: data.anticoagulanteFk,
                        fechaExtraccion: formatDateDdMmYyyy(data.fechaExtraccion),
                        idee: 'idee' in data ? data.idee : null,
                        pacienteFk: pacienteSeleccionado?.pacienteFk ?? null,
                        hemograma: {
                            hematocrito: data.hematocrito,
                            hemoglobina: data.hemoglobina,
                            leucocitos: data.leucocitos,
                            plaquetas: data.plaquetas,
                        },
                        fechaNacimiento: formatDateDdMmYyyy(data.fechaNacimiento),
                        grupoSanguineos: {
                            grupoSanguineoFk: data.grupoSanguineoFk,
                            grupoRhFk: data.grupoRhFk,
                        },
                        fragmentacion,
                    },
                ],
            }),
        );

        volumeInputs.forEach((input) => {
            input.value = '';
        });
        methods.reset({
            unidad: data.unidad,
            nombreEnvia: data.nombreEnvia,
            unidadMedicaOrigenFk: data.unidadMedicaOrigenFk,
            comentarios: data.comentarios,
            nombre: undefined,
            primerApellido: undefined,
            segundoApellido: undefined,
            hematocrito: undefined,
            hemoglobina: undefined,
            leucocitos: undefined,
            plaquetas: undefined,
            idee: undefined,
            fechaExtraccion: data.fechaExtraccion,
        });
        dispatch(actions.bancoDeSangre.ingresosExternos.setPaciente(null));
        requestAnimationFrame(() => {
            methods.setFocus('nombre');
            formScrollRef.current?.scrollTo({ top: 0 });
            tableScrollRef.current?.scrollTo({ top: 0 });
            dispatch(
                actions.general.setToast({
                    duration: 3000,
                    id: Date.now(),
                    message: 'Detalle agregado correctamente.',
                    type: 'info',
                }),
            );
        });
    };

    const contenido = (
        <Form className="h-full min-h-0" methods={methods} onSubmit={submit}>
            <div className={`flex min-h-0 flex-1 overflow-hidden flex-row gap-4`}>
                <div ref={formScrollRef} className="min-h-0 flex-1 overflow-y-auto pr-2 pb-2">
                    <Text
                        className="text-base-700 mb-2 text-sm font-medium"
                        custom
                        text="Datos del envío"
                    />
                    <SchemaFormField
                        component={Input}
                        disabled={readOnly}
                        label="Unidad externa"
                        name="unidad"
                    />
                    <SchemaFormField
                        component={Input}
                        disabled={readOnly}
                        label="Nombre envía"
                        name="nombreEnvia"
                    />
                    <SchemaFormField
                        component={SelectConBusqueda}
                        disabled={readOnly}
                        label="Unidad médica origen"
                        name="unidadMedicaOrigenFk"
                        options={
                            unidadMedicaCombo
                                ? unidadMedicaCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                    />
                    <SchemaFormField
                        component={TextArea}
                        disabled={readOnly}
                        label="Comentarios"
                        name="comentarios"
                        rows={3}
                    />
                    <Divider className="mt-4 mb-4" />
                    <Text
                        className="text-base-700 mb-2 text-sm font-medium"
                        custom
                        text="Datos del donador"
                    />
                    <SchemaFormField
                        component={Input}
                        disabled={readOnly}
                        label="Nombre"
                        name="nombre"
                        maskType="nombrePersona"
                    />
                    <SchemaFormField
                        component={Input}
                        disabled={readOnly}
                        label="Primer apellido"
                        name="primerApellido"
                        maskType="nombrePersona"
                    />
                    <SchemaFormField
                        component={Input}
                        disabled={readOnly}
                        label="Segundo apellido"
                        name="segundoApellido"
                        maskType="nombrePersona"
                    />
                    <SchemaFormField
                        component={SelectConBusqueda}
                        disabled={readOnly}
                        label="Tipo extracción"
                        name="tipoExtraccionFk"
                        options={
                            tipoExtraccionCombo
                                ? tipoExtraccionCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                    />
                    <SchemaFormField
                        component={SelectConBusqueda}
                        disabled={readOnly}
                        label="Tipo donación"
                        name="tipoDonacionFk"
                        options={
                            tipoDonacionCombo
                                ? tipoDonacionCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                    />
                    <div className="flex flex-row gap-2">
                        <SchemaFormField
                            className="flex-1"
                            component={SelectConBusqueda}
                            disabled={readOnly}
                            label="Grupo sanguíneo"
                            name="grupoSanguineoFk"
                            options={
                                grupoSanguineoCombo
                                    ? grupoSanguineoCombo.data.map(({ descripcion, id }) => ({
                                          label: descripcion,
                                          value: id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            className="flex-1"
                            component={SelectConBusqueda}
                            disabled={readOnly}
                            label="Grupo RH"
                            name="grupoRhFk"
                            options={
                                grupoRhCombo
                                    ? grupoRhCombo.data.map(({ descripcion, id }) => ({
                                          label: descripcion,
                                          value: id,
                                      }))
                                    : []
                            }
                        />
                    </div>
                    <SchemaFormField
                        component={SelectConBusqueda}
                        disabled={readOnly}
                        label="Sexo"
                        name="sexoFk"
                        options={
                            sexoCombo
                                ? sexoCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                    />
                    <SchemaFormField
                        component={SelectConBusqueda}
                        disabled={readOnly}
                        label="Anticoagulante"
                        name="anticoagulanteFk"
                        options={
                            anticoagulanteCombo
                                ? anticoagulanteCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                    />
                    <SchemaFormField
                        component={DatePickerInput}
                        disabled={readOnly}
                        label="Fecha nacimiento"
                        maxDate={getMayorEdad()}
                        name="fechaNacimiento"
                    />
                    <Divider className="mt-4 mb-4" />
                    <div className="flex flex-row gap-2">
                        <SchemaFormField
                            className="flex-1"
                            component={HemogramaInput}
                            disabled={readOnly}
                            label="Hematocrito"
                            name="hematocrito"
                        />
                        <SchemaFormField
                            className="flex-1"
                            component={HemogramaInput}
                            disabled={readOnly}
                            label="Hemoglobina"
                            name="hemoglobina"
                        />
                    </div>
                    <div className="flex flex-row gap-2">
                        <SchemaFormField
                            className="flex-1"
                            component={HemogramaInput}
                            disabled={readOnly}
                            label="Leucocitos"
                            name="leucocitos"
                        />
                        <SchemaFormField
                            className="flex-1"
                            component={HemogramaInput}
                            disabled={readOnly}
                            label="Plaquetas"
                            name="plaquetas"
                        />
                    </div>
                    <SchemaFormField component={Input} disabled={readOnly} label="IDEE" name="idee" />
                    {muestraPaciente && (
                        <div className="col-span-3 flex items-end gap-2">
                            <div className="flex-1 items-center">
                                <Input
                                    disabled
                                    error={methods.formState.errors.pacienteFk?.message}
                                    label="Paciente"
                                    required={presentation('pacienteFk').required}
                                    value={`${pacienteSeleccionado ? `${pacienteSeleccionado?.nombre} ${pacienteSeleccionado?.primerApellido} ${pacienteSeleccionado?.segundoApellido}` : ''}`}
                                />
                            </div>
                            <Button
                                aria-label="Buscar paciente"
                                name="buscarPaciente"
                                onClick={() => setShowModalSearchPaciente(true)}
                                svgName="search"
                                title="Buscar paciente"
                                type="button"
                                typeButton="outline"
                            />
                        </div>
                    )}
                    <SchemaFormField
                        className="w-full"
                        component={DatePickerInput}
                        disabled={readOnly}
                        label="Fecha extracción"
                        name="fechaExtraccion"
                    />
                </div>
                {componentes && componentes.length > 0 && (
                    <div className="flex flex-2 rounded-sm bg-white">
                        <div className="overflow-y-auto">
                            <Table
                                columns={ingresoExternoComponentesColumns(esAferesis)}
                                data={componentes ?? []}
                                scrollContainerRef={tableScrollRef}
                            />
                        </div>
                    </div>
                )}
            </div>
            <Divider className="mt-2 mb-2" />
            <div
                className={`flex items-center gap-2 ${ingresoExternoManual.detalles.length > 0 ? 'justify-between' : 'justify-end'}`}>
                {ingresoExternoManual.detalles.length > 0 && (
                    <div className="flex items-center gap-2 text-sm">
                        <Text
                            className="text-base-700 text-sm font-medium"
                            custom
                            text={`Detalles agregados: ${ingresoExternoManual.detalles.length}`}
                        />
                    </div>
                )}
                <div className="flex justify-end gap-2">
                    <Button
                        text="Cancelar"
                        type="button"
                        typeButton="tertiary"
                        onClick={onCancel}
                    />
                    <Button
                        disabled={readOnly}
                        text="Agregar"
                        type="submit"
                        typeButton="secondary"
                    />
                    {ingresoExternoManual.detalles.length > 0 && (
                        <Button
                            text="Continuar"
                            type="button"
                            onClick={() => setShowModalIngresoExternoDetalle(true)}
                            typeButton="secondary"
                        />
                    )}
                </div>
            </div>
            {muestraPaciente && showModalSearchPaciente && (
                <ModalSearchPacienteGeneral
                    contextId={CONTEXT_ID}
                    isOpen={showModalSearchPaciente}
                    onClose={resetSearchPaciente}
                />
            )}
            <ModalIngresoExternoDetalle
                isOpen={isOpen !== false && showModalIngresoExternoDetalle}
                onClose={() => setShowModalIngresoExternoDetalle(false)}
                onSave={() => onCancel?.()}
            />
        </Form>
    );

    return <SchemaFieldsProvider value={presentation}>{contenido}</SchemaFieldsProvider>;
};
