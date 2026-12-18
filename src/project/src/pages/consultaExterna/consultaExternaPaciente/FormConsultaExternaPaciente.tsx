import { FormCatalogo } from 'pages/administracion/catalogos/general/FormCatalogo';
import { FormField } from 'components/Form/FormField';
import { TextArea } from 'components/TextArea';
import Checkbox from 'components/CheckBox';
import { Input } from 'components/Input';
import { schemaConsultaExternaPaciente } from './schemaConsultaExternaPaciente';
import type { _FormConsultaExternaPacienteProps } from 'models/consultaExterna/consultaExternaPaciente';

export const FormConsultaExternaPaciente = ({
    catalog,
    onClose,
}: _FormConsultaExternaPacienteProps) => {
    return (
        <FormCatalogo
            schema={schemaConsultaExternaPaciente}
            defaultValues={{
                agregadoMedico: catalog?.agregadoMedico ?? '',
                apMaterno: catalog?.apellidoMaterno ?? '',
                apPaterno: catalog?.apellidoPaterno ?? '',
                celular: catalog?.celular ?? '',
                clave: catalog?.clave ?? '',
                comentarios: catalog?.comentarios ?? '',
                curp: catalog?.curp ?? '',
                email: typeof catalog?.email === 'string' ? catalog.email : '',
                fechaNacimiento: catalog?.fechaNacimiento ?? '',
                grupoRh: catalog?.grupoRh ?? '',
                grupoSanguineo: catalog?.grupoSanguineo ?? '',
                nombre: catalog?.nombre ?? '',
                nss: catalog?.nss ?? '',
                registradoCsi: catalog?.registradoCsi ?? false,
                sexo: catalog?.sexo ?? '',
                telefono: catalog?.telefono ?? '',
                tipoDerechoHabiente: catalog?.tipoDerechoHabiente ?? '',
            }}
            closeClassName="text-base-700 cursor-pointer"
            closeLabel="Cerrar"
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave"
                    disabled
                />
                <FormField
                    component={Input}
                    name="nombre"
                    label="Nombre"
                    placeholder="Nombre"
                    disabled
                />
                <FormField
                    component={Input}
                    name="apPaterno"
                    label="Primer apellido"
                    placeholder="Primer apellido"
                    disabled
                />
                <FormField
                    component={Input}
                    name="apMaterno"
                    label="Segundo apellido"
                    placeholder="Segundo apellido"
                    disabled
                />
                <FormField
                    component={Input}
                    name="fechaNacimiento"
                    label="Fecha nacimiento"
                    type="date"
                    disabled
                />
                <FormField
                    component={Input}
                    name="tipoDerechoHabiente"
                    label="Tipo derechohabiente"
                    disabled
                />
                <FormField component={Input} name="sexo" label="Sexo" disabled />
                <FormField
                    component={Input}
                    name="grupoSanguineo"
                    label="Grupo sanguineo"
                    disabled
                />
                <FormField component={Input} name="grupoRh" label="Grupo RH" disabled />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField component={Input} name="nss" label="NSS" placeholder="NSS" disabled />
                <FormField
                    disabled
                    component={Input}
                    name="agregadoMedico"
                    label="Agregado medico"
                    placeholder="Agregado medico"
                />
                <FormField disabled component={Input} name="curp" label="CURP" placeholder="CURP" />
                <FormField
                    disabled
                    component={Input}
                    name="telefono"
                    label="Telefono"
                    placeholder="Telefono"
                />
                <FormField
                    disabled
                    component={Input}
                    name="celular"
                    label="Celular"
                    placeholder="Celular"
                />
                <FormField
                    disabled
                    component={Input}
                    name="email"
                    label="Email"
                    placeholder="Email"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    disabled
                    className="md:col-span-2"
                    component={TextArea}
                    name="comentarios"
                    label="Comentarios"
                    placeholder="Comentarios"
                />
                <FormField
                    disabled
                    component={Checkbox}
                    name="registradoCsi"
                    label="Registrado CSI"
                />
            </div>
        </FormCatalogo>
    );
};
