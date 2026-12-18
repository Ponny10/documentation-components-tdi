import { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { z } from 'zod';

import Button from 'components/Button';
import Form from 'components/Form';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { Table } from 'components/Table';
import type { _MantenimientoEquipoLIS } from 'models/administracion/catalogos/equipoLIS';
import ModalConfirmAction from 'src/shared/general/ModalConfirmAction';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { formatDateOnly } from 'utils/formatDates';
import { GetMantenimientosEquipoLISColumns } from './MantenimientosEquipoLISColumns';

const schema = z.object({
    fechaMantenimiento: z.iso.date({ error: 'Seleccione una fecha de mantenimiento válida.' }),
});

const { operarMantenimientos } = actions.administracion.catalogos.equipoActions;

export const FormMantenimientosEquipoLIS = ({
    equipoLISFk,
    consultarAlMontar,
}: {
    equipoLISFk: number;
    consultarAlMontar: boolean;
}) => {
    const dispatch = useDispatch();
    const data = useSelector(
        (state: RootState) =>
            state.administracion.catalogos.equipoReducer.mantenimientosPorEquipo[equipoLISFk],
    );
    const [porEliminar, setPorEliminar] = useState<_MantenimientoEquipoLIS>();
    const methods = useForm({
        resolver: zodResolver(schema),
        defaultValues: { fechaMantenimiento: '' },
    });
    const { reset } = methods;
    const altas = data?.altas ?? 0;
    const ocupado = data?.ocupado ?? false;
    const columns = useMemo(
        () => GetMantenimientosEquipoLISColumns(ocupado, setPorEliminar),
        [ocupado],
    );

    useEffect(() => {
        if (consultarAlMontar) {
            dispatch(operarMantenimientos({ equipoLISFk, tipo: 'consultar' }));
        }
    }, [consultarAlMontar, dispatch, equipoLISFk]);

    useEffect(() => {
        reset();
    }, [altas, reset]);

    return (
        <div className="space-y-4">
            <Form
                methods={methods}
                className="sm:grid-cols-[minmax(0,16rem)_auto] sm:items-end"
                onSubmit={({ fechaMantenimiento }) =>
                    dispatch(
                        operarMantenimientos({ equipoLISFk, tipo: 'agregar', fechaMantenimiento }),
                    )
                }>
                <FormField
                    component={Input}
                    name="fechaMantenimiento"
                    label="Fecha de mantenimiento"
                    type="date"
                    disabled={!data || data.ocupado}
                    required
                />
                <div className="flex items-center sm:min-h-9">
                    <Button
                        text="Agregar mantenimiento"
                        type="submit"
                        typeButton="primary"
                        loading={!data || data.ocupado}
                    />
                </div>
            </Form>

            {data?.errorConsulta && (
                <div className="flex flex-wrap items-center gap-2">
                    <p role="status" className="text-sm text-base-700">
                        No se pudo actualizar la lista de mantenimientos.
                    </p>
                    <Button
                        text="Reintentar"
                        loading={data.ocupado}
                        onClick={() =>
                            dispatch(operarMantenimientos({ equipoLISFk, tipo: 'consultar' }))
                        }
                    />
                </div>
            )}

            {!data?.errorConsulta || data.registros?.length ? (
                <Table
                    columns={columns}
                    data={data?.registros ?? null}
                    loading={!data?.registros && !data?.errorConsulta}
                    getRowKey={(row) => row.mantenimientoEquipoLISId}
                    maxHeight="300px"
                />
            ) : null}

            {porEliminar && (
                <ModalConfirmAction
                    isOpen
                    title="Eliminar mantenimiento"
                    description={`¿Eliminar el mantenimiento del ${formatDateOnly(porEliminar.fechaMantenimiento)}?`}
                    confirmText="Eliminar"
                    onClose={() => setPorEliminar(undefined)}
                    onConfirm={() =>
                        dispatch(
                            operarMantenimientos({
                                equipoLISFk,
                                tipo: 'eliminar',
                                mantenimientoEquipoLISId: porEliminar.mantenimientoEquipoLISId,
                            }),
                        )
                    }
                />
            )}
        </div>
    );
};
