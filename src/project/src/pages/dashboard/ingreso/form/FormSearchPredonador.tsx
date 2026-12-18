import { useSelector } from 'react-redux';

import { SchemaFieldsProvider, SchemaFormField } from 'components/Form/SchemaFormField';
import { getSchemaFieldPresentation } from 'components/Form/schemaFields';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Input } from 'components/Input';
import { Section } from 'components/Section';
import type { _InputProps } from 'models/components/input';
import type { RootState } from 'store/index';
import type { _SelectProps } from 'models/components/select';
import type { getSchemaBuscarPredonador } from './schemaBuscarPredonador';

export const FormBuscarPredonador = ({
    schema,
}: {
    schema: ReturnType<typeof getSchemaBuscarPredonador>;
}) => {
    const { tipoDerechoHabienteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDerechoHabienteReducer,
    );

    return (
        <SchemaFieldsProvider value={(name) => getSchemaFieldPresentation(schema.shape, name)}>
            <div>
                <Section text="Búsqueda por Cita" />
                <div className="flex items-center gap-2 my-2">
                    <SchemaFormField<_InputProps>
                        component={Input}
                        name="idCita"
                        placeholder="Id de la Cita"
                        label="Id Cita"
                        className="flex-1"
                    />
                </div>
                <Section text="Búsqueda" />
                <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-2 items-end  mt-2">
                    <SchemaFormField<_SelectProps>
                        name="tipoDerechoHabiente"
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
                        inputMode="numeric"
                        maxLength={10}
                        maskType="nss"
                        textTransform="none"
                        className="md:col-span-1 row-span-4"
                    />
                    <SchemaFormField<_InputProps>
                        name="agregadoMedico"
                        component={Input}
                        placeholder="Agregado médico"
                        label="Agregado médico"
                        maxLength={8}
                        maskType="agregadoMedico"
                        textTransform="uppercase"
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
