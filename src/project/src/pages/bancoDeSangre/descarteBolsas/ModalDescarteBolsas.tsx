import { formatDateTime } from 'utils/formatDates';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type {
    _DescarteBolsa,
    _DescarteBolsaDetalle,
    _DescarteBolsaSeleccion,
} from 'models/bancoDeSangre/descartesBolsas';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from 'store/index';
import { actions } from 'store/slices';
import { useEffect, useState } from 'react';
import { ModalAgregarDescarteBolsa } from './ModalAgregarDescarteBolsa';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';

type _ModalDescarteBolsaProps = {
    isOpen: boolean;
    isAdding?: boolean;
    onClose: () => void;
    descarte: _DescarteBolsa | null;
};

type _DetalleField = keyof _DescarteBolsaDetalle | 'grupo';

const detalleFields: { field: _DetalleField; header: string }[] = [
    { field: 'descarteDetalleId', header: 'ID detalle descarte' },
    { field: 'descarteFk', header: 'ID descarte' },
    { field: 'descarte', header: 'Descarte' },
    { field: 'bolsaFk', header: 'ID bolsa' },
    { field: 'bolsaClave', header: 'Bolsa' },
    { field: 'fragmentacionFk', header: 'ID fragmentación' },
    { field: 'componenteClave', header: 'Clave componente' },
    { field: 'componente', header: 'Componente' },
    { field: 'donadorNombre', header: 'Donador' },
    { field: 'fechaCaducidad', header: 'Fecha caducidad' },
    { field: 'fechaExtraccion', header: 'Fecha extracción' },
    { field: 'grupo', header: 'ABO/RH' },
    { field: 'volumen', header: 'Volumen' },
    { field: 'bolsaSegura', header: 'Bolsa segura' },
    { field: 'motivoSalidaFk', header: 'ID motivo salida' },
    { field: 'motivoSalida', header: 'Motivo de salida' },
    { field: 'check', header: 'Check' },
    { field: 'usuarioCreoFk', header: 'ID usuario creó' },
    { field: 'usuarioCreo', header: 'Usuario creó' },
    { field: 'fechaCreo', header: 'Fecha creó' },
    { field: 'usuarioModificoFk', header: 'ID usuario modificó' },
    { field: 'usuarioModifico', header: 'Usuario modificó' },
    { field: 'fechaModifico', header: 'Fecha modificó' },
];

const formatDetalleValue = (value: unknown, field: keyof _DescarteBolsaDetalle) => {
    if (value === null || value === undefined || value === '') return '—';
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';
    if (
        field === 'fechaCaducidad' ||
        field === 'fechaExtraccion' ||
        field === 'fechaCreo' ||
        field === 'fechaModifico'
    ) {
        return formatDateTime(String(value));
    }
    return String(value);
};

const detalleColumns: _Column<_DescarteBolsaDetalle>[] = detalleFields.map(({ field, header }) => ({
    accessor: field === 'grupo' ? 'grupoSanguineo' : field,
    header,
    render: (row) => {
        if (field === 'grupo') {
            return (
                <div className="flex h-full min-h-[40px] w-full items-center justify-center">
                    <TipoSangre
                        grupoSanguineoFk={row.grupoSanguineoFk}
                        grupoRHFk={row.grupoRhFk}
                        fill
                        fontSize={24}
                    />
                </div>
            );
        }

        return formatDetalleValue(row[field], field);
    },
    cellStyle:
        field === 'grupo' || field === 'grupoRhFk'
            ? () => ({ padding: 0, height: '1px' })
            : undefined,
}));

const seleccionFields: { field: keyof _DescarteBolsaSeleccion['bolsa']; header: string }[] = [
    { field: 'fragmentacionId', header: 'ID fragmentación' },
    { field: 'referenciaId', header: 'Referencia' },
    { field: 'tipoRegistro', header: 'Tipo de registro' },
    { field: 'tipoFragmentacionFk', header: 'ID tipo fragmentación' },
    { field: 'tipoFragmentacionClave', header: 'Clave tipo fragmentación' },
    { field: 'tipoFragmentacionDescripcion', header: 'Tipo de fragmentación' },
    { field: 'clave', header: 'Clave' },
    { field: 'bolsaClave', header: 'Bolsa' },
    { field: 'ingresoClave', header: 'Ingreso' },
    { field: 'ingresoFk', header: 'ID ingreso' },
    { field: 'donador', header: 'Donador' },
    { field: 'paciente', header: 'Paciente' },
    { field: 'pacienteIngreso', header: 'Paciente de ingreso' },
    { field: 'pacienteReservacion', header: 'Paciente de reservación' },
    { field: 'reservacionFk', header: 'ID reservación' },
    { field: 'estatusReservacionFk', header: 'ID estatus reservación' },
    { field: 'estatusReservacion', header: 'Estatus reservación' },
    { field: 'grupoSanguineoFk', header: 'Grupo sanguíneo' },
    { field: 'grupoRhFk', header: 'ID grupo RH' },
    { field: 'grupoSanguineoDonadorFk', header: 'ID grupo sanguíneo donador' },
    { field: 'grupoRHDonadorFk', header: 'ID grupo RH donador' },
    { field: 'componenteFk', header: 'ID componente' },
    { field: 'claveComponente', header: 'Clave componente' },
    { field: 'componente', header: 'Componente' },
    { field: 'abo', header: 'ABO/RH' },
    { field: 'volumen', header: 'Volumen' },
    { field: 'fechaFragmentacion', header: 'Fecha fragmentación' },
    { field: 'fechaCreacionBolsa', header: 'Fecha creación bolsa' },
    { field: 'fechaCaducidad', header: 'Caducidad' },
    { field: 'isCaducado', header: 'Caducado' },
    { field: 'estatusFragmentacionFk', header: 'ID estatus fragmentación' },
    { field: 'estatusClave', header: 'Clave estatus' },
    { field: 'estatus', header: 'Estatus' },
    { field: 'bolsaSegura', header: 'Seguridad' },
    { field: 'observacion', header: 'Observación' },
];

const formatSeleccionValue = (
    row: _DescarteBolsaSeleccion['bolsa'],
    field: keyof _DescarteBolsaSeleccion['bolsa'],
) => {
    const value = row[field];
    if (value === null || value === undefined || value === '') return '—';
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';
    if (field === 'fechaFragmentacion' || field === 'fechaCreacionBolsa' || field === 'fechaCaducidad') {
        return formatDateTime(String(value));
    }
    return String(value);
};

const getSeleccionColumns = (
    onRemove: (fragmentacionId: number) => void,
): _Column<_DescarteBolsaSeleccion>[] => [
    {
        accessor: 'acciones',
        header: 'Acciones',
        width: '70px',
        sortable: false,
        render: (row) => (
            <Svg name="x" tooltip="Eliminar" onClick={() => onRemove(row.fragmentacionId)} />
        ),
    },
    ...seleccionFields.map(({ field, header }) => ({
        accessor: field,
        field: String(field),
        header,
        render: (row: _DescarteBolsaSeleccion) => formatSeleccionValue(row.bolsa, field),
    })),
    {
        accessor: 'motivoSalidaId',
        header: 'Motivo de salida',
        render: (row: _DescarteBolsaSeleccion) => row.motivoSalidaId,
    },
];

export const ModalDescarteBolsa = ({
    isOpen,
    isAdding = false,
    onClose,
    descarte,
}: _ModalDescarteBolsaProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const seleccionTemporal = useSelector(
        (state: RootState) => state.bancoDeSangre.descarteBolsasAlmacen.seleccionTemporal,
    );
    const saveSuccess = useSelector(
        (state: RootState) => state.bancoDeSangre.descartesBolsas.saveSuccess,
    );
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [observaciones, setObservaciones] = useState('');
    const seleccionColumns = getSeleccionColumns((fragmentacionId) =>
        dispatch(
            actions.bancoDeSangre.descarteBolsasAlmacen.removeSeleccionTemporal(fragmentacionId),
        ),
    );

    const handleClose = () => {
        setAddModalOpen(false);
        setObservaciones('');
        dispatch(actions.bancoDeSangre.descarteBolsasAlmacen.clearSeleccionTemporal());
        onClose();
    };

    const handleSave = () =>
        dispatch(
            actions.bancoDeSangre.descartesBolsas.guardDescarteBolsas({
                observaciones,
                detalles: seleccionTemporal.map((item) => ({
                    fragmentacionFk: item.fragmentacionId,
                    motivoSalidaFk: item.motivoSalidaId,
                })),
            }),
        );

    useEffect(() => {
        if (!saveSuccess) return;

        dispatch(actions.bancoDeSangre.descartesBolsas.clearGuardDescarteBolsasSuccess());
        dispatch(actions.bancoDeSangre.descarteBolsasAlmacen.clearSeleccionTemporal());
        onClose();
    }, [dispatch, onClose, saveSuccess]);

    return (
        <>
            <Modal isOpen={isOpen} onClose={handleClose} sizeWidthModal={1200}>
                <div className="flex items-center justify-center gap-2">
                    <Text
                        className="text-center text-2xl font-semibold text-base-700"
                        custom
                        text={
                            isAdding
                                ? 'Agregar descarte de bolsas'
                                : 'Detalles del descarte de bolsas'
                        }
                        type="h2"
                    />
                </div>
                <Divider className="mb-2 mt-2" />
                {isAdding ? (
                    <div className="flex min-h-0 flex-col gap-3">
                        <Input
                            label="Observaciones"
                            name="observacionesDescarte"
                            value={observaciones}
                            onChange={(event) => setObservaciones(event.target.value)}
                        />
                        <div className="min-h-0 rounded-sm border border-base-200">
                            {seleccionTemporal.length > 0 ? (
                                <Table columns={seleccionColumns} data={seleccionTemporal} />
                            ) : (
                                <p className="py-8 text-center text-sm text-base-700">
                                    Seleccione las bolsas que desea agregar al descarte.
                                </p>
                            )}
                        </div>
                    </div>
                ) : (
                    descarte && (
                        <div className="flex min-h-0 flex-col gap-2">
                            <Text
                                className="text-base-700 text-sm font-medium"
                                custom
                                text="Observaciones"
                            />
                            <div className="border border-base-200 rounded-md text-base-700 text-sm p-2">
                                {descarte.observaciones && descarte.observaciones.length > 0
                                    ? descarte.observaciones
                                    : 'S/C'}
                            </div>
                            <div className="flex flex-row gap-2">
                                <Text
                                    className="text-base-700 text-sm font-medium flex gap-2"
                                    custom>
                                    Total de bolsas:
                                    {
                                        <Text
                                            className="text-base-700 text-sm font-normal"
                                            custom
                                            text={String(descarte.descarteDetalle.length)}
                                        />
                                    }
                                </Text>
                            </div>
                            <div className="min-h-0 rounded-sm border border-base-200">
                                <Table columns={detalleColumns} data={descarte.descarteDetalle} />
                            </div>
                        </div>
                    )
                )}
                <div className="flex justify-end gap-2 mt-2">
                    <Button
                        className="border border-base-300 text-base-700 text-sm hover:bg-base-300"
                        text="Cerrar"
                        onClick={handleClose}
                        typeButton="tertiary"
                    />
                    {isAdding && seleccionTemporal.length > 0 && (
                        <Button
                            className="border border-base-300 text-base-700 text-sm hover:bg-base-300"
                            text="Guardar"
                            onClick={handleSave}
                            typeButton="primary"
                        />
                    )}
                    {isAdding && (
                        <Button
                            className="border border-base-300 text-base-700 text-sm hover:bg-base-300"
                            text="Agregar bolsa"
                            onClick={() => setAddModalOpen(true)}
                            typeButton="secondary"
                        />
                    )}
                </div>
            </Modal>
            {addModalOpen && (
                <ModalAgregarDescarteBolsa isOpen onClose={() => setAddModalOpen(false)} />
            )}
        </>
    );
};
