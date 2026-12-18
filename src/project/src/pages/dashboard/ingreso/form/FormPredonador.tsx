import { useEffect } from 'react';

import { useFormContext } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { calculateAge, generateCurp } from 'utils/personData';
import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import BiometricsManager from './BiometricsManager';
import DatePickerInput from 'components/DatePicker';
import { Input } from 'components/Input';
import { Section } from 'components/Section';
import { Svg } from 'components/Svg';
import type { _InputProps } from 'models/components/input';
import type { AppDispatch, RootState } from 'store/index';
import type { _SchemaIngreso } from 'models/dashboard/ingreso/FormIngreso';
import { getMayorEdad } from 'src/utils/constants';
import UbicacionInputs from 'src/shared/general/UbicacionInputs';

type _FormPredonadorProps = {
    dispatch: AppDispatch;
    donationType?: string;
    mostrarAfiliacion: boolean;
    id?: string | number;
    onSubmit: (data: any) => void;
    showModalPredonador: () => void;
};

const toOptions = (combo: _CatalogEntry | null | undefined) =>
    combo?.data.map((item) => ({ label: item.descripcion, value: item.id })) ?? [];

export const FormPredonador = ({
    dispatch,
    donationType,
    mostrarAfiliacion,
    showModalPredonador,
}: _FormPredonadorProps) => {
    const { donadorSelect } = useSelector(
        (state: RootState) => state.dashboard.ingreso.formIngreso,
    );

    const catalogos = (state: RootState) => state.administracion.catalogos;

    const { sexoCombo } = useSelector((state: RootState) => catalogos(state).sexoReducer);
    const { tipoDerechoHabienteCombo } = useSelector(
        (state: RootState) => catalogos(state).tipoDerechoHabienteReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => catalogos(state).grupoSanguineoReducer,
    );
    const { grupoRhCombo } = useSelector((state: RootState) => catalogos(state).grupoRHReducer);
    const { documentosCombo } = useSelector(
        (state: RootState) => catalogos(state).documentosReducer,
    );
    const { estadosCivilesCombo } = useSelector(
        (state: RootState) => catalogos(state).estadosCivilReducer,
    );
    const { escolaridadesCombo } = useSelector(
        (state: RootState) => catalogos(state).escolaridadReducer,
    );
    const { religionesCombo } = useSelector(
        (state: RootState) => catalogos(state).religionesReducer,
    );
    const { ocupacionesCombo } = useSelector(
        (state: RootState) => catalogos(state).ocupacionReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => catalogos(state).unidadMedicaReducer,
    );
    const { tipoExtraccionCombo } = useSelector(
        (state: RootState) => catalogos(state).tipoExtraccionReducer,
    );
    const { tipoDonacionCombo } = useSelector(
        (state: RootState) => catalogos(state).tipoDonacionReducer,
    );
    const { parentescosCombo } = useSelector(
        (state: RootState) => catalogos(state).parentescoReducer,
    );
    const { tipoUsoTerapeuticoCombo } = useSelector(
        (state: RootState) => catalogos(state).tipoUsoTerapeuticoReducer,
    );
    const { convenioCombo } = useSelector((state: RootState) => catalogos(state).convenioReducer);
    const { procedenciaCombo } = useSelector(
        (state: RootState) => catalogos(state).procedenciaReducer,
    );

    const { getValues, setValue, reset, watch, clearErrors } = useFormContext<_SchemaIngreso>();

    const handleReset = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
        e.preventDefault();
        reset({
            ...getValues(),
            donador: {
                ...getValues().donador,
                agregadoMedico: '',
                apMaterno: '',
                apPaterno: '',
                calle: '',
                celular: '',
                codigoPostal: '',
                colonia: '',
                curp: '',
                documentoFk: 0,
                domicilioEmpresa: '',
                edad: '',
                email: '',
                empresa: '',
                escolaridadFk: 0,
                grupoRhfk: 0,
                grupoSanguineoFk: 0,
                estado5añosFk: 0,
                estadoCivilFk: 0,
                estadoFk: 0,
                estadoNacimientoFk: 0,
                fechaNacimiento: undefined,
                idee: '',
                identificacion: '',
                localidad5añosFk: 0,
                localidadFk: 0,
                localidadNacimientoFk: 0,
                municipio5añosFk: 0,
                municipioFk: 0,
                municipioNacimientoFk: 0,
                nombre: '',
                nombreReferencia: '',
                nss: '',
                numExt: '',
                numInt: '',
                ocupacionFk: 0,
                pais5añosFk: 0,
                paisFk: 0,
                paisNacimientoFk: 0,
                religionFk: 0,
                sexoFk: 0,
                telefono: '',
                telefonoEmpresa: '',
                telefonoReferencia: '',
                tipoDerechoHabienteFk: 0,
                unidadMedicaFk: 0,
            },
        });
        dispatch(actions.dashboard.ingreso.formIngreso.resetDonadorSelect());
    };

    const { fechaNacimiento, apMaterno, apPaterno, nombre, sexoFk, tipoDerechoHabienteFk } =
        watch().donador;

    const requiresImssData = tipoDerechoHabienteFk === 1 || tipoDerechoHabienteFk === 2;

    useEffect(() => {
        if (!donationType) {
            setValue('ingreso.parentescoFk', null);
        }
    }, [donationType, setValue]);

    useEffect(() => {
        setValue('donador.edad', calculateAge(fechaNacimiento));
    }, [fechaNacimiento, setValue]);

    useEffect(() => {
        if (donadorSelect?.donadorId) return;

        const sexoDescripcion = sexoCombo?.data.find((item) => item.id === sexoFk)?.descripcion;

        setValue(
            'donador.curp',
            generateCurp({
                nombre,
                apPaterno,
                apMaterno,
                fechaNacimiento,
                sexo: sexoDescripcion,
            }),
        );
    }, [
        apMaterno,
        apPaterno,
        donadorSelect?.donadorId,
        fechaNacimiento,
        nombre,
        setValue,
        sexoCombo,
        sexoFk,
    ]);

    useEffect(() => {
        if (mostrarAfiliacion && !requiresImssData) {
            setValue('donador.nss', '');
            setValue('donador.agregadoMedico', '');
            clearErrors(['donador.nss', 'donador.agregadoMedico']);
        }
    }, [mostrarAfiliacion, requiresImssData, setValue, clearErrors]);

    return (
        <>
            <div className="flex gap-2">
                <div className="flex-1 basis-5/6">
                    <Section text={mostrarAfiliacion ? 'Registro IMSS' : 'Grupo sanguíneo'} />
                    <div className="grid grid-cols-6 gap-2 mb-2">
                        {mostrarAfiliacion && (
                            <>
                                <FormField
                                    name="donador.tipoDerechoHabienteFk"
                                    label="Tipo derechohabiente"
                                    component={SelectConBusqueda}
                                    required
                                    options={toOptions(tipoDerechoHabienteCombo)}
                                    errorDisplay="tooltip"
                                />
                                <FormField
                                    component={Input}
                                    name="donador.nss"
                                    label="NSS"
                                    maxLength={10}
                                    maskType="nss"
                                    textTransform="uppercase"
                                    required={requiresImssData}
                                    errorDisplay="tooltip"
                                />
                                <FormField
                                    component={Input}
                                    name="donador.agregadoMedico"
                                    label="Agregado médico"
                                    maskType="agregadoMedico"
                                    textTransform="uppercase"
                                    required={requiresImssData}
                                    errorDisplay="tooltip"
                                />
                            </>
                        )}
                        <FormField
                            component={SelectConBusqueda}
                            name="donador.grupoSanguineoFk"
                            label="Gpo sanguineo"
                            options={toOptions(grupoSanguineoCombo)}
                        />
                        <FormField
                            component={SelectConBusqueda}
                            name="donador.grupoRhfk"
                            label="Rh"
                            options={toOptions(grupoRhCombo)}
                        />
                        {mostrarAfiliacion && (
                            <FormField
                                component={Input}
                                name="donador.idee"
                                label="IDEE"
                                required
                                errorDisplay="tooltip"
                            />
                        )}
                    </div>
                    {mostrarAfiliacion && Number(tipoDerechoHabienteFk) === 3 && (
                        <>
                            <Section text="No derechohabiente" />
                            <div className="grid grid-cols-5 gap-2 mb-2">
                                <FormField
                                    name="donador.procedenciaFk"
                                    label="Clave de procedencia"
                                    component={SelectConBusqueda}
                                    options={toOptions(procedenciaCombo)}
                                    required={Number(tipoDerechoHabienteFk) === 3}
                                    errorDisplay="tooltip"
                                />
                                <FormField
                                    component={SelectConBusqueda}
                                    name="donador.convenioFk"
                                    label="Tipo de convenio"
                                    options={toOptions(convenioCombo)}
                                    required={Number(tipoDerechoHabienteFk) === 3}
                                    errorDisplay="tooltip"
                                />
                                <FormField
                                    component={Input}
                                    name="donador.observaciones"
                                    label="Observaciones"
                                    className="col-span-3"
                                    required={Number(tipoDerechoHabienteFk) === 3}
                                    errorDisplay="tooltip"
                                />
                            </div>
                        </>
                    )}
                    <Section
                        text="Información del PreDonador"
                        rightIcon={
                            <div className="flex flex-wrap items-center gap-2  ">
                                <Svg
                                    name="search"
                                    onClick={showModalPredonador}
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
                    <div className="grid grid-cols-9 gap-1">
                        <div className="grid grid-cols-3 col-span-3 gap-1">
                            <FormField<_InputProps>
                                component={Input}
                                name="donador.apPaterno"
                                maskType="nombrePersona"
                                label="Primer apellido"
                                required
                                errorDisplay="tooltip"
                            />
                            <FormField
                                component={Input}
                                name="donador.apMaterno"
                                maskType="nombrePersona"
                                label="Segundo apellido"
                                errorDisplay="tooltip"
                            />
                            <FormField
                                component={Input}
                                name="donador.nombre"
                                maskType="nombrePersona"
                                label="Nombre"
                                required
                                errorDisplay="tooltip"
                            />
                        </div>
                        <div className="grid grid-cols-5 col-span-6 gap-1">
                            <FormField
                                component={DatePickerInput}
                                name="donador.fechaNacimiento"
                                label="Fecha nacimiento"
                                maxDate={getMayorEdad()}
                                inputReadOnly
                                className="col-span-1"
                                required
                                errorDisplay="tooltip"
                            />
                            <FormField
                                component={Input}
                                name="donador.edad"
                                label="Edad"
                                disabled
                            />
                            <FormField
                                className="col-span-1"
                                component={SelectConBusqueda}
                                label="Sexo"
                                name="donador.sexoFk"
                                required
                                options={toOptions(sexoCombo)}
                                errorDisplay="tooltip"
                            />
                            <FormField
                                component={Input}
                                name="donador.curp"
                                label="CURP"
                                className="col-span-2"
                                required
                                errorDisplay="tooltip"
                            />
                        </div>
                    </div>
                    <Section text="Lugar de nacimiento" />
                    <div className="grid grid-cols-4 gap-1">
                        <UbicacionInputs<_SchemaIngreso>
                            context="PredonadorNacimiento"
                            paisField="donador.paisNacimientoFk"
                            estadoField="donador.estadoNacimientoFk"
                            municipioField="donador.municipioNacimientoFk"
                            localidadField="donador.localidadNacimientoFk"
                            required={{ pais: true, estado: true }}
                            errorDisplay="tooltip"
                        />
                    </div>
                </div>
                <div className="basis-1/5">
                    <BiometricsManager />
                </div>
            </div>
            <Section text="Lugar de residencia actual" />
            <div className="grid grid-cols-9 gap-1">
                <div className="grid grid-cols-4 col-span-4 gap-1">
                    <UbicacionInputs<_SchemaIngreso>
                        context="PredonadorActual"
                        paisField="donador.paisFk"
                        estadoField="donador.estadoFk"
                        municipioField="donador.municipioFk"
                        localidadField="donador.localidadFk"
                        required={{ pais: true, estado: true }}
                        errorDisplay="tooltip"
                    />
                </div>
                <FormField
                    component={Input}
                    name="donador.calle"
                    label="Calle"
                    required
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="donador.numExt"
                    label="Número exterior"
                    maxLength={8}
                    required
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="donador.numInt"
                    label="Número interior"
                    maxLength={8}
                />
                <FormField
                    component={Input}
                    name="donador.colonia"
                    label="Colonia"
                    required
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="donador.codigoPostal"
                    label="Código postal"
                    required
                    maskType="codigoPostal"
                    errorDisplay="tooltip"
                />
            </div>
            <Section text="Lugar residencial hace 5 años" />
            <div className="grid grid-cols-4 gap-1">
                <UbicacionInputs<_SchemaIngreso>
                    context="Predonador5Anios"
                    paisField="donador.pais5añosFk"
                    estadoField="donador.estado5añosFk"
                    municipioField="donador.municipio5añosFk"
                    localidadField="donador.localidad5añosFk"
                    required={{ pais: true, estado: true }}
                    errorDisplay="tooltip"
                />
            </div>
            <Section text="Información adicional" />
            <div className="grid grid-cols-6 gap-1">
                <FormField
                    name="donador.documentoFk"
                    label="Documento"
                    component={SelectConBusqueda}
                    options={toOptions(documentosCombo)}
                    className="md:col-span-1"
                />
                <FormField
                    component={Input}
                    name="donador.identificacion"
                    label="Identificación"
                    className="md:col-span-1"
                />
                <FormField
                    name="donador.estadoCivilFk"
                    label="Estado civil"
                    required
                    component={SelectConBusqueda}
                    options={toOptions(estadosCivilesCombo)}
                    className="md:col-span-1"
                    errorDisplay="tooltip"
                />
                <FormField
                    name="donador.escolaridadFk"
                    label="Escolaridad"
                    required
                    component={SelectConBusqueda}
                    options={toOptions(escolaridadesCombo)}
                    className="md:col-span-1"
                    errorDisplay="tooltip"
                />
                <FormField
                    name="donador.religionFk"
                    label="Religión"
                    required
                    component={SelectConBusqueda}
                    options={toOptions(religionesCombo)}
                    className="md:col-span-1"
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="donador.email"
                    label="Correo electronico"
                    className="md:col-span-1"
                />
                <FormField
                    component={Input}
                    name="donador.telefono"
                    label="Teléfono"
                    className="md:col-span-1"
                    maskType="phone"
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="donador.celular"
                    label="Celular"
                    className="md:col-span-1"
                    maskType="phone"
                />
                <FormField
                    component={Input}
                    name="donador.nombreReferencia"
                    label="Nombre completo de referencia"
                    required
                    className="md:col-span-1"
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="donador.telefonoReferencia"
                    label="Referencia telefónica"
                    required
                    className="md:col-span-1"
                    maskType="phone"
                    errorDisplay="tooltip"
                />
                <FormField
                    name="donador.ocupacionFk"
                    label="Ocupación"
                    required
                    component={SelectConBusqueda}
                    options={toOptions(ocupacionesCombo)}
                    className="md:col-span-1"
                    errorDisplay="tooltip"
                />
                <FormField
                    component={Input}
                    name="donador.empresa"
                    label="Empresa"
                    className="md:col-span-1"
                />
                <FormField
                    component={Input}
                    name="donador.domicilioEmpresa"
                    label="Domicilio de empresa"
                    className="md:col-span-1"
                />
                <FormField
                    component={Input}
                    name="donador.telefonoEmpresa"
                    label="Teléfono de empresa"
                    className="md:col-span-1"
                    maskType="phone"
                />
                <FormField
                    component={SelectConBusqueda}
                    name="donador.unidadMedicaFk"
                    label="Unidad médica"
                    options={toOptions(unidadMedicaCombo)}

                    className="md:col-span-1"
                />
            </div>
            <Section text="Donación" />
            <div className="grid grid-cols-6 gap-1 mb-4">
                <FormField
                    name="ingreso.tipoExtraccionFk"
                    label="Tipo de extracción"
                    required
                    component={SelectConBusqueda}
                    options={toOptions(tipoExtraccionCombo)}
                    className="md:col-span-1"
                    errorDisplay="tooltip"
                />
                <FormField
                    name="ingreso.tipoDonacionFk"
                    label="Tipo donación"
                    required
                    component={SelectConBusqueda}
                    options={toOptions(tipoDonacionCombo)}
                    className="md:col-span-1"
                    errorDisplay="tooltip"
                />
                <FormField
                    disabled={
                        donationType === undefined ||
                        donationType === 'altruista' ||
                        donationType === 'autóloga'
                    }
                    name="ingreso.parentescoFk"
                    label="Parentesco"
                    component={SelectConBusqueda}
                    options={toOptions(parentescosCombo)}
                    className="md:col-span-1"
                />
                <FormField
                    name="ingreso.tipoUsoTerapeuticoFk"
                    label="Uso terapéutico"
                    component={SelectConBusqueda}
                    options={toOptions(tipoUsoTerapeuticoCombo)}
                    className="md:col-span-1"
                />
            </div>
        </>
    );
};
