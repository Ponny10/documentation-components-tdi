import { useEffect, type ReactNode } from 'react';
import type { z } from 'zod';
import { parseISO } from 'date-fns';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { FormCatalogo } from '../general/FormCatalogo';
import { SchemaFieldsProvider, SchemaFormField } from 'components/Form/SchemaFormField';
import { getSchemaFieldPresentation } from 'components/Form/schemaFields';
import { Input } from 'components/Input';
import { schemaDonador, type _SchemaDonador } from './schemaDonador';
import { schemaDonadorPrivadoV1, schemaDonadorPrivadoV1Base } from './schemaDonadorPrivadoV1';
import { resolveEndpointVersion, type privados } from 'utils/apiEndpoints';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Text } from 'components/Text';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import BiometricsManager from 'pages/dashboard/ingreso/form/BiometricsManager';
import Checkbox from 'components/CheckBox';
import type {
    _AltaDonador,
    _FormDonadorProps,
} from 'models/administracion/catalogos/donador';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import type { RootState } from 'store/index';
import { SchemaUbicacionInputs } from 'src/shared/general/UbicacionInputs';
import DatePickerInput from 'components/DatePicker';
import { getMayorEdad } from 'src/utils/constants';

type VersionFormularioDonador =
    | 'habitual'
    | keyof typeof privados.donador.create
    | keyof typeof privados.donador.update;

const formulariosDonador = {
    habitual: {
        schemaVisible: schemaDonador,
        schemaGuardado: schemaDonador.transform((data) => ({ version: 'habitual' as const, data })),
        schemaEdicion: undefined,
    },
    v1: {
        schemaVisible: schemaDonadorPrivadoV1,
        schemaGuardado: schemaDonadorPrivadoV1.transform((data) => ({
            version: 'v1' as const,
            data,
        })),
        schemaEdicion: schemaDonadorPrivadoV1Base.transform((data) => ({
            version: 'v1' as const,
            data,
        })),
    },
} satisfies {
    [Version in VersionFormularioDonador]: {
        schemaVisible: z.ZodObject;
        schemaGuardado: z.ZodType<{ version: Version; data: unknown }>;
        schemaEdicion: z.ZodType<{ version: Version; data: unknown }> | undefined;
    };
};

type DonadorFormInput = z.input<
    (typeof formulariosDonador)[VersionFormularioDonador]['schemaVisible']
>;

type FieldPresentation = (name: string) => ReturnType<typeof getSchemaFieldPresentation>;

const DonadorFields = ({
    presentation,
    children,
}: {
    presentation: FieldPresentation;
    children: ReactNode;
}) => (
    <SchemaFieldsProvider value={presentation}>
        <div className="grid grid-cols-3 auto-rows-auto gap-2 mt-0 max-h-[calc(80vh-12rem)] overflow-y-auto pr-2">
            {children}
        </div>
    </SchemaFieldsProvider>
);

export const FormDonador = ({ onClose, catalog }: _FormDonadorProps) => {
    const dispatch = useDispatch();
    const version = resolveEndpointVersion('donador', catalog ? 'update' : 'create') ?? 'habitual';
    const { schemaVisible, schemaGuardado, schemaEdicion } = formulariosDonador[version];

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
    const { tipoDonadorCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDonadorReducer,
    );
    const { convenioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.convenioReducer,
    );
    const { documentosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.documentosReducer,
    );
    const { procedenciaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.procedenciaReducer,
    );
    const { escolaridadesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.escolaridadReducer,
    );
    const { religionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.religionesReducer,
    );
    const { ocupacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.ocupacionReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    useEffect(() => {
        if (catalog?.donadorId) {
            dispatch(
                actions.dashboard.ingreso.donadorBlobIngreso.getDonadorBlobById(catalog.donadorId),
            );
        }
    }, [catalog?.donadorId, dispatch]);

    const handleAdd = (alta: _AltaDonador<_SchemaDonador>) => {
        dispatch(actions.administracion.catalogos.donadorActions.addDonador(alta));
    };

    const handleUpdate = (edicion: _AltaDonador<_SchemaDonador>) => {
        if (!catalog) return;

        dispatch(
            actions.administracion.catalogos.donadorActions.updateDonador({
                ...edicion,
                catalogItemId: catalog.donadorId,
            }),
        );
    };

    return (
        <FormCatalogo<DonadorFormInput, _AltaDonador<_SchemaDonador>>
            schema={catalog ? (schemaEdicion ?? schemaGuardado) : schemaGuardado}
            defaultValues={{
                idee: catalog?.idee ?? '',
                nss: catalog?.nss ?? '',
                agregadoMedico: catalog?.agregadoMedico ?? '',
                registroPatronal: catalog?.registroPatronal ?? '',
                curp: catalog?.curp ?? '',
                nombre: catalog?.nombre ?? '',
                apPaterno: catalog?.apPaterno ?? '',
                apMaterno: catalog?.apMaterno ?? '',
                tipoDerechoHabienteFk: catalog?.tipoDerechoHabienteFk ?? undefined,
                fechaNacimiento: catalog?.fechaNacimiento
                    ? parseISO(catalog.fechaNacimiento.slice(0, 10))
                    : null,
                fechaDefuncion: catalog?.fechaDefuncion
                    ? parseISO(catalog.fechaDefuncion.slice(0, 10))
                    : null,
                grupoSanguineoFk: catalog?.grupoSanguineoFk ?? undefined,
                grupoRhfk: catalog?.grupoRhfk ?? undefined,
                identificacion: catalog?.identificacion ?? '',
                sexoFk: catalog?.sexoFk ?? undefined,
                procedenciaFk: catalog?.procedenciaFk ?? undefined,
                convenioFk: catalog?.convenioFk ?? undefined,
                documentoFk: catalog?.documentoFk ?? undefined,
                escolaridadFk: catalog?.escolaridadFk ?? undefined,
                religionFk: catalog?.religionFk ?? undefined,
                ocupacionFk: catalog?.ocupacionFk ?? undefined,
                estadoCivilFk: catalog?.estadoCivilFk ?? undefined,
                unidadMedicaFk: catalog?.unidadMedicaFk ?? undefined,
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
                telefonoReferencia: catalog?.telefonoReferencia ?? '',
                nombreReferencia: catalog?.nombreReferencia ?? '',
                empresa: catalog?.empresa ?? '',
                domicilioEmpresa: catalog?.domicilioEmpresa ?? '',
                telefonoEmpresa: catalog?.telefonoEmpresa ?? '',
                registroCsi: catalog?.registroCsi ?? false,
                tipoDonadorFk: catalog?.tipoDonadorFk ?? undefined,
                observaciones: catalog?.observaciones ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            {({ watch }) => {
                const tipoDerechoHabienteFk = watch('tipoDerechoHabienteFk');
                const grupoSanguineoFk = watch('grupoSanguineoFk');
                const grupoRhfk = watch('grupoRhfk');
                const field: FieldPresentation = (name) =>
                    getSchemaFieldPresentation(schemaVisible.shape, name, tipoDerechoHabienteFk);
                const showConvenio = field('convenioFk').visible;
                const showProcedencia = field('procedenciaFk').visible;
                const showObservaciones = field('observaciones').visible;

                return (
                    <DonadorFields presentation={field}>
                        {/* Datos generales */}
                        <Text
                            className="col-span-3 text-base-700 font-medium text-sm"
                            custom
                            text="Datos generales"
                        />
                        <SchemaFormField
                            component={Input}
                            name="nombre"
                            maskType="nombrePersona"
                            label="Nombre"
                            placeholder="Dante"
                        />
                        <SchemaFormField
                            component={Input}
                            name="apPaterno"
                            maskType="nombrePersona"
                            label="Primer Apellido"
                            placeholder="Torres"
                        />
                        <SchemaFormField
                            component={Input}
                            name="apMaterno"
                            maskType="nombrePersona"
                            label="Segundo Apellido"
                            placeholder="Cantú"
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
                            component={DatePickerInput}
                            name="fechaNacimiento"
                            label="Fecha de nacimiento"
                            placeholder="dd/mm/aaaa"
                            maxDate={getMayorEdad()}
                        />
                        <SchemaFormField
                            component={DatePickerInput}
                            name="fechaDefuncion"
                            label="Fecha de defunción"
                            placeholder="dd/mm/aaaa"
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
                            component={SelectConBusqueda}
                            name="religionFk"
                            label="Religión"
                            placeholder="Selecciona"
                            options={
                                religionesCombo
                                    ? religionesCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="escolaridadFk"
                            label="Escolaridad"
                            placeholder="Selecciona"
                            options={
                                escolaridadesCombo
                                    ? escolaridadesCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <SchemaFormField
                            component={Input}
                            name="identificacion"
                            label="Identificación"
                            placeholder="Identificación"
                        />
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="documentoFk"
                            label="Documento"
                            placeholder="Selecciona"
                            options={
                                documentosCombo
                                    ? documentosCombo.data.map((item) => ({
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
                        <Text className="col-span-3 text-base-700 font-medium text-sm">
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
                        <SchemaFormField component={Input} name="nss" label="NSS" placeholder="NSS" />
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
                        <SchemaFormField
                            component={SelectConBusqueda}
                            name="tipoDonadorFk"
                            label="Tipo de donador"
                            placeholder="Selecciona"
                            options={
                                tipoDonadorCombo
                                    ? tipoDonadorCombo.data.map((item) => ({
                                          label: item.descripcion,
                                          value: item.id,
                                      }))
                                    : []
                            }
                        />
                        <div className="flex items-end">
                            <SchemaFormField
                                component={Checkbox}
                                name="registroCsi"
                                label="Registro CSI"
                            />
                        </div>

                        <Divider className="col-span-3 my-2" />

                        {(showConvenio || showProcedencia) && (
                            <Text className="col-span-3 text-base-700 font-medium text-sm">
                                No derecho habiente
                            </Text>
                        )}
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
                        <SchemaFormField
                            component={Input}
                            name="observaciones"
                            label="Observaciones"
                            placeholder="Observaciones"
                            className="col-span-3"
                        />
                        {(showConvenio || showProcedencia || showObservaciones) && (
                            <Divider className="col-span-3 my-2" />
                        )}

                        {/* Grupo sanguíneo */}
                        <Text className="col-span-3 text-base-700 font-medium text-sm">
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
                            name="grupoRhfk"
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
                                grupoRHFk={grupoRhfk ? (grupoRhfk as GrupoRH) : undefined}
                                size={72}
                                fontSize={28}
                                borderRadius={10}
                            />
                        </div>

                        <Divider className="col-span-3 my-2" />

                        <SchemaUbicacionInputs<DonadorFormInput>
                            context="donador-catalogo-nacimiento"
                            title="Lugar de nacimiento"
                            paisField="paisNacimientoFk"
                            estadoField="estadoNacimientoFk"
                            municipioField="municipioNacimientoFk"
                            localidadField="localidadNacimientoFk"
                        />

                        <Divider className="col-span-3 my-2" />

                        <SchemaUbicacionInputs<DonadorFormInput>
                            context="donador-catalogo-5anios"
                            title="Domicilio hace 5 años"
                            paisField="pais5añosFk"
                            estadoField="estado5añosFk"
                            municipioField="municipio5añosFk"
                            localidadField="localidad5añosFk"
                        />

                        <Divider className="col-span-3 my-2" />

                        <SchemaUbicacionInputs<DonadorFormInput>
                            context="donador-catalogo-actual"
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
                        <Text className="col-span-3 text-base-700 font-medium text-sm">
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
                        <SchemaFormField
                            component={Input}
                            name="nombreReferencia"
                            label="Nombre de referencia"
                            placeholder="Nombre de referencia"
                        />
                        <SchemaFormField
                            component={Input}
                            name="telefonoReferencia"
                            label="Teléfono de referencia"
                            placeholder="Teléfono de referencia"
                        />

                        <Divider className="col-span-3 my-2" />

                        {/* Empresa */}
                        <Text className="col-span-3 text-base-700 font-medium text-sm">
                            Datos de empresa
                        </Text>
                        <SchemaFormField
                            component={Input}
                            name="empresa"
                            label="Empresa"
                            placeholder="Empresa"
                        />
                        <SchemaFormField
                            component={Input}
                            name="telefonoEmpresa"
                            label="Teléfono de empresa"
                            placeholder="Teléfono de empresa"
                        />
                        <SchemaFormField
                            component={Input}
                            name="domicilioEmpresa"
                            label="Domicilio de empresa"
                            placeholder="Domicilio de empresa"
                            className="col-span-3"
                        />

                        <Divider className="col-span-3 my-2" />

                        <Text className="col-span-3 text-base-700 font-medium text-sm">
                            Datos Biómetricos
                        </Text>
                        <div className="w-full flex justify-center items-center space-y-2 min-h-60">
                            <BiometricsManager />
                        </div>
                    </DonadorFields>
                );
            }}
        </FormCatalogo>
    );
};
