import { useEffect, useMemo, useRef, useState } from 'react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TextArea } from 'components/TextArea';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type {
    _EgresoExternoPuestoSangradoForm,
    _EgresoExternoPuestoSangradoUnidadDisponible,
} from 'models/bancoDeSangre/egresosExternosPuestoSangrado';
import {
    formatDatePuestoSangrado,
    getUnidadPuestoSangradoKey,
    MOTIVO_SALIDA_CONCENTRADOR,
    mapUnidadDisponibleToForm,
} from './helpers';
import {
    egresoExternoPuestoSangradoSchema,
    type _EgresoExternoPuestoSangradoSchema,
    type _EgresoExternoPuestoSangradoSchemaInput,
} from './schema';

type _Option = {
    label: string;
    value: string | number;
};

type _ModalEgresoPuestoSangradoProps = {
    defaultValues: _EgresoExternoPuestoSangradoForm;
    isOpen: boolean;
    motivoSalidaOptions: _Option[];
    onClose: () => void;
    onScanUnidad: (bolsa: string) => void;
    onSubmit: (values: _EgresoExternoPuestoSangradoSchema) => void;
    readOnly: boolean;
    scannedUnit: _EgresoExternoPuestoSangradoUnidadDisponible | null;
    scannedUnitAt: number | null;
    unidadMedicaOptions: _Option[];
};

export const ModalEgresoPuestoSangrado = ({
    defaultValues,
    isOpen,
    motivoSalidaOptions,
    onClose,
    onScanUnidad,
    onSubmit,
    readOnly,
    scannedUnit,
    scannedUnitAt,
    unidadMedicaOptions,
}: _ModalEgresoPuestoSangradoProps) => {
    const methods = useForm<
        _EgresoExternoPuestoSangradoSchemaInput,
        unknown,
        _EgresoExternoPuestoSangradoSchema
    >({
        defaultValues,
        resolver: zodResolver(egresoExternoPuestoSangradoSchema),
    });
    const [scanValue, setScanValue] = useState('');
    const lastScannedAtRef = useRef(scannedUnitAt);

    const detalles = methods.watch('detalles');

    const motivoSalidaDefault = useMemo(
        () =>
            motivoSalidaOptions.find(
                (option) => option.label.trim() === MOTIVO_SALIDA_CONCENTRADOR,
            ),
        [motivoSalidaOptions],
    );

    const selectedKeys = useMemo(
        () => new Set(detalles.map(getUnidadPuestoSangradoKey)),
        [detalles],
    );

    useEffect(() => {
        methods.reset(defaultValues);
    }, [defaultValues, methods]);

    const addUnidad = (unidad: _EgresoExternoPuestoSangradoUnidadDisponible) => {
        if (!motivoSalidaDefault) {
            methods.setError('detalles', {
                message: 'No fue posible obtener el motivo de salida Envío a Concentrador.',
            });
            return;
        }

        if (selectedKeys.has(getUnidadPuestoSangradoKey(unidad))) {
            methods.setError('detalles', {
                message: 'La unidad ya fue agregada.',
            });
            return;
        }

        methods.clearErrors('detalles');
        methods.setValue(
            'detalles',
            [
                ...detalles,
                {
                    ...mapUnidadDisponibleToForm(unidad),
                    motivoSalida: motivoSalidaDefault.label,
                    motivoSalidaFk: Number(motivoSalidaDefault.value),
                },
            ],
            { shouldValidate: true },
        );
    };

    const scanUnidad = () => {
        const scan = scanValue.trim();
        if (!scan) return;
        onScanUnidad(scan);
        setScanValue('');
    };

    useEffect(() => {
        if (!scannedUnitAt || lastScannedAtRef.current === scannedUnitAt) return;
        lastScannedAtRef.current = scannedUnitAt;
        if (!scannedUnit) return;
        addUnidad(scannedUnit);
    }, [scannedUnitAt]);

    const removeUnidad = (index: number) => {
        methods.setValue(
            'detalles',
            detalles.filter((_, currentIndex) => currentIndex !== index),
            { shouldValidate: true },
        );
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={1280}>
                <Form
                    className="flex flex-col gap-4 max-h-[85vh] overflow-y-auto pr-2"
                    methods={methods}
                    onSubmit={onSubmit}>
                    <Text
                        className="text-center text-2xl font-semibold text-base-700"
                        custom
                        text={
                            readOnly
                                ? 'Detalle egreso externo puesto de sangrado'
                                : 'Nuevo egreso externo puesto de sangrado'
                        }
                        type="h2"
                    />
                    <Divider />

                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                            <FormField
                                component={Input}
                                disabled
                                label="Envia"
                                name="envia"
                                required
                            />
                            <FormField
                                component={Input}
                                disabled
                                label="Unidad médica origen"
                                name="unidadMedicaOrigenLabel"
                                required
                            />
                            <FormField
                                component={SelectConBusqueda}
                                disabled={readOnly}
                                label="Unidad médica destino"
                                name="unidadMedicaDestinoFk"
                                options={unidadMedicaOptions}
                                required
                            />
                            <FormField
                                className="md:col-span-2 xl:col-span-3"
                                component={TextArea}
                                disabled={readOnly}
                                label="Observaciones"
                                name="observaciones"
                                rows={2}
                            />
                        </div>

                        <div className="border border-base-200 rounded-sm overflow-hidden h-fit">
                            <div className="bg-base-100 p-3 font-semibold text-base-700">
                                Resumen
                            </div>
                            <div className="grid grid-cols-[1fr_80px] text-sm">
                                <div className="p-3 border-t border-r border-base-200">
                                    Sangre total
                                </div>
                                <div className="p-3 border-t border-base-200 text-right">
                                    {detalles.length}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <Text
                            className="text-xl text-base-700 font-semibold"
                            custom
                            text="Unidades de sangre total"
                            type="h3"
                        />
                    </div>
                    {methods.formState.errors.detalles?.message && (
                        <Text
                            className="text-error text-sm"
                            custom
                            text={methods.formState.errors.detalles.message}
                        />
                    )}
                    {!readOnly && (
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_160px] gap-3 items-end">
                            <Input
                                label="Escanear bolsa"
                                onChange={(event) => setScanValue(event.target.value)}
                                onKeyDown={(event) => {
                                    if (event.key !== 'Enter') return;
                                    event.preventDefault();
                                    scanUnidad();
                                }}
                                placeholder="Escanee la clave de bolsa"
                                value={scanValue}
                            />
                            <Button
                                className="h-[34px]"
                                onClick={scanUnidad}
                                text="Agregar bolsa"
                                typeButton="outline"
                            />
                        </div>
                    )}
                    <Divider />

                    <div className="border border-base-200 rounded-sm overflow-auto">
                        <table className="table-auto w-full text-xs text-left text-base-850 min-w-[900px]">
                            <thead className="text-xs text-base-900 bg-base-100">
                                <tr>
                                    {!readOnly && (
                                        <th className="p-3 border-r border-base-200">Eliminar</th>
                                    )}
                                    <th className="p-3 border-r border-base-200">Unidad</th>
                                    <th className="p-3 border-r border-base-200">Componente</th>
                                    <th className="p-3 border-r border-base-200">Donador</th>
                                    <th className="p-3 border-r border-base-200">
                                        Fecha extracción
                                    </th>
                                    <th className="p-3">Fecha caducidad</th>
                                </tr>
                            </thead>
                            <tbody>
                                {detalles.length === 0 ? (
                                    <tr>
                                        <td
                                            className="p-6 text-center text-base-500"
                                            colSpan={readOnly ? 5 : 6}>
                                            No hay unidades registradas.
                                        </td>
                                    </tr>
                                ) : (
                                    detalles.map((detalle, index) => (
                                        <tr
                                            className="border-b border-base-200"
                                            key={`${detalle.bolsaFk}-${index}`}>
                                            {!readOnly && (
                                                <td className="p-3 border-r border-base-200">
                                                    <Button
                                                        className="min-w-20"
                                                        onClick={() => removeUnidad(index)}
                                                        text="Eliminar"
                                                        typeButton="outline"
                                                    />
                                                </td>
                                            )}
                                            <td className="p-3 border-r border-base-200">
                                                {detalle.unidad}
                                            </td>
                                            <td className="p-3 border-r border-base-200">
                                                {detalle.componente}
                                            </td>
                                            <td className="p-3 border-r border-base-200">
                                                {detalle.donador}
                                            </td>
                                            <td className="p-3 border-r border-base-200">
                                                {formatDatePuestoSangrado(detalle.fechaExtraccion)}
                                            </td>
                                            <td className="p-3">
                                                {formatDatePuestoSangrado(detalle.fechaCaducidad)}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <Button onClick={onClose} text="Cerrar" typeButton="outline" />
                        {!readOnly && <Button text="Guardar" type="submit" />}
                    </div>
                </Form>
            </Modal>
        </>
    );
};
