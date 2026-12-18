import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type {
    _ConsultaExternaBolsa,
    _ModalConsultaExternaBolsa,
} from 'models/consultaExterna/consultaExternaBolsa';

type _CampoBolsa = [keyof _ConsultaExternaBolsa, string];

const sections: { title: string; fields: _CampoBolsa[] }[] = [
    {
        title: 'Bolsa e ingreso',
        fields: [
            ['bolsaId', 'ID bolsa'],
            ['clave', 'Clave'],
            ['ingresoFk', 'ID ingreso'],
            ['ingreso', 'Ingreso'],
            ['ingresoClave', 'Clave de ingreso'],
            ['ordenClave', 'Clave de orden'],
            ['estatus', 'Estatus'],
            ['tipoBolsaFk', 'ID tipo de bolsa'],
            ['tipoBolsa', 'Tipo de bolsa'],
        ],
    },
    {
        title: 'Extracción',
        fields: [
            ['doblePuncion', 'Doble punción'],
            ['puestoFk', 'ID puesto'],
            ['puesto', 'Puesto'],
            ['anticoagulanteFk', 'ID anticoagulante'],
            ['anticoagulante', 'Anticoagulante'],
            ['eventoAdversoFk', 'ID evento adverso'],
            ['eventoAdverso', 'Evento adverso'],
            ['usuarioFk', 'ID usuario'],
            ['usuario', 'Usuario'],
            ['fechaInicio', 'Fecha inicio'],
            ['fechaFin', 'Fecha fin'],
            ['fechaEfectiva', 'Fecha efectiva'],
            ['fechaProcesamiento', 'Fecha procesamiento'],
            ['brazo', 'Brazo'],
            ['inspeccion', 'Inspección'],
            ['tolerancia', 'Tolerancia'],
            ['dificultad', 'Dificultad'],
            ['volumenFinal', 'Volumen final'],
            ['check', 'Verificada'],
            ['combinada', 'Combinada'],
        ],
    },
    {
        title: 'Salida y comentarios',
        fields: [
            ['motivoSalidaFk', 'ID motivo salida'],
            ['motivoSalida', 'Motivo de salida'],
            ['rechazoComplemento', 'Complemento de rechazo'],
            ['comentarios', 'Comentarios'],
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

const displayValue = (value: _ConsultaExternaBolsa[keyof _ConsultaExternaBolsa]) => {
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';
    return value === null || value === '' ? 'Sin registro' : String(value);
};

export const ModalConsultaExternaBolsa = ({
    catalog,
    isOpenModal,
    onClosedModal,
}: _ModalConsultaExternaBolsa) => (
    <Modal isOpen={isOpenModal} onClose={onClosedModal} sizeWidthModal={1080}>
        <Text className="text-center text-base-700 font-medium text-xl" custom>
            Detalle de bolsa externa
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
                    onClick={onClosedModal}
                    text="Cerrar"
                    className="text-base-700 cursor-pointer"
                />
            </div>
        </div>
    </Modal>
);
