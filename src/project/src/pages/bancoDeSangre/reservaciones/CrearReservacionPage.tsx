import { useEffect, useMemo, useState } from 'react';
import { Table } from 'components/Table';
import { Input } from 'components/Input';
import { ModalSearchPacienteGeneral } from 'src/shared/general/ModalSearchPacienteGeneral';
import { useSearchPaciente } from 'src/utils/hooks/useSearchPaciente';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { calculateAge } from 'src/utils/personData';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import { GetCrearReservacionColumns } from './GetCrearReservacionColumns';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import Button from 'components/Button';
import ModalAgregarBolsa from './ModalAgregarBolsa';
import { fragmentacionesRequest } from 'store/sagas/bancoDeSangre/fragmentaciones/fragmentacionesRequest';
import type { _Fragmentacion } from 'models/bancoDeSangre/fragmentaciones';
import { reservacionesRequest } from 'store/sagas/bancoDeSangre/reservaciones/reservacionesRequest';
import { actions } from 'store/slices';
import { useDispatch } from 'react-redux';
import type { _ReservacionRequest } from 'models/bancoDeSangre/reservaciones';
import { useLoading } from 'src/utils/hooks/useLoading';
import { useToasts } from 'src/utils/hooks/useToasts';

const defaultOrderColumnsCrearReservacion: _OrderColumns[] = [
    {
        nombre: 'Acciones',
        field: 'Acciones',
        orden: 1,
        visible: true,
    },
    {
        nombre: 'bolsa',
        field: 'Folio Bolsa',
        orden: 2,
        visible: true,
    },
    {
        nombre: 'componente',
        field: 'Componente',
        orden: 3,
        visible: true,
    },
    {
        nombre: 'volumen',
        field: 'Volumen',
        orden: 4,
        visible: true,
    },
    {
        nombre: 'anticoagulante',
        field: 'Anticoagulante',
        orden: 5,
        visible: true,
    },
    {
        nombre: 'estatusFragmentacion',
        field: 'Estatus',
        orden: 6,
        visible: true,
    },
    {
        nombre: 'fechaCaducidad',
        field: 'Fecha de caducidad',
        orden: 7,
        visible: true,
    },
    {
        nombre: 'tipoFragmentacion',
        field: 'Tipo de fragmentación',
        orden: 8,
        visible: true,
    },
];

const CONTEXT_ID = 'crearReservacion';

const CrearReservacionPage = () => {
    const { toastError } = useToasts();

    const dispatch = useDispatch();

    const { showModal, setShowModal, reset, pacienteSelected } = useSearchPaciente(CONTEXT_ID);
    const [showModalAgregarBolsa, setShowModalAgregarBolsa] = useState(false);
    const [fechaCaducidadReservacion, setFechaCaducidadReservacion] = useState('');

    const [guardando, runGuardar] = useLoading();

    const [fragmentaciones, setFragmentaciones] = useState<Partial<_Fragmentacion>[]>([]);

    useEffect(() => {
        setShowModal(true);
        return () => {
            reset();
        };
    }, []);

    const handleAddRow = () => {
        setShowModalAgregarBolsa(true);
    };

    const handleDelete = (row: Partial<_Fragmentacion>) => {
        setFragmentaciones((prev) =>
            prev.filter((item) => item.fragmentacionId !== row.fragmentacionId),
        );
    };

    const handleGuardar = async () => {
        if (!pacienteSelected?.pacienteId) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Debe seleccionar un paciente',
                    type: 'error',
                }),
            );
            return;
        }

        if (!fechaCaducidadReservacion) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'La fecha de caducidad de la reservación es obligatoria',
                    type: 'error',
                }),
            );
            return;
        }

        const request: _ReservacionRequest = {
            pacienteFk: pacienteSelected.pacienteId,
            fechaCaducidad: fechaCaducidadReservacion,
            detalles: fragmentaciones
                .filter(
                    (
                        f,
                    ): f is Required<Pick<_Fragmentacion, 'fragmentacionId'>> &
                        Partial<_Fragmentacion> => f.fragmentacionId !== undefined,
                )
                .map((f) => ({ fragmentacionFk: f.fragmentacionId })),
        };

        await runGuardar(async () => {
            const response = await reservacionesRequest.add(request);

            if (!response.success) {
                toastError(response.errors, 'No se pudo guardar la reservación');
                return;
            }

            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Reservación guardada correctamente',
                    type: 'success',
                }),
            );

            dispatch(actions.dashboard.tabs.closeTab('bancodesangre/reservaciones/crear'));
        });
    };

    const handleAceptar = async (fragmentacionId: number): Promise<boolean> => {
        const response = await fragmentacionesRequest.getById(fragmentacionId);

        if (!response.success) {
            toastError(response.errors, 'No se pudo agregar la bolsa');
            return false;
        }

        const nuevaFila: Partial<_Fragmentacion> = {
            fragmentacionId: response.data.fragmentacionId,
            bolsa: response.data.bolsa,
            componente: response.data.componente,
            volumen: response.data.volumen,
            anticoagulante: response.data.anticoagulante,
            estatusFragmentacion: response.data.estatusFragmentacion,
            fechaCaducidad: formatDateDdMmYyyy(response.data.fechaCaducidad),
            tipoFragmentacion: response.data.tipoFragmentacion,
        };

        setFragmentaciones((prev) => [...prev, nuevaFila]);
        return true;
    };

    const columns = useMemo(
        () =>
            GetCrearReservacionColumns({
                orderColumns: defaultOrderColumnsCrearReservacion,
                onEdit: () => undefined,
                onDelete: handleDelete,
            }),
        [],
    );

    const { columnOrder, handleDrop, handleManagerDragOver, handleManagerDragStart } =
        useColumnManager(columns);

    return (
        <div className="flex flex-col h-full relative bg-white">
            <div className="w-full flex">
                <div className="basis-3/4 grid grid-cols-2 gap-4 p-4 md:grid-cols-4">
                    <Input label="ID" value={pacienteSelected?.pacienteId} disabled />
                    <Input label="Nombre" value={pacienteSelected?.nombre} disabled />
                    <Input label="Primer apellido" value={pacienteSelected?.apPaterno} disabled />
                    <Input label="Segundo apellido" value={pacienteSelected?.apMaterno} disabled />
                    <Input label="IDEE" value={pacienteSelected?.idee} disabled />
                    {pacienteSelected?.fechaNacimiento && (
                        <Input
                            label="Fecha de nacimiento"
                            value={formatDateDdMmYyyy(pacienteSelected.fechaNacimiento)}
                            disabled
                        />
                    )}
                    <Input
                        label="Edad"
                        value={calculateAge(pacienteSelected?.fechaNacimiento)}
                        disabled
                    />
                    <Input label="Sexo" value={pacienteSelected?.sexo} disabled />
                </div>
                <div className="basis-1/4 w-full h-full flex justify-end items-center pr-4">
                    <TipoSangre
                        grupoRHFk={pacienteSelected?.grupoRhfk}
                        grupoSanguineoFk={pacienteSelected?.grupoSanguineoFk}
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
                    onAddRow={handleAddRow}
                    maxHeight="26rem"
                />
            </div>

            <div className="w-full h-min mb-5 pr-5 flex justify-end items-center gap-x-8">
                <Input
                    label="Fecha caducidad de la reservación"
                    type="date"
                    value={fechaCaducidadReservacion}
                    onChange={(e) => setFechaCaducidadReservacion(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                />
                <Button
                    text="Guardar"
                    size="md"
                    onClick={handleGuardar}
                    loading={guardando}
                    disabled={fragmentaciones.length === 0}
                    typeButton="primary"
                />
            </div>

            <ModalSearchPacienteGeneral
                contextId={CONTEXT_ID}
                isOpen={showModal}
                onClose={() => setShowModal(false)}
            />
            <ModalAgregarBolsa
                showModal={showModalAgregarBolsa}
                onClosedModal={() => setShowModalAgregarBolsa(false)}
                onAceptar={handleAceptar}
                paciente={{
                    pacienteFk: pacienteSelected?.pacienteId ?? 0,
                    grupoSanguineoFk: pacienteSelected?.grupoSanguineoFk,
                    grupoRHFk: pacienteSelected?.grupoRhfk,
                }}
            />
        </div>
    );
};

export default CrearReservacionPage;
