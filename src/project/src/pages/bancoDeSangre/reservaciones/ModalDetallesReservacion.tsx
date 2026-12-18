import { useEffect, useMemo, useState } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { calculateAge } from 'src/utils/personData';
import { Divider } from 'components/Divider';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { GetCrearReservacionColumns } from './GetCrearReservacionColumns';
import { Input } from 'components/Input';
import { pacienteRequest } from 'store/sagas/administracion/catalogos/paciente/pacientesRequest';
import { reservacionesRequest } from 'store/sagas/bancoDeSangre/reservaciones/reservacionesRequest';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import Modal from 'components/Modal';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente } from 'models/administracion/catalogos/paciente';
import type { _ReservacionDetalles } from 'models/bancoDeSangre/reservaciones';

const defaultOrderColumnsVerReservacion: _OrderColumns[] = [
    {
        nombre: 'bolsa',
        field: 'Folio Bolsa',
        orden: 1,
        visible: true,
    },
    {
        nombre: 'componente',
        field: 'Componente',
        orden: 2,
        visible: true,
    },
    {
        nombre: 'fragmentacion',
        field: 'Fragmentacion',
        orden: 3,
        visible: true,
    },
    // {
    //     nombre: 'volumen',
    //     field: 'Volumen',
    //     orden: 3,
    //     visible: true,
    // },
    // {
    //     nombre: 'anticoagulante',
    //     field: 'Anticoagulante',
    //     orden: 4,
    //     visible: true,
    // },
    // {
    //     nombre: 'estatusFragmentacion',
    //     field: 'Estatus',
    //     orden: 5,
    //     visible: true,
    // },
    // {
    //     nombre: 'fechaCaducidad',
    //     field: 'Fecha de caducidad',
    //     orden: 6,
    //     visible: true,
    // },
];

type ModalVerReservacionProps = {
    isOpen: boolean;
    onClose: () => void;
    reservacionId: number | undefined;
};

const ModalDetallesReservacion = ({ isOpen, onClose, reservacionId }: ModalVerReservacionProps) => {
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(false);
    const [paciente, setPaciente] = useState<_Paciente | undefined>();
    const [fechaCaducidadReservacion, setFechaCaducidadReservacion] = useState('');
    const [fragmentaciones, setFragmentaciones] = useState<_ReservacionDetalles[]>([]);

    useEffect(() => {
        if (!isOpen || !reservacionId) return;

        const fetchReservacion = async () => {
            setLoading(true);

            const response = await reservacionesRequest.getById(reservacionId);

            if (!response.success) {
                setLoading(false);
                dispatch(
                    actions.general.setToast({
                        id: Date.now(),
                        message: 'No se pudo cargar la reservación',
                        type: 'error',
                    }),
                );
                return;
            }

            setFechaCaducidadReservacion(formatDateDdMmYyyy(response.data.fechaCaducidad));
            setFragmentaciones(response.data.detalles ?? []);

            const pacienteResponse = await pacienteRequest.getById(response.data.pacienteFk);

            setLoading(false);

            if (!pacienteResponse.success) {
                dispatch(
                    actions.general.setToast({
                        id: Date.now(),
                        message: 'No se pudo cargar la información del paciente',
                        type: 'error',
                    }),
                );
                return;
            }

            setPaciente({
                ...pacienteResponse.data,
                idUsuarioCreo: pacienteResponse.data.usuarioCreoFk,
                idUsuarioModifico: pacienteResponse.data.usuarioModificoFk,
            });
        };

        fetchReservacion();
    }, [isOpen, reservacionId, dispatch]);

    const columns = useMemo(
        () =>
            GetCrearReservacionColumns({
                orderColumns: defaultOrderColumnsVerReservacion,
                onEdit: () => {},
                onDelete: () => {},
            }),
        [],
    );

    const { columnOrder, handleDrop, handleManagerDragOver, handleManagerDragStart } =
        useColumnManager(columns);

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={1200} sizeHeightModal={650}>
            <Text className="text-center text-base-700 font-medium text-xl" custom>
                Detalle de reservación
            </Text>
            <Divider className="mt-3 mb-3" />

            <div className="flex flex-col h-full relative">
                <Text className=" text-base-700 font-medium" custom>
                    Detalles de paciente
                </Text>
                <div className="w-full flex">
                    <div className="basis-3/4 grid grid-cols-2 gap-4 p-4 md:grid-cols-4">
                        <Input label="ID" value={paciente?.pacienteId} disabled />
                        <Input label="Nombre" value={paciente?.nombre} disabled />
                        <Input label="Primer apellido" value={paciente?.apellidoPaterno} disabled />
                        <Input
                            label="Segundo apellido"
                            value={paciente?.apellidoMaterno}
                            disabled
                        />
                        <Input label="IDEE" value={paciente?.idee} disabled />
                        {paciente?.fechaNacimiento && (
                            <Input
                                label="Fecha de nacimiento"
                                value={formatDateDdMmYyyy(paciente.fechaNacimiento)}
                                disabled
                            />
                        )}
                        <Input
                            label="Edad"
                            value={calculateAge(paciente?.fechaNacimiento)}
                            disabled
                        />
                        <Input label="Sexo" value={paciente?.sexo} disabled />
                    </div>
                    <div className="basis-1/4 w-full h-full flex justify-end items-center pr-4">
                        <TipoSangre
                            grupoRHFk={paciente?.grupoRhfk ?? undefined}
                            grupoSanguineoFk={paciente?.grupoSanguineoFk ?? undefined}
                            padding={50}
                            fontSize={36}
                            borderRadius={10}
                        />
                    </div>
                </div>

                <div className="flex-1 px-4">
                    <Table
                        data={fragmentaciones}
                        columns={columns}
                        customOrder={columnOrder}
                        handleDrop={handleDrop}
                        handleManagerDragOver={handleManagerDragOver}
                        handleManagerDragStart={handleManagerDragStart}
                        maxHeight="20rem"
                        loading={loading}
                    />
                </div>

                <div className="w-full h-min mb-2 pr-5 flex justify-end items-center gap-x-8">
                    <Input
                        label="Fecha caducidad de la reservación"
                        type="date"
                        value={fechaCaducidadReservacion}
                        disabled
                    />
                </div>
            </div>
        </Modal>
    );
};

export default ModalDetallesReservacion;
