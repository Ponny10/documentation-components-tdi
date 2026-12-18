import { useSelector } from 'react-redux';

import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import { Loading } from 'components/Loading';
import Modal from 'components/Modal';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import { formatDateTime } from 'src/utils/formatDates';
import type { RootState } from 'store/index';
import type { _Column } from 'models/components/table';
import type { _IngresoExternoVisualizarDetalle } from 'models/bancoDeSangre/ingresosExternos';

type _ModalIngresoExternoVisualizarProps = {
    isOpen: boolean;
    onClose: () => void;
};

const detalleColumns: _Column<_IngresoExternoVisualizarDetalle>[] = [
    { accessor: 'ingresoExternoDetalleId', header: 'ID', width: '70px' },
    { accessor: 'claveBolsaOrigen', header: 'Clave bolsa origen', width: '160px' },
    { accessor: 'componenteFk', header: 'Componente ID', width: '110px' },
    { accessor: 'componente', header: 'Componente', width: '220px' },
    { accessor: 'ingresoExternoFk', header: 'Ingreso externo ID', width: '130px' },
    { accessor: 'ingresoExterno', header: 'Ingreso externo', width: '130px' },
    { accessor: 'bolsaFk', header: 'Bolsa ID', width: '90px' },
    { accessor: 'bolsa', header: 'Bolsa', width: '110px' },
    { accessor: 'usuarioCreoFk', header: 'Usuario creó ID', width: '120px' },
    { accessor: 'usuarioCreo', header: 'Usuario creó', width: '200px' },
    {
        header: 'Fecha creación',
        render: ({ fechaCreo }) => formatDateTime(fechaCreo),
        width: '170px',
    },
    { accessor: 'usuarioModificoFk', header: 'Usuario modificó ID', width: '140px' },
    { accessor: 'usuarioModifico', header: 'Usuario modificó', width: '200px' },
    {
        header: 'Fecha modificación',
        render: ({ fechaModifico }) =>
            fechaModifico ? formatDateTime(fechaModifico) : 'Sin registro',
        width: '170px',
    },
];

export const ModalIngresoExternoVisualizar = ({
    isOpen,
    onClose,
}: _ModalIngresoExternoVisualizarProps) => {
    const { ingresoExternoVisualizar, loading } = useSelector(
        (state: RootState) => state.bancoDeSangre.ingresosExternos,
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={1200}>
            <Text
                className="text-center text-2xl font-semibold text-base-700"
                custom
                text="Visualizar ingreso externo"
                type="h2"
            />
            <Divider className="mb-2 mt-2" />
            {loading.visualizar ? (
                <div className="h-48">
                    <Loading />
                </div>
            ) : ingresoExternoVisualizar ? (
                <div className="flex min-h-0 flex-col gap-2">
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
                        <Input
                            disabled
                            label="ID"
                            value={ingresoExternoVisualizar.ingresoExternoId}
                        />
                        <Input disabled label="Clave" value={ingresoExternoVisualizar.clave} />
                        <Input
                            disabled
                            label="Nombre envía"
                            value={ingresoExternoVisualizar.nombreEnvia}
                        />
                        <Input
                            disabled
                            label="Unidad médica ID"
                            value={ingresoExternoVisualizar.unidadMedicaFk}
                        />
                        <Input
                            disabled
                            label="Unidad médica"
                            value={ingresoExternoVisualizar.unidadMedica}
                        />
                        <Input
                            disabled
                            label="Unidad médica origen ID"
                            value={ingresoExternoVisualizar.unidadMedicaOrigenFk}
                        />
                        <Input
                            disabled
                            label="Unidad médica origen"
                            value={ingresoExternoVisualizar.unidadMedicaOrigen}
                        />
                        <Input
                            disabled
                            label="Fecha recepción"
                            value={formatDateTime(ingresoExternoVisualizar.fechaRecepcion)}
                        />
                        <Input
                            disabled
                            label="Usuario creó ID"
                            value={ingresoExternoVisualizar.usuarioCreoFk}
                        />
                        <Input
                            disabled
                            label="Usuario creó"
                            value={ingresoExternoVisualizar.usuarioCreo}
                        />
                        <Input
                            disabled
                            label="Fecha creación"
                            value={formatDateTime(ingresoExternoVisualizar.fechaCreo)}
                        />
                        <Input
                            disabled
                            label="Usuario modificó ID"
                            value={ingresoExternoVisualizar.usuarioModificoFk ?? ''}
                        />
                        <Input
                            disabled
                            label="Usuario modificó"
                            value={ingresoExternoVisualizar.usuarioModifico}
                        />
                        <Input
                            disabled
                            label="Fecha modificación"
                            value={
                                ingresoExternoVisualizar.fechaModifico
                                    ? formatDateTime(ingresoExternoVisualizar.fechaModifico)
                                    : 'Sin registro'
                            }
                        />
                        <div className="md:col-span-2">
                            <Input
                                disabled
                                label="Comentarios"
                                value={ingresoExternoVisualizar.comentarios}
                            />
                        </div>
                    </div>

                    <details className="group min-h-0 rounded-sm border border-base-200 bg-white">
                        <summary className="flex cursor-pointer list-none items-center justify-between p-3 text-sm font-semibold text-base-700">
                            <span>Detalles ({ingresoExternoVisualizar.detalles.length})</span>
                            <Svg
                                className="transition-transform group-open:rotate-180"
                                clickable={false}
                                name="chevron_down"
                                size={18}
                            />
                        </summary>
                        <div className="min-h-0 border-t border-base-200">
                            <Table
                                columns={detalleColumns}
                                data={ingresoExternoVisualizar.detalles}
                            />
                        </div>
                    </details>

                    <div className="flex justify-end">
                        <Button
                            text="Cerrar"
                            type="button"
                            typeButton="outline"
                            onClick={onClose}
                        />
                    </div>
                </div>
            ) : (
                <p className="py-8 text-center text-sm text-base-700">
                    No fue posible cargar el ingreso externo.
                </p>
            )}
        </Modal>
    );
};
