import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { SchemaFieldsProvider, SchemaFormField } from 'components/Form/SchemaFormField';
import { getSchemaFieldPresentation } from 'components/Form/schemaFields';
import {
    getIngresoExternoManualSchema,
    ingresoExternoDetalleModalSchema,
    type _IngresoExternoDetalleModalSchema,
} from './schema';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import { TextArea } from 'components/TextArea';
import type { AppDispatch, RootState } from 'store/index';
import type { _GuardarIngresoExternoRequest } from 'models/bancoDeSangre/ingresosExternos';
import type { _Column } from 'models/components/table';

type _ModalIngresoExternoDetalleProps = {
    isOpen: boolean;
    onClose: () => void;
    onSave: () => void;
};

type _IngresoExternoDetalleRow = _GuardarIngresoExternoRequest['detalles'][number] & {
    index: number;
};

const getColumns = (onDelete: (index: number) => void): _Column<_IngresoExternoDetalleRow>[] => [
    {
        header: 'Acciones',
        render: ({ index }) => (
            <Svg
                className="fill-base-700 hover:fill-base-400"
                name="x"
                onClick={() => onDelete(index)}
                size={20}
                tooltip="Eliminar detalle"
            />
        ),
        sortable: false,
        width: '70px',
    },
    { accessor: 'unidad', header: 'Unidad', width: '120px' },
    {
        header: 'Nombre',
        render: ({ nombre, primerApellido, segundoApellido }) =>
            [nombre, primerApellido, segundoApellido].filter(Boolean).join(' '),
        width: '220px',
    },
    { accessor: 'fechaNacimiento', header: 'Fecha nacimiento', width: '130px' },
    { accessor: 'fechaExtraccion', header: 'Fecha extracción', width: '130px' },
    { accessor: 'idee', header: 'IDEE', width: '120px' },
    {
        header: 'Grupo',
        render: ({ grupoSanguineos }) =>
            `${grupoSanguineos.grupoRhFk} / ${grupoSanguineos.grupoRhFk}`,
        width: '100px',
    },
    {
        header: 'Hemograma',
        render: ({ hemograma }) => (
            <div className="flex flex-col">
                <Text
                    className="text-base-700 text-xs"
                    text={`Hematocrito: ${hemograma.hematocrito}`}
                    custom
                />
                <Text
                    className="text-base-700 text-xs"
                    text={`Hemoglobina: ${hemograma.hemoglobina}`}
                    custom
                />
                <Text
                    className="text-base-700 text-xs"
                    text={`Leucocitos: ${hemograma.leucocitos}`}
                    custom
                />
                <Text
                    className="text-base-700 text-xs"
                    text={`Plaquetas: ${hemograma.plaquetas}`}
                    custom
                />
            </div>
        ),
        width: '260px',
    },
    {
        header: 'Componentes',
        render: ({ fragmentacion }) =>
            fragmentacion.map(({ componenteClave, volumen }) => (
                <Text
                    className="text-base-700 text-xs"
                    text={`${componenteClave}: ${volumen}`}
                    custom
                />
            )),
        width: '220px',
    },
];

export const ModalIngresoExternoDetalle = ({
    isOpen,
    onClose,
    onSave,
}: _ModalIngresoExternoDetalleProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const schema = getIngresoExternoManualSchema();
    const { ingresoExternoManual, loading, lastMutation } = useSelector(
        (state: RootState) => state.bancoDeSangre.ingresosExternos,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );
    const methods = useForm<_IngresoExternoDetalleModalSchema>({
        defaultValues: ingresoExternoManual,
        resolver: zodResolver(ingresoExternoDetalleModalSchema),
    });
    const values = methods.watch();
    const presentation = (name: string) => getSchemaFieldPresentation(schema.shape, name, values);

    useEffect(() => {
        if (!isOpen) return;

        methods.reset({
            nombreEnvia: ingresoExternoManual.nombreEnvia,
            unidadMedicaOrigenFk: ingresoExternoManual.unidadMedicaOrigenFk,
            comentarios: ingresoExternoManual.comentarios,
        });
    }, [ingresoExternoManual, isOpen, methods]);

    useEffect(() => {
        if (!isOpen || lastMutation !== 'crear') return;
        onSave();
        dispatch(actions.bancoDeSangre.ingresosExternos.clearMutation());
    }, [dispatch, isOpen, lastMutation, onSave]);

    const getRequest = (data: _IngresoExternoDetalleModalSchema) => ({
        ...ingresoExternoManual,
        nombreEnvia: data.nombreEnvia.trim(),
        unidadMedicaOrigenFk: data.unidadMedicaOrigenFk,
        comentarios: data.comentarios.trim(),
    });

    const agregar = methods.handleSubmit((data) => {
        dispatch(actions.bancoDeSangre.ingresosExternos.actualizarIngresoExternoEncabezado(data));
        onClose();
    });

    const guardar = (data: _IngresoExternoDetalleModalSchema) => {
        const request = getRequest(data);
        dispatch(actions.bancoDeSangre.ingresosExternos.actualizarIngresoExternoEncabezado(data));
        dispatch(actions.bancoDeSangre.ingresosExternos.guardarIngresoExterno(request));
    };

    const detalles = ingresoExternoManual.detalles.map((detalle, index) => ({
        ...detalle,
        index,
    }));

    const componentesResumen = Array.from(
        ingresoExternoManual.detalles.reduce((totales, { fragmentacion }) => {
            fragmentacion.forEach(({ componenteClave }) => {
                totales.set(componenteClave, (totales.get(componenteClave) ?? 0) + 1);
            });

            return totales;
        }, new Map<string, number>()),
        ([componente, total]) => ({ componente, total }),
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={loading.guardar ? () => undefined : onClose}
            sizeWidthModal={1200}>
            <Text
                className="text-center text-2xl font-semibold text-base-700"
                custom
                text="Detalle de ingreso externo"
                type="h2"
            />
            <Divider className="mb-3 mt-2" />
            <Form methods={methods} onSubmit={guardar}>
                <SchemaFieldsProvider value={presentation}>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                        <SchemaFormField component={Input} disabled label="Nombre envía" name="nombreEnvia" />
                        <SchemaFormField
                            component={SelectConBusqueda}
                            disabled
                            label="Unidad médica origen"
                            name="unidadMedicaOrigenFk"
                            options={
                                unidadMedicaCombo?.data.map(({ descripcion, id }) => ({
                                    label: descripcion,
                                    value: id,
                                })) ?? []
                            }
                        />
                        <SchemaFormField
                            component={TextArea}
                            disabled
                            label="Comentarios"
                            name="comentarios"
                            rows={2}
                        />
                    </div>
                </SchemaFieldsProvider>
                <div className="mb-2">
                    <Text
                        className="font-semibold text-base-700"
                        custom
                        text={`Total de componentes: ${componentesResumen.length}`}
                    />
                    <div className="flex flex-wrap flex-row items-center mt-2 gap-2">
                        {componentesResumen.map(({ componente, total }) => (
                            <Text
                                key={componente}
                                className="text-sm text-base-700 border border-base-300 rounded-full px-2 py-1"
                                custom
                                text={`${componente}: ${total}`}
                            />
                        ))}
                    </div>
                </div>
                <div className="min-h-0 max-h-[45vh] overflow-hidden rounded-sm bg-white">
                    <Table
                        columns={getColumns((index) =>
                            dispatch(
                                actions.bancoDeSangre.ingresosExternos.eliminarDetalleIngresoExterno(
                                    index,
                                ),
                            ),
                        ).filter(({ accessor }) => accessor === undefined || presentation(accessor).visible)}
                        data={detalles}
                    />
                </div>
                <Divider className="mb-2 mt-2" />
                <div className="flex justify-end gap-2">
                    <Button
                        disabled={loading.guardar}
                        text="Añadir detalle"
                        type="button"
                        typeButton="outline"
                        onClick={agregar}
                    />
                    <Button
                        disabled={!detalles.length}
                        loading={loading.guardar}
                        text="Guardar"
                        type="submit"
                    />
                </div>
            </Form>
        </Modal>
    );
};
