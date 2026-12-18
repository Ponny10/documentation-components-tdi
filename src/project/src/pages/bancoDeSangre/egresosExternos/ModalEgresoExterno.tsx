import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import { TextArea } from 'components/TextArea';
import Checkbox from 'components/CheckBox';
import FormEgresoExterno from './FormEgresoExterno';
import Modal from 'components/Modal';
import type { _Column } from 'models/components/table';
import type {
    _DetalleResponse,
    _EgresoExternoResponse,
} from 'models/bancoDeSangre/egresosExternos';

interface ModalEgresoExternoProps {
    isOpen: boolean;
    onClose: () => void;
    readOnly?: boolean;
    egreso?: _EgresoExternoResponse | null;
    loading?: boolean;
}

const detailColumns: _Column<_DetalleResponse>[] = [
    { accessor: 'egresoExterno', header: 'Bolsa' },
    { accessor: 'fragmentacionClave', header: 'Fragmentación' },
    { accessor: 'componente', header: 'Componente' },
    { accessor: 'temperatura', header: 'Temperatura °C' },
];

const ModalEgresoExterno = ({
    isOpen,
    onClose,
    readOnly = false,
    egreso,
    loading = false,
}: ModalEgresoExternoProps) => (
    <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={920}>
        <Text
            className="text-center text-2xl font-semibold text-base-700"
            custom
            text={readOnly ? 'Detalle de egreso externo' : 'Egreso externo'}
        />
        <Divider className="mb-2 mt-2" />
        {readOnly ? (
            loading ? (
                <Text custom text="Cargando egreso externo..." />
            ) : egreso ? (
                <div className="grid max-h-[75vh] gap-2 overflow-y-auto">
                    <div className="grid grid-cols-3 gap-2">
                        <Input value={egreso.clave} label="Clave" disabled />
                        <Input
                            value={egreso.unidadMedicaOrigen}
                            label="Unidad médica origen"
                            disabled
                        />
                        <Input
                            value={egreso.unidadMedicaDestino}
                            label="Unidad médica origen"
                            disabled
                        />
                        <Input value={egreso.tipoEnvio} label="Tipo de envío" disabled />
                        <Input value={egreso.tipoTransporte} label="Tipo de transporte" disabled />
                        <Input value={egreso.transporteNombre} label="Transportista" disabled />
                        <Input value={egreso.motivo} label="Motivo" disabled />
                        <Checkbox
                            name="publico"
                            checked={egreso.publico}
                            label="Público"
                            disabled
                        />
                        <TextArea
                            className="col-span-3"
                            value={egreso.transporteComentario}
                            disabled
                        />
                    </div>
                    <Text className="font-medium text-base-700" custom text="Bolsas" />
                    <Table columns={detailColumns} data={egreso.detalles} />
                </div>
            ) : (
                <Text custom text="No se encontró la información del egreso externo." />
            )
        ) : (
            <FormEgresoExterno onCancel={onClose} />
        )}
    </Modal>
);

export default ModalEgresoExterno;
