import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type {
    _ConsultaExternaIngreso,
    _ModalConsultaExternaIngreso,
} from 'models/consultaExterna/consultaExternaIngreso';

type _CampoIngreso = [keyof _ConsultaExternaIngreso, string];

const sections: { title: string; fields: _CampoIngreso[] }[] = [
    {
        title: 'Ingreso y bolsa',
        fields: [
            ['ingresoId', 'ID ingreso'],
            ['clave', 'Clave'],
            ['bolsaId', 'ID bolsa'],
            ['bolsa', 'Bolsa'],
            ['externo', 'Externo'],
            ['puestoSangrado', 'Puesto de sangrado'],
            ['fraccionado', 'Fraccionado'],
            ['bolsaDescartada', 'Bolsa descartada'],
            ['estatusBolsa', 'Estatus de bolsa'],
            ['estatusDonacion', 'Estatus de donación'],
        ],
    },
    {
        title: 'Donador y donación',
        fields: [
            ['donadorFk', 'ID donador'],
            ['donador', 'Donador'],
            ['gpoSang', 'Grupo sanguíneo'],
            ['tipoDonacion', 'Tipo de donación'],
            ['tipoExtraccion', 'Tipo de extracción'],
            ['estatusDonador', 'Estatus del donador'],
        ],
    },
    {
        title: 'Paciente y rechazo',
        fields: [
            ['pacienteFk', 'ID paciente'],
            ['paciente', 'Paciente'],
            ['parentescoFk', 'ID parentesco'],
            ['parentesco', 'Parentesco'],
            ['motivoRechazoFk', 'ID motivo rechazo'],
            ['motivoRechazo', 'Motivo de rechazo'],
            ['complemento', 'Complemento'],
            ['diasRechazo', 'Días de rechazo'],
            ['comentarios', 'Comentarios'],
        ],
    },
    {
        title: 'Resultados',
        fields: [
            ['hto', 'HTO'],
            ['hb', 'HB'],
            ['plt', 'PLT'],
            ['leu', 'LEU'],
            ['linfo', 'LINFO'],
            ['colorHexHTO', 'Color HTO'],
            ['colorHexHB', 'Color HB'],
            ['colorHexPLT', 'Color PLT'],
            ['colorHexLEU', 'Color LEU'],
            ['colorHexLINFO', 'Color LINFO'],
        ],
    },
    {
        title: 'Auditoría',
        fields: [
            ['usuarioCreoFk', 'ID usuario creó'],
            ['usuarioCreo', 'Usuario creó'],
            ['fechaCreo', 'Fecha creación'],
            ['usuarioModificoFk', 'ID usuario modificó'],
            ['usuarioModifico', 'Usuario modificó'],
            ['fechaModifico', 'Fecha modificación'],
        ],
    },
];

const displayValue = (value: _ConsultaExternaIngreso[keyof _ConsultaExternaIngreso]) => {
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';
    return value === null || value === '' ? 'Sin registro' : String(value);
};

export const ModalConsultaExternaIngreso = ({
    catalog,
    isOpenModal,
    onClosedModal,
}: _ModalConsultaExternaIngreso) => (
    <Modal isOpen={isOpenModal} onClose={onClosedModal} sizeWidthModal={1080}>
        <Text className="text-center text-base-700 font-medium text-xl" custom>
            Detalle de ingreso externo
        </Text>
        <Divider className="mt-2 mb-2" />
        <div className="max-h-[70vh] overflow-y-auto pr-2">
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
                                value={catalog ? displayValue(catalog[field]) : ''}
                            />
                        ))}
                    </div>
                    <Divider className="mt-3 mb-3" />
                </section>
            ))}
            <div className="flex justify-end">
                <Button
                    className="text-base-700 cursor-pointer"
                    onClick={onClosedModal}
                    text="Cerrar"
                />
            </div>
        </div>
    </Modal>
);
