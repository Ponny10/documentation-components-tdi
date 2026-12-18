import { useSelector } from 'react-redux';

import { SchemaFieldsProvider, SchemaFormField } from 'components/Form/SchemaFormField';
import { getSchemaFieldPresentation } from 'components/Form/schemaFields';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Input } from 'components/Input';
import { Section } from 'components/Section';
import type { _InputProps } from 'models/components/input';
import type { RootState } from 'store/index';
import { type _SelectProps } from 'models/components/select';
import { schemaBuscarPaciente, type getSchemaBuscarPaciente } from './schemaBuscarPaciente';

export const FormSearchPaciente = ({
    schema = schemaBuscarPaciente,
}: { schema?: ReturnType<typeof getSchemaBuscarPaciente> }) => {
    const { tipoDerechoHabienteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDerechoHabienteReducer,
    );
    const presentation = (name: string) => getSchemaFieldPresentation(schema.shape, name);
    const muestraBusquedaCsi = ['tipoPaciente', 'nss', 'agregadoMedico', 'idee'].some(
        (name) => presentation(name).visible,
    );

    return (
        <SchemaFieldsProvider value={presentation}>
            <div>
                {muestraBusquedaCsi && (
                    <>
                        <Section text="Búsqueda CSI" />
                        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-2 my-2">
                            <SchemaFormField<_SelectProps>
                                name="tipoPaciente"
                                label="Tipo de paciente"
                                component={SelectConBusqueda}
                                options={
                                    tipoDerechoHabienteCombo
                                        ? tipoDerechoHabienteCombo.data.map((item) => ({
                                              label: item.descripcion,
                                              value: item.id,
                                          }))
                                        : []
                                }
                                className="md:col-span-1 row-span-4"
                            />
                            <SchemaFormField<_InputProps>
                                name="nss"
                                component={Input}
                                placeholder="NSS"
                                label="NSS"
                                textTransform="none"
                                className="md:col-span-1 row-span-4"
                            />
                            <SchemaFormField<_InputProps>
                                name="agregadoMedico"
                                component={Input}
                                placeholder="Agregado médico"
                                label="Agregado médico"
                                textTransform="none"
                                className="md:col-span-1 row-span-4"
                            />
                            <SchemaFormField<_InputProps>
                                name="idee"
                                component={Input}
                                placeholder="IDEE"
                                label="IDEE"
                                textTransform="none"
                                className="md:col-span-1 row-span-4"
                            />
                        </div>
                    </>
                )}
                <Section text="Búsqueda local" />
                <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 my-2">
                    <SchemaFormField<_InputProps>
                        name="apellidoPaterno"
                        maskType="nombrePersona"
                        component={Input}
                        placeholder="Primer apellido"
                        label="Primer apellido"
                        textTransform="none"
                        className="md:col-span-1 row-span-4"
                    />
                    <SchemaFormField<_InputProps>
                        name="apellidoMaterno"
                        maskType="nombrePersona"
                        component={Input}
                        placeholder="Segundo apellido"
                        label="Segundo apellido"
                        textTransform="none"
                        className="md:col-span-1 row-span-4"
                    />
                    <SchemaFormField<_InputProps>
                        name="nombre"
                        maskType="nombrePersona"
                        component={Input}
                        placeholder="Nombre"
                        label="Nombre"
                        textTransform="none"
                        className="md:col-span-1 row-span-4"
                    />
                </div>
            </div>
        </SchemaFieldsProvider>
    );
};
