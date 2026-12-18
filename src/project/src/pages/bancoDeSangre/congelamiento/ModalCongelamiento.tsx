import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Text } from 'components/Text';
import type { _Congelamiento } from 'models/bancoDeSangre/congelamiento';
import type { _Option } from 'models/components/select';
import { schemaCongelamiento, type _SchemaCongelamiento } from './schemaCongelamiento';
import type z from 'zod';

type _ModalCongelamientoProps = {
    catalog?: _Congelamiento;
    bolsa: string;
    cajones: _Option[];
    componentes: _Option[];
    isDelete: boolean;
    isOpen: boolean;
    onClose: () => void;
    onDelete: () => void;
    onSave: (data: _SchemaCongelamiento) => void;
    posiciones: _Option[];
    racks: _Option[];
    tanques: _Option[];
};

const addFallback = (options: _Option[], value?: number, label?: string) =>
    value && label && !options.some((option) => Number(option.value) === value)
        ? [{ label, value }, ...options]
        : options;

export const ModalCongelamiento = ({
    bolsa,
    cajones,
    catalog,
    componentes,
    isDelete,
    isOpen,
    onClose,
    onDelete,
    onSave,
    posiciones,
    racks,
    tanques,
}: _ModalCongelamientoProps) => {
    const methods = useForm<z.input<typeof schemaCongelamiento>, unknown, _SchemaCongelamiento>({
        resolver: zodResolver(schemaCongelamiento),
        defaultValues: {
            bolsa,
            cajonFk: catalog?.cajonFk ?? 0,
            componenteFk: catalog?.componenteFk ?? 0,
            estatusCongelado: catalog?.estatusCongelado ?? true,
            fechaCaducidad: catalog?.fechaCaducidad ?? '',
            fechaCaducidadCongelamiento: catalog?.fechaCaducidadCongelamiento ?? '',
            fechaCongelacion: catalog?.fechaCongelacion ?? '',
            fechaDescongelamiento: catalog?.fechaDescongelamiento ?? '',
            nombre: catalog?.nombre ?? '',
            orden: catalog?.orden ?? 1,
            posicionFk: catalog?.posicionFk ?? 0,
            rackFk: catalog?.rackFk ?? 0,
            tanqueFk: catalog?.tanqueFk ?? 0,
            viabilidad: catalog?.viabilidad ?? 100,
            volumen: catalog?.volumen ?? 0,
        },
    });

    useEffect(() => {
        methods.reset({
            bolsa,
            cajonFk: catalog?.cajonFk ?? 0,
            componenteFk: catalog?.componenteFk ?? 0,
            estatusCongelado: catalog?.estatusCongelado ?? true,
            fechaCaducidad: catalog?.fechaCaducidad ?? '',
            fechaCaducidadCongelamiento: catalog?.fechaCaducidadCongelamiento ?? '',
            fechaCongelacion: catalog?.fechaCongelacion ?? '',
            fechaDescongelamiento: catalog?.fechaDescongelamiento ?? '',
            nombre: catalog?.nombre ?? '',
            orden: catalog?.orden ?? 1,
            posicionFk: catalog?.posicionFk ?? 0,
            rackFk: catalog?.rackFk ?? 0,
            tanqueFk: catalog?.tanqueFk ?? 0,
            viabilidad: catalog?.viabilidad ?? 100,
            volumen: catalog?.volumen ?? 0,
        });
    }, [bolsa, catalog, methods]);

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            sizeWidthModal={isDelete ? 560 : 1200}>
            <Text
                className="text-center text-2xl font-semibold text-base-700"
                custom
                text={
                    isDelete
                        ? 'Eliminar congelamiento'
                        : catalog
                            ? 'Detalles de congelamiento'
                            : 'Agregar congelamiento'
                }
            />
            <Divider className="mt-2 mb-2" />
            {isDelete ? (
                <div className="flex flex-col gap-2">
                    <Text className="text-base-700" custom>
                        Eliminar congelamiento{' '}
                        <span className="font-semibold">{catalog?.folio}</span>
                    </Text>
                    <div className="flex justify-end gap-2">
                        <Button onClick={onClose} text="Cancelar" typeButton="outline" />
                        <Button onClick={onDelete} text="Eliminar" />
                    </div>
                </div>
            ) : (
                <Form className="flex flex-col" methods={methods} onSubmit={onSave}>
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
                        <FormField component={Input} disabled label="Bolsa" name="bolsa" />
                        <FormField
                            component={SelectConBusqueda}
                            label="Componente"
                            name="componenteFk"
                            options={addFallback(
                                componentes,
                                catalog?.componenteFk,
                                catalog?.componente,
                            )}
                            required
                        />
                        <FormField component={Input} label="Nombre" name="nombre" required />
                        <FormField
                            component={SelectConBusqueda}
                            label="Tanque"
                            name="tanqueFk"
                            options={addFallback(tanques, catalog?.tanqueFk, catalog?.tanque)}
                            required
                        />
                        <FormField
                            component={SelectConBusqueda}
                            label="Cajón"
                            name="cajonFk"
                            options={addFallback(cajones, catalog?.cajonFk, catalog?.cajon)}
                            required
                        />
                        <FormField
                            component={SelectConBusqueda}
                            label="Rack"
                            name="rackFk"
                            options={addFallback(racks, catalog?.rackFk, catalog?.rack)}
                            required
                        />
                        <FormField
                            component={SelectConBusqueda}
                            label="Posición"
                            name="posicionFk"
                            options={addFallback(
                                posiciones,
                                catalog?.posicionFk,
                                catalog?.posicion,
                            )}
                            required
                        />
                        <FormField
                            component={Input}
                            label="Fecha de caducidad"
                            name="fechaCaducidad"
                            type="date"
                            required
                        />
                        <FormField
                            component={Input}
                            label="Fecha de caducidad de congelamiento"
                            name="fechaCaducidadCongelamiento"
                            type="date"
                            required
                        />
                        <FormField
                            component={Input}
                            label="Fecha congelación"
                            name="fechaCongelacion"
                            type="date"
                            required
                        />
                        <FormField
                            component={Input}
                            label="Fecha de descongelamiento"
                            name="fechaDescongelamiento"
                            type="date"
                        />
                        <FormField component={Input} label="Volumen" name="volumen" type="number" />
                        <FormField
                            component={Input}
                            label="Viabilidad"
                            name="viabilidad"
                            type="number"
                        />
                        <FormField component={Input} label="Orden" name="orden" type="number" />
                        <FormField
                            component={Checkbox}
                            label="Estatus congelado"
                            name="estatusCongelado"
                        />
                    </div>
                    <div className="mt-auto flex justify-end gap-3">
                        <Button onClick={onClose} text="Cancelar" typeButton="outline" />
                        <Button text="Guardar" type="submit" />
                    </div>
                </Form>
            )}
        </Modal>
    );
};
