import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _SolicitudRow } from 'models/dashboard/solicitud';
import { formatDateTime } from './helpers';

type _ModalDetalleSolicitudProps = {
    isOpen: boolean;
    onClose: () => void;
    solicitud: _SolicitudRow | null;
};

export const ModalDetalleSolicitud = ({
    isOpen,
    onClose,
    solicitud,
}: _ModalDetalleSolicitudProps) => {
    const yesNo = (value?: boolean | null) => (value ? 'Sí' : 'No');

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={960}>
            <div className="flex flex-col gap-3 p-2">
                <Text
                    type="h2"
                    text="Visualizar solicitud"
                    custom
                    className="text-2xl text-base-700 font-semibold text-center"
                />
                <Divider />
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                    <Input name="folio" label="Folio" value={solicitud?.folio ?? ''} disabled />
                    <Input
                        name="estatus"
                        label="Estatus"
                        value={solicitud?.estatus ?? ''}
                        disabled
                    />
                    <Input
                        name="paciente"
                        label="Paciente"
                        value={solicitud?.paciente ?? ''}
                        disabled
                    />
                    <Input name="grupo" label="Grupo" value={solicitud?.gpoSang ?? ''} disabled />
                    <Input
                        name="servicio"
                        label="Servicio"
                        value={solicitud?.servicio ?? ''}
                        disabled
                    />
                    <Input name="medico" label="Médico" value={solicitud?.medico ?? ''} disabled />
                    <Input
                        name="fechaHoraSolicitud"
                        label="Fecha/hora solicitud"
                        value={formatDateTime(solicitud?.fechaHoraSolicitud)}
                        disabled
                    />
                    <Input
                        name="numCama"
                        label="Número de cama"
                        value={solicitud?.numCama ?? ''}
                        disabled
                    />
                    <Input
                        name="diagnostico"
                        label="Diagnóstico"
                        value={solicitud?.diagnostico ?? ''}
                        disabled
                    />
                    <Input
                        name="componentes"
                        label="Componentes"
                        value={
                            (solicitud?.componentesDetalle ||
                                String(solicitud?.componentesSolicitados)) ??
                            ''
                        }
                        disabled
                    />
                    <Input
                        name="volumenSolicitadoMl"
                        label="Volumen solicitado ml"
                        value={solicitud?.volumenSolicitadoMl ?? ''}
                        disabled
                    />
                    <Input
                        name="aplicacionInmediataOQuirofanoMl"
                        label="Aplicación inmediata o quirófano ml"
                        value={solicitud?.aplicacionInmediataOQuirofanoMl ?? ''}
                        disabled
                    />
                    <Input
                        name="enReservaMl"
                        label="En reserva ml"
                        value={solicitud?.enReservaMl ?? ''}
                        disabled
                    />
                    <Input
                        name="hto"
                        label="Hematocrito"
                        value={solicitud?.hto ?? ''}
                        disabled
                    />
                    <Input
                        name="hb"
                        label="Hemoglobina"
                        value={solicitud?.hb ?? ''}
                        disabled
                    />
                    <Input
                        name="plaq"
                        label="Plaquetas"
                        value={solicitud?.plaq ?? ''}
                        disabled
                    />
                    <Input
                        name="externo"
                        label="Externo"
                        value={yesNo(solicitud?.externo)}
                        disabled
                    />
                    <Input
                        name="hospitalizado"
                        label="Hospitalizado"
                        value={yesNo(solicitud?.hospitalizado)}
                        disabled
                    />
                    <Input
                        name="seIgnoraGrupoSanguineo"
                        label="Ignora grupo sanguíneo"
                        value={yesNo(solicitud?.seIgnoraGrupoSanguineo)}
                        disabled
                    />
                    <Input
                        name="transfusionesPrevias"
                        label="Transfusiones previas"
                        value={yesNo(solicitud?.transfusionesPrevias)}
                        disabled
                    />
                    <Input
                        name="fechaUltimaTransfusion"
                        label="Fecha última transfusión"
                        value={formatDateTime(solicitud?.fechaUltimaTransfusion)}
                        disabled
                    />
                    <Input
                        name="reaccionesTransfusionales"
                        label="Reacciones transfusionales"
                        value={yesNo(solicitud?.reaccionesTransfusionales)}
                        disabled
                    />
                    <Input
                        name="detalleReaccionTransfusional"
                        label="Detalle reacción transfusional"
                        value={solicitud?.detalleReaccionTransfusional ?? ''}
                        disabled
                    />
                    <Input
                        name="embarazosPrevios"
                        label="Embarazos previos"
                        value={yesNo(solicitud?.embarazosPrevios)}
                        disabled
                    />
                    <Input
                        name="numeroGestaciones"
                        label="Número de gestaciones"
                        value={solicitud?.numeroGestaciones ?? ''}
                        disabled
                    />
                    <Input
                        name="neonatoEnfermedadHemolitica"
                        label="Neonato con enfermedad hemolítica"
                        value={yesNo(solicitud?.neonatoEnfermedadHemolitica)}
                        disabled
                    />
                    <Input
                        name="indicacionTransfusion"
                        label="Indicación transfusión"
                        value={solicitud?.indicacionTransfusion ?? ''}
                        disabled
                    />
                    <Input
                        name="fechaHoraTransfusion"
                        label="Fecha/hora transfusión"
                        value={formatDateTime(solicitud?.fechaHoraTransfusion)}
                        disabled
                    />
                </div>
                <div className="flex justify-end">
                    <Button text="Cerrar" typeButton="base" onClick={onClose} />
                </div>
            </div>
        </Modal>
    );
};
