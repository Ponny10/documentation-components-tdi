import { useEffect, useRef } from 'react';

import { useFormContext, type UseFormGetValues, type UseFormReset } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { calculateAge, generateCurp } from 'utils/personData';
import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import DatePickerInput from 'components/DatePicker';
import { Input } from 'components/Input';
import { Section } from 'components/Section';
import { Svg } from 'components/Svg';
import type { _Paciente, _SchemaIngreso } from 'models/dashboard/ingreso/FormIngreso';
import type { AppDispatch, RootState } from 'store/index';
import { getMayorEdad } from 'src/utils/constants';
import UbicacionInputs from 'src/shared/general/UbicacionInputs';

type _FormPacienteProps = {
    onSubmit: (data: any) => void;
    showModalPaciente: () => void;
    mostrarAfiliacion: boolean;
    dispatch: AppDispatch;
};

const useHydratePaciente = (
    getValues: UseFormGetValues<_SchemaIngreso>,
    pacienteSelect: _Paciente | null,
    reset: UseFormReset<_SchemaIngreso>,
) => {
    useEffect(() => {
        if (!pacienteSelect) return;
        reset({
            ...getValues(),
            paciente: {
                ...pacienteSelect,
                fechaNacimiento: pacienteSelect.fechaNacimiento
                    ? new Date(pacienteSelect.fechaNacimiento)
                    : undefined,
            },
        });
    }, [pacienteSelect, getValues, reset]);
};

export const FormPaciente = ({
    dispatch,
    showModalPaciente,
    mostrarAfiliacion,
}: _FormPacienteProps) => {
    const { pacienteSelected } = useSelector(
        (state: RootState) => state.dashboard.ingreso.formIngreso,
    );
    const { convenioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.convenioReducer,
    );
    const { procedenciaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.procedenciaReducer,
    );
    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );

    const { tipoDerechoHabienteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDerechoHabienteReducer,
    );

    const { getValues, reset, setValue, watch, clearErrors } = useFormContext<_SchemaIngreso>();
    const modalInicializado = useRef(false);

    useHydratePaciente(getValues, pacienteSelected, reset);

    useEffect(() => {
        if (modalInicializado.current) return;
        modalInicializado.current = true;
        if (!pacienteSelected && !Object.values(getValues('paciente') ?? {}).some(Boolean)) {
            showModalPaciente();
        }
    }, [getValues, pacienteSelected, showModalPaciente]);

    const handleReset = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
        e?.preventDefault();
        reset({
            ...getValues(),
            paciente: {
                tipoDerechoHabienteFk: undefined,
                procedenciaFk: null,
                convenioFk: null,
                nss: '',
                agregadoMedico: '',
                idee: '',
                apMaterno: '',
                apPaterno: '',
                nombre: '',
                fechaNacimiento: undefined,
                edad: '',
                calle: '',
                numExt: '',
                numInt: '',
                colonia: '',
                codigoPostal: '',
            },
        });
        dispatch(actions.dashboard.ingreso.formIngreso.resetPacienteSelect());
    };

    const apePaterno = watch('paciente.apPaterno');
    const apeMaterno = watch('paciente.apMaterno');
    const nombre = watch('paciente.nombre');
    const fechaNacimiento = watch('paciente.fechaNacimiento');
    const sexoFk = watch('paciente.sexoFk');
    const tipoDerechoHabienteFk = watch('paciente.tipoDerechoHabienteFk');
    const esNoDerechohabiente = Number(tipoDerechoHabienteFk) === 3;

    useEffect(() => {
        setValue('paciente.edad', calculateAge(fechaNacimiento));
    }, [fechaNacimiento, setValue]);

    useEffect(() => {
        if (pacienteSelected?.pacienteId) return;

        const sexoDescripcion = sexoCombo?.data.find((item) => item.id === sexoFk)?.descripcion;

        setValue(
            'paciente.curp',
            generateCurp({
                nombre: typeof nombre === 'string' ? nombre : '',
                apPaterno: typeof apePaterno === 'string' ? apePaterno : '',
                apMaterno: typeof apeMaterno === 'string' ? apeMaterno : '',
                fechaNacimiento,
                sexo: sexoDescripcion,
            }),
        );
    }, [
        apeMaterno,
        apePaterno,
        fechaNacimiento,
        nombre,
        pacienteSelected?.pacienteId,
        setValue,
        sexoCombo?.data,
        sexoFk,
    ]);

    useEffect(() => {
        if (mostrarAfiliacion && !esNoDerechohabiente) {
            setValue('paciente.procedenciaFk', null);
            setValue('paciente.convenioFk', null);
            clearErrors(['paciente.procedenciaFk', 'paciente.convenioFk']);
        }
    }, [mostrarAfiliacion, esNoDerechohabiente, setValue, clearErrors]);

    return (
        <>
            <Section
                text={mostrarAfiliacion ? 'Registro IMSS' : 'Información del Paciente'}
                rightIcon={
                    <div className="flex flex-wrap items-center gap-2">
                        <Svg
                            name="search"
                            onClick={showModalPaciente}
                            className="text-base-700 cursor-pointer hover:text-base-500"
                            size={20}
                        />
                        <Svg
                            name="eraser"
                            onClick={handleReset}
                            className="text-base-700 cursor-pointer hover:text-base-500"
                            size={20}
                        />
                    </div>
                }
            />
            {mostrarAfiliacion && (
                <div className="grid grid-cols-4 gap-1">
                    <FormField
                        name="paciente.tipoDerechoHabienteFk"
                        label="Tipo de paciente"
                        component={SelectConBusqueda}
                        options={
                            tipoDerechoHabienteCombo?.data
                                ? tipoDerechoHabienteCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                        className="md:col-span-1 row-span-4"
                        required
                        errorDisplay="tooltip"
                    />
                    <FormField
                        component={Input}
                        name="paciente.nss"
                        label="NSS"
                        maxLength={10}
                        maskType="nss"
                    />
                    <FormField
                        component={Input}
                        name="paciente.agregadoMedico"
                        label="Agregado Médico"
                        maskType="agregadoMedico"
                        textTransform="uppercase"
                    />
                    <FormField component={Input} name="paciente.idee" label="IDEE" />
                </div>
            )}
            {mostrarAfiliacion && esNoDerechohabiente && (
                <>
                    <Section text="No derechohabiente" />
                    <div className="grid grid-cols-4 gap-1 mb-2">
                        <FormField
                            name="paciente.procedenciaFk"
                            label="Clave de procedencia"
                            component={SelectConBusqueda}
                            options={
                                procedenciaCombo
                                    ? procedenciaCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                            required
                            errorDisplay="tooltip"
                        />
                        <FormField
                            name="paciente.convenioFk"
                            label="Tipo de convenio"
                            component={SelectConBusqueda}
                            options={
                                convenioCombo
                                    ? convenioCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                            required
                            errorDisplay="tooltip"
                        />
                    </div>
                </>
            )}
            {mostrarAfiliacion && <Section text="Información del Paciente" />}
            <div className="grid grid-cols-4 auto-rows-auto gap-2 mb-2">
                <FormField
                    component={Input}
                    name="paciente.apPaterno"
                    maskType="nombrePersona"
                    label="Primer apellido"
                    required
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="paciente.apMaterno"
                    maskType="nombrePersona"
                    label="Segundo apellido"
                    required
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="paciente.nombre"
                    maskType="nombrePersona"
                    label="Nombre"
                    required
                />
                <div className="flex gap-2">
                    <FormField
                        className="flex-1"
                        component={DatePickerInput}
                        name="paciente.fechaNacimiento"
                        maxDate={getMayorEdad()}
                        label="Fecha nacimiento"
                        required
                        errorDisplay="tooltip"
                    />
                    <FormField
                        className="flex-1"
                        component={Input}
                        name="paciente.edad"
                        label="Edad"
                        disabled
                    />
                </div>
                <FormField
                    name="paciente.sexoFk"
                    label="Sexo"
                    component={SelectConBusqueda}
                    options={
                        sexoCombo?.data
                            ? sexoCombo.data.map(({ descripcion, id }) => ({
                                  value: id,
                                  label: descripcion,
                              }))
                            : []
                    }
                    className="col-span-1"
                    required
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="paciente.curp"
                    label="CURP"
                    className="col-span-1"
                    required
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="paciente.celular"
                    label="Celular"
                    className="col-span-1"
                />
                <UbicacionInputs<_SchemaIngreso>
                    context="PacienteActual"
                    paisField="paciente.paisFk"
                    estadoField="paciente.estadoFk"
                    municipioField="paciente.municipioFk"
                    localidadField="paciente.localidad"
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="paciente.calle"
                    label="Calle"
                    className="col-span-1"
                />
                <FormField
                    component={Input}
                    name="paciente.numExt"
                    label="Número exterior"
                    className="col-span-1"
                />
                <FormField
                    component={Input}
                    name="paciente.numInt"
                    label="Número interior"
                    className="col-span-1"
                />
                <FormField
                    component={Input}
                    name="paciente.colonia"
                    label="Colonia"
                    className="col-span-1"
                />
                <FormField
                    component={Input}
                    name="paciente.codigoPostal"
                    label="Código postal"
                    className="md:col-span-1 row-span-4"
                />
            </div>
        </>
    );
};
