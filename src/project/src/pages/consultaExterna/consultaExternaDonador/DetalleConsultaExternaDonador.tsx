import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import { Text } from 'components/Text';
import { TextArea } from 'components/TextArea';
import type { _ConsultaExternaDonador } from 'models/consultaExterna/consultaExternaDonador';

type _DetalleConsultaExternaDonadorProps = {
    donador?: _ConsultaExternaDonador;
};

type _CampoDonador = [keyof _ConsultaExternaDonador, string];

const sections: { title: string; fields: _CampoDonador[] }[] = [
    {
        title: 'Datos generales',
        fields: [
            ['clave', 'Clave'],
            ['idee', 'IDEE'],
            ['nombre', 'Nombre'],
            ['apPaterno', 'Primer apellido'],
            ['apMaterno', 'Segundo apellido'],
            ['fechaNacimiento', 'Fecha de nacimiento'],
            ['fechaDefuncion', 'Fecha de defunción'],
            ['sexo', 'Sexo'],
            ['estadoCivil', 'Estado civil'],
            ['ocupacion', 'Ocupación'],
            ['religion', 'Religión'],
            ['escolaridad', 'Escolaridad'],
            ['tipoDonador', 'Tipo de donador'],
        ],
    },
    {
        title: 'Identificación y derechohabiencia',
        fields: [
            ['curp', 'CURP'],
            ['nss', 'NSS'],
            ['agregadoMedico', 'Agregado médico'],
            ['registroPatronal', 'Registro patronal'],
            ['tipoDerechoHabiente', 'Tipo derechohabiente'],
            ['identificacion', 'Identificación'],
            ['documento', 'Documento'],
            ['procedencia', 'Procedencia'],
            ['convenio', 'Convenio'],
            ['unidadMedica', 'Unidad médica'],
            ['grupoSanguineo', 'Grupo sanguíneo'],
            ['grupoRh', 'Grupo RH'],
            ['registradoCsi', 'Registrado CSI'],
        ],
    },
    {
        title: 'Lugar de nacimiento',
        fields: [
            ['paisNacimiento', 'País'],
            ['estadoNacimiento', 'Estado'],
            ['municipioNacimiento', 'Municipio'],
            ['localidadNacimiento', 'Localidad'],
        ],
    },
    {
        title: 'Domicilio hace 5 años',
        fields: [
            ['pais5años', 'País'],
            ['estado5años', 'Estado'],
            ['municipio5años', 'Municipio'],
            ['localidad5años', 'Localidad'],
        ],
    },
    {
        title: 'Domicilio actual',
        fields: [
            ['pais', 'País'],
            ['estado', 'Estado'],
            ['municipio', 'Municipio'],
            ['localidad', 'Localidad'],
            ['colonia', 'Colonia'],
            ['calle', 'Calle'],
            ['numExt', 'Número exterior'],
            ['numInt', 'Número interior'],
            ['codigoPostal', 'Código postal'],
        ],
    },
    {
        title: 'Contacto y empresa',
        fields: [
            ['telefono', 'Teléfono'],
            ['celular', 'Celular'],
            ['email', 'Correo electrónico'],
            ['nombreReferencia', 'Nombre de referencia'],
            ['telefonoReferencia', 'Teléfono de referencia'],
            ['empresa', 'Empresa'],
            ['domicilioEmpresa', 'Domicilio de empresa'],
            ['telefonoEmpresa', 'Teléfono de empresa'],
        ],
    },
    {
        title: 'Auditoría',
        fields: [
            ['usuarioCreo', 'Usuario creó'],
            ['fechaCreo', 'Fecha creación'],
            ['usuarioModifico', 'Usuario modificó'],
            ['fechaModifico', 'Fecha modificación'],
        ],
    },
];

const displayValue = (value: _ConsultaExternaDonador[keyof _ConsultaExternaDonador]) => {
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';
    return value === null || value === '' ? 'Sin registro' : String(value);
};

export const DetalleConsultaExternaDonador = ({ donador }: _DetalleConsultaExternaDonadorProps) => (
    <div>
        {sections.map(({ title, fields }) => (
            <section key={title}>
                <Text className="text-base-700 font-medium text-sm" custom>
                    {title}
                </Text>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-1">
                    {fields.map(([field, label]) => (
                        <Input
                            key={field}
                            disabled
                            label={label}
                            name={field}
                            value={donador ? displayValue(donador[field]) : ''}
                        />
                    ))}
                </div>
                <Divider className="mt-3 mb-3" />
            </section>
        ))}

        <Text className="text-base-700 font-medium text-sm" custom>
            Biometría y observaciones
        </Text>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-1">
            <Input
                disabled
                label="Foto"
                name="foto"
                value={donador?.foto ? 'Disponible' : 'Sin registro'}
            />
            <Input
                disabled
                label="Huella"
                name="huella"
                value={donador?.huella ? 'Disponible' : 'Sin registro'}
            />
            <Input
                disabled
                label="Imagen de huella"
                name="huellaImagen"
                value={donador?.huellaImagen ? 'Disponible' : 'Sin registro'}
            />
            <TextArea
                className="md:col-span-3 min-h-20"
                disabled
                label="Observaciones"
                value={donador?.observaciones ?? 'Sin registro'}
            />
        </div>
    </div>
);
