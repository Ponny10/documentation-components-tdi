import { useEffect, useMemo } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { GetIrradiacionColumns } from './Columns';
import { schemaIrradiacionProceso, type _SchemaIrradiacionProceso } from './schemaIrradiacion';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { Table } from 'components/Table';
import type { _ProcesarIrradiacionRequest } from 'models/bancoDeSangre/irradiacion';
import type { RootState } from 'store/index';
import type z from 'zod';

export default function IrradiacionPage() {
    const dispatch = useDispatch();
    const { donador, unidades } = useSelector(
        (state: RootState) => state.bancoDeSangre.irradiacion,
    );
    const { irradiacionesList } = useSelector(
        (state: RootState) => state.administracion.catalogos.irradiacionesReducer,
    );
    const methods = useForm<z.input<typeof schemaIrradiacionProceso>, unknown, _SchemaIrradiacionProceso>({
        resolver: zodResolver(schemaIrradiacionProceso),
        defaultValues: {
            procedimientoFk: 0,
            revertirProceso: false,
            unidad: '',
        },
    });

    useEffect(() => {
        dispatch(actions.administracion.catalogos.irradiacionesActions.getIrradiacionesList());

        return () => {
            dispatch(actions.bancoDeSangre.irradiacion.limpiarResultado());
        };
    }, [dispatch]);

    const buscarUnidad = async () => {
        if (!(await methods.trigger('unidad'))) return;
        dispatch(
            actions.bancoDeSangre.irradiacion.buscarUnidad(methods.getValues('unidad').trim()),
        );
    };

    const procesar = (data: _SchemaIrradiacionProceso) => {
        const seleccionadas = unidades.filter((unidad) => unidad.seleccionada);

        if (!seleccionadas.length) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Seleccione al menos una unidad.',
                    type: 'warning',
                }),
            );
            return;
        }

        const payload: _ProcesarIrradiacionRequest = {
            procedimientoFk: data.procedimientoFk,
            revertirProceso: data.revertirProceso,
            unidades: seleccionadas.map(({ fragmentacionFk, unidadId, vigente }) => ({
                fragmentacionFk,
                unidadId,
                vigente,
            })),
        };

        dispatch(actions.bancoDeSangre.irradiacion.procesar(payload));
    };

    const allSelected = unidades.length > 0 && unidades.every((unidad) => unidad.seleccionada);
    const someSelected = unidades.some((unidad) => unidad.seleccionada);

    const columns = useMemo(
        () =>
            GetIrradiacionColumns({
                onDelete: (unidadId) =>
                    dispatch(actions.bancoDeSangre.irradiacion.eliminarUnidad(unidadId)),
                onToggleSeleccion: (unidadId) =>
                    dispatch(actions.bancoDeSangre.irradiacion.toggleSeleccion(unidadId)),
                onToggleVigente: (unidadId) =>
                    dispatch(actions.bancoDeSangre.irradiacion.toggleVigente(unidadId)),
            }),
        [dispatch],
    );

    return (
        <div className="relative flex h-full min-h-0 bg-white">
            <div className='p-2'>
                <Form
                    methods={methods}
                    onSubmit={procesar}
                    className="flex min-h-0 flex-1 flex-col gap-4">
                    <div className="flex gap-2 rounded-sm bg-white items-center">
                        <FormField
                            className="w-96"
                            component={Input}
                            label="Unidad"
                            name="unidad"
                            placeholder="Id de unidad"
                            required
                        />
                        <Button
                            aria-label="Buscar unidad"
                            onClick={() => void buscarUnidad()}
                            svgName="search"
                            svgPosition="only"
                            title="Buscar"
                        />
                    </div>

                    {unidades.length > 0 && (
                        <>
                            <div className="grid grid-cols-1 gap-3 rounded-sm bg-white p-4 shadow md:grid-cols-3">
                                <FormField
                                    component={SelectConBusqueda}
                                    label="Procedimiento"
                                    name="procedimientoFk"
                                    options={irradiacionesList.map(({ descripcion, id }) => ({
                                        label: descripcion,
                                        value: id,
                                    }))}
                                    placeholder="Seleccione procedimiento"
                                    required
                                />
                                <Input name='donador' disabled label="Donador" value={donador} />
                                <FormField
                                    component={Checkbox}
                                    label="Revertir proceso"
                                    name="revertirProceso"
                                />
                            </div>

                            <div className="flex min-h-0 flex-1 flex-col gap-3 rounded-sm bg-white p-4 shadow">
                                <Checkbox
                                    checked={allSelected}
                                    indeterminate={someSelected && !allSelected}
                                    label="Seleccionar todas las unidades"
                                    name="seleccionar-todas"
                                    onChange={(checked) =>
                                        dispatch(
                                            actions.bancoDeSangre.irradiacion.seleccionarTodas(checked),
                                        )
                                    }
                                />
                                <div className="min-h-0 flex-1">
                                    <Table columns={columns} data={unidades} />
                                </div>
                                <div className="flex justify-end">
                                    <Button text="Guardar" type="submit" />
                                </div>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </div>
    );
}
