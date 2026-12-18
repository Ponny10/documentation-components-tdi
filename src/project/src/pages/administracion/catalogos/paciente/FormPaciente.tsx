import { useDispatch, useSelector } from 'react-redux';
import type { z } from 'zod';
import type { ReactNode } from 'react';

import { actions } from 'store/slices';
import { FormCatalogo } from '../general/FormCatalogo';
import { SchemaFieldsProvider, SchemaFormField } from 'components/Form/SchemaFormField';
import { getSchemaFieldPresentation } from 'components/Form/schemaFields';
import { schemaPaciente } from './schemaPaciente';
import { schemaEdicionPacientePrivadoV1, schemaPacientePrivadoV1 } from './schemaPacientePrivadoV1';
import { resolveEndpointVersion, type privados } from 'utils/apiEndpoints';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Checkbox from 'components/CheckBox';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import { Text } from 'components/Text';
import type { _FormPacienteProps } from 'models/administracion/catalogos/paciente';
import type { RootState } from 'store/index';
import { SchemaUbicacionInputs } from 'src/shared/general/UbicacionInputs';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import { DiagnosticoSelect } from 'src/shared/catalogos/DiagnosticoSelect';

type OperacionFormularioPaciente = 'create' | 'update';
const formularioHabitual = {
    schemaVisible: schemaPaciente,
    schemaGuardado: schemaPaciente.transform((data) => ({ version: 'habitual' as const, data })),
};

const formulariosPaciente = {
    create: {
        habitual: formularioHabitual,
        v1: {
            schemaVisible: schemaPacientePrivadoV1,
            schemaGuardado: schemaPacientePrivadoV1.transform((data) => ({
                version: 'v1' as const,
                operacion: 'create' as const,
                data,
            })),
        },
    },
    update: {
        habitual: formularioHabitual,
        v1: {
            schemaVisible: schemaEdicionPacientePrivadoV1,
            schemaGuardado: schemaEdicionPacientePrivadoV1.transform((data) => ({
                version: 'v1' as const,
                operacion: 'update' as const,
                data,
            })),
        },
    },
} satisfies {
    [Operacion in OperacionFormularioPaciente]: {
        [Version in 'habitual' | keyof (typeof privados.paciente)[Operacion]]: {
            schemaVisible: z.ZodObject;
            schemaGuardado: z.ZodType<{ version: Version; data: unknown }>;
        };
    };
};

type FormulariosPaciente = typeof formulariosPaciente;
type FormularioPaciente = {
    [
        Operacion in OperacionFormularioPaciente
    ]: FormulariosPaciente[Operacion][keyof FormulariosPaciente[Operacion]];
}[OperacionFormularioPaciente];
type PacienteFormInput = z.input<FormularioPaciente['schemaVisible']>;
type PacienteFormOutput = z.output<FormularioPaciente['schemaGuardado']>;

const PacienteFields = ({
    presentation,
    children,
}: {
    presentation: (name: string) => ReturnType<typeof getSchemaFieldPresentation>;
    children: ReactNode;
}) => (
    <SchemaFieldsProvider value={presentation}>
        <div className="grid grid-cols-3 auto-rows-auto gap-2 mt-0 max-h-[calc(90vh-12rem)] overflow-y-auto pr-2">
            {children}
        </div>
    </SchemaFieldsProvider>
);

export const FormPaciente = ({ onClose, catalog }: _FormPacienteProps) => {
    const dispatch = useDispatch();
    const { schemaVisible, schemaGuardado } = catalog
        ? formulariosPaciente.update[resolveEndpointVersion('paciente', 'update') ?? 'habitual']
        : formulariosPaciente.create[resolveEndpointVersion('paciente', 'create') ?? 'habitual'];

    const { tipoDerechoHabienteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDerechoHabienteReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );
    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );
    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );
    const { estadosCivilesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estadosCivilReducer,
    );
    const { convenioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.convenioReducer,
    );
    const { procedenciaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.procedenciaReducer,
    );
    const { ocupacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.ocupacionReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );
    const { especialidadesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.especialidadesReducer,
    );

    const handleAdd = (alta: PacienteFormOutput) => {
        if (alta.version === 'v1' && alta.operacion !== 'create') return;
        dispatch(actions.administracion.catalogos.pacienteActions.addPaciente(alta));
    };

    const handleUpdate = (edicion: PacienteFormOutput) => {
        if (!catalog || (edicion.version === 'v1' && edicion.operacion !== 'update')) return;

        dispatch(
            actions.administracion.catalogos.pacienteActions.updatePaciente({
                catalogItemId: catalog.pacienteId,
                ...edicion,
            }),
        );
    };

    return (
        <FormCatalogo<PacienteFormInput, PacienteFormOutput>
            schema={schemaGuardado}
            defaultValues={{
                clave: catalog?.clave ?? '',
                idee: catalog?.idee ?? '',
                nss: catalog?.nss ?? '',
                agregadoMedico: catalog?.agregadoMedico ?? '',
                registroPatronal: catalog?.registroPatronal ?? '',
                curp: catalog?.curp ?? '',
                nombre: catalog?.nombre ?? '',
                apPaterno: catalog?.apellidoPaterno ?? '',
                apMaterno: catalog?.apellidoMaterno ?? '',
                tipoDerechoHabienteFk: catalog?.tipoDerechoHabienteFk ?? undefined,
                fechaNacimiento: catalog?.fechaNacimiento ?? '',
                fechaDefuncion: catalog?.fechaDefuncion ?? null,
                sexoFk: catalog?.sexoFk ?? undefined,
                procedenciaFk: catalog?.procedenciaFk ?? undefined,
                convenioFk: catalog?.convenioFk ?? undefined,
                ocupacionFk: catalog?.ocupacionFk ?? undefined,
                estadoCivilFk: catalog?.estadoCivilFk ?? undefined,
                unidadMedicaFk: catalog?.unidadMedicaFk ?? undefined,
                especialidadFk: catalog?.especialidadFk ?? undefined,
                diagnosticoFk: catalog?.diagnosticoFk ?? undefined,
                paisNacimientoFk: catalog?.paisNacimientoFk ?? undefined,
                estadoNacimientoFk: catalog?.estadoNacimientoFk ?? undefined,
                municipioNacimientoFk: catalog?.municipioNacimientoFk ?? undefined,
                localidadNacimientoFk: catalog?.localidadNacimientoFk ?? undefined,
                pais5añosFk: catalog?.pais5añosFk ?? undefined,
                estado5añosFk: catalog?.estado5añosFk ?? undefined,
                municipio5añosFk: catalog?.municipio5añosFk ?? undefined,
                localidad5añosFk: catalog?.localidad5añosFk ?? undefined,
                paisFk: catalog?.paisFk ?? undefined,
                estadoFk: catalog?.estadoFk ?? undefined,
                municipioFk: catalog?.municipioFk ?? undefined,
                localidadFk: catalog?.localidadFk ?? undefined,
                colonia: catalog?.colonia ?? '',
                numExt: catalog?.numExt ?? '',
                numInt: catalog?.numInt ?? '',
                codigoPostal: catalog?.codigoPostal ?? '',
                calle: catalog?.calle ?? '',
                telefono: catalog?.telefono ?? '',
                celular: catalog?.celular ?? '',
                email: catalog?.email ?? '',
                registradoCsi: catalog?.registradoCsi ?? false,
                grupoSanguineoFk: catalog?.grupoSanguineoFk ?? undefined,
                grupoRhFk: catalog?.grupoRhfk ?? undefined,
                cama: catalog?.cama ?? '',
                comentarios: catalog?.comentarios ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            {({ watch }) => {
                const tipoDerechoHabienteFk = watch('tipoDerechoHabienteFk');
                const grupoSanguineoFk = watch('grupoSanguineoFk');
                const grupoRhFk = watch('grupoRhFk');
                const field = (name: string) =>
                    getSchemaFieldPresentation(schemaVisible.shape, name, tipoDerechoHabienteFk);

                return (
                    <PacienteFields presentation={field}>
                        {/* Datos generales */}
                        <Text custom className="col-span-3 text-base-700 font-medium text-sm">
                            Datos generales
                        </Text>
                        <SchemaFormField
                            component={Input}
                            name="clave"
                            label="Clave"
                            placeholder="Clave"
                        />
                        <SchemaFormField
                            component={Input}
                            name="nombre"
                            maskType="nombrePersona"
                            label="Nombre"
                            placeholder="Nombre"
                        />
                        <SchemaFormField
                            component={Input}
                            name="apPaterno"
                            maskType="nombrePersona"
                            label="Apellido paterno"
                            placeholder="Apellido paterno"
                        />
                        <SchemaFormField
                            component={Input}
                            name="apMaterno"
                            maskType="nombrePersona"
                            label="Apellido materno"
                            placeholder="Apellido materno"
                        />
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="sexoFk"
                            label="Sexo"
                            placeholder="Selecciona"
                            options={
                                sexoCombo
                                    ? sexoCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            component={Input}
                            name="fechaNacimiento"
                            label="Fecha de nacimiento"
                            placeholder="dd/mm/aaaa"
                            type="date"
                        />
                        <SchemaFormField
                            component={Input}
                            name="fechaDefuncion"
                            label="Fecha de defunción"
                            placeholder="dd/mm/aaaa"
                            type="date"
                        />
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="estadoCivilFk"
                            label="Estado civil"
                            placeholder="Selecciona"
                            options={
                                estadosCivilesCombo
                                    ? estadosCivilesCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="ocupacionFk"
                            label="Ocupación"
                            placeholder="Selecciona"
                            options={
                                ocupacionesCombo
                                    ? ocupacionesCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            component={Input}
                            name="curp"
                            label="CURP"
                            placeholder="CURP"
                        />

                        <Divider className="col-span-3 my-2" />

                        {/* Derechohabiencia y afiliación */}
                        <Text custom className="col-span-3 text-base-700 font-medium text-sm">
                            Derechohabiencia y afiliación
                        </Text>
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="tipoDerechoHabienteFk"
                            label="Tipo derechohabiente"
                            placeholder="Selecciona"
                            options={
                                tipoDerechoHabienteCombo
                                    ? tipoDerechoHabienteCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            component={Input}
                            name="idee"
                            label="IDEE"
                            placeholder="IDEE"
                        />
                        <SchemaFormField
                            component={Input}
                            name="nss"
                            label="NSS"
                            placeholder="NSS"
                        />
                        <SchemaFormField
                            component={Input}
                            name="agregadoMedico"
                            label="Agregado médico"
                            placeholder="Agregado médico"
                        />
                        <SchemaFormField
                            component={Input}
                            name="registroPatronal"
                            label="Registro patronal"
                            placeholder="Registro patronal"
                        />
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="unidadMedicaFk"
                            label="Unidad médica"
                            placeholder="Selecciona"
                            options={
                                unidadMedicaCombo
                                    ? unidadMedicaCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />

                        <div className="flex items-end">
                            <SchemaFormField
                                component={Checkbox}
                                name="registradoCsi"
                                label="Registrado CSI"
                            />
                        </div>

                        <Divider className="col-span-3 my-2" />

                        {(field('convenioFk').visible || field('procedenciaFk').visible) && (
                            <>
                                <Text className="col-span-3 text-base-700 font-medium text-sm">
                                    No derecho habiente
                                </Text>

                                <SchemaFormField
                                    component={SelectConBusqueda}
                                    name="convenioFk"
                                    label="Convenio"
                                    placeholder="Selecciona"
                                    options={
                                        convenioCombo
                                            ? convenioCombo.data.map((item) => ({
                                                  label: item.descripcion,
                                                  value: item.id,
                                              }))
                                            : []
                                    }
                                />

                                <SchemaFormField
                                    component={SelectConBusqueda}
                                    name="procedenciaFk"
                                    label="Procedencia"
                                    placeholder="Selecciona"
                                    options={
                                        procedenciaCombo
                                            ? procedenciaCombo.data.map((item) => ({
                                                  label: item.descripcion,
                                                  value: item.id,
                                              }))
                                            : []
                                    }
                                />

                                <Divider className="col-span-3 my-2" />
                            </>
                        )}

                        {/* Datos clínicos */}
                        <Text custom className="col-span-3 text-base-700 font-medium text-sm">
                            Datos clínicos
                        </Text>
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="especialidadFk"
                            label="Especialidad"
                            placeholder="Selecciona"
                            options={
                                especialidadesCombo
                                    ? especialidadesCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            component={DiagnosticoSelect}
                            name="diagnosticoFk"
                            label="Diagnóstico"
                            placeholder="Selecciona"
                        />
                        <SchemaFormField
                            component={Input}
                            name="cama"
                            label="Cama"
                            placeholder="Cama"
                        />

                        <Divider className="col-span-3 my-2" />

                        {/* Grupo sanguíneo */}
                        <Text custom className="col-span-3 text-base-700 font-medium text-sm">
                            Grupo sanguíneo
                        </Text>
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="grupoSanguineoFk"
                            label="Grupo sanguíneo"
                            placeholder="Selecciona"
                            options={
                                grupoSanguineoCombo
                                    ? grupoSanguineoCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="grupoRhFk"
                            label="Grupo RH"
                            placeholder="Selecciona"
                            options={
                                grupoRhCombo
                                    ? grupoRhCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <div className="flex items-end justify-center">
                            <TipoSangre
                                grupoSanguineoFk={
                                    grupoSanguineoFk
                                        ? (grupoSanguineoFk as GrupoSanguineo)
                                        : undefined
                                }
                                grupoRHFk={grupoRhFk ? (grupoRhFk as GrupoRH) : undefined}
                                size={64}
                                fontSize={24}
                                borderRadius={10}
                            />
                        </div>

                        <Divider className="col-span-3 my-2" />

                        <SchemaUbicacionInputs<PacienteFormInput>
                            context="paciente-catalogo-nacimiento"
                            title="Lugar de nacimiento"
                            paisField="paisNacimientoFk"
                            estadoField="estadoNacimientoFk"
                            municipioField="municipioNacimientoFk"
                            localidadField="localidadNacimientoFk"
                        />

                        <Divider className="col-span-3 my-2" />

                        <SchemaUbicacionInputs<PacienteFormInput>
                            context="paciente-catalogo-5anios"
                            title="Domicilio hace 5 años"
                            paisField="pais5añosFk"
                            estadoField="estado5añosFk"
                            municipioField="municipio5añosFk"
                            localidadField="localidad5añosFk"
                        />

                        <Divider className="col-span-3 my-2" />

                        <SchemaUbicacionInputs<PacienteFormInput>
                            context="paciente-catalogo-actual"
                            title="Domicilio actual"
                            paisField="paisFk"
                            estadoField="estadoFk"
                            municipioField="municipioFk"
                            localidadField="localidadFk"
                        />
                        <SchemaFormField
                            component={Input}
                            name="calle"
                            label="Calle"
                            placeholder="Calle"
                            className="col-span-2"
                        />
                        <SchemaFormField
                            component={Input}
                            name="numExt"
                            label="Número exterior"
                            placeholder="Número exterior"
                        />
                        <SchemaFormField
                            component={Input}
                            name="numInt"
                            label="Número interior"
                            placeholder="Número interior"
                        />
                        <SchemaFormField
                            component={Input}
                            name="colonia"
                            label="Colonia"
                            placeholder="Colonia"
                        />
                        <SchemaFormField
                            component={Input}
                            name="codigoPostal"
                            label="Código postal"
                            placeholder="Código postal"
                        />

                        <Divider className="col-span-3 my-2" />

                        {/* Contacto */}
                        <Text custom className="col-span-3 text-base-700 font-medium text-sm">
                            Contacto
                        </Text>
                        <SchemaFormField
                            component={Input}
                            name="telefono"
                            label="Teléfono"
                            placeholder="Teléfono"
                        />
                        <SchemaFormField
                            component={Input}
                            name="celular"
                            label="Celular"
                            placeholder="Celular"
                        />
                        <SchemaFormField
                            component={Input}
                            name="email"
                            label="Correo electrónico"
                            placeholder="correo@ejemplo.com"
                        />

                        <Divider className="col-span-3 my-2" />

                        {/* Comentarios */}
                        <SchemaFormField
                            component={Input}
                            name="comentarios"
                            label="Comentarios"
                            placeholder="Comentarios"
                            className="col-span-3"
                        />
                    </PacienteFields>
                );
            }}
        </FormCatalogo>
    );
};
