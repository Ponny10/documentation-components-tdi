/* import { useEffect } from 'react';

import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Text } from 'components/Text';
import type {
    _EgresoExternoPuestoSangradoDetalleForm,
    _EgresoExternoPuestoSangradoUnidadDisponible,
} from 'models/bancoDeSangre/egresosExternosPuestoSangrado';
import {
    formatDatePuestoSangrado,
    getClaveBolsaPuestoSangrado,
    getComponentePuestoSangrado,
    getUnidadPuestoSangradoKey,
    MOTIVO_SALIDA_CONCENTRADOR,
    mapUnidadDisponibleToForm,
} from './helpers';

type _Option = {
    label: string;
    value: string | number;
};

type _ModalUnidadPuestoSangradoProps = {
    availableUnits: _EgresoExternoPuestoSangradoUnidadDisponible[];
    form: _EgresoExternoPuestoSangradoDetalleForm;
    isOpen: boolean;
    motivoSalidaOptions: _Option[];
    onChange: (value: _EgresoExternoPuestoSangradoDetalleForm) => void;
    onClose: () => void;
    onLoadAvailableUnits: () => void;
    onLoadMotivosSalida: () => void;
    onSave: () => void;
    selectedKeys: Set<string>;
};

export const ModalUnidadPuestoSangrado = ({
    availableUnits,
    form,
    isOpen,
    motivoSalidaOptions,
    onChange,
    onClose,
    onLoadAvailableUnits,
    onLoadMotivosSalida,
    onSave,
    selectedKeys,
}: _ModalUnidadPuestoSangradoProps) => {
    useEffect(() => {
        if (!isOpen) return;
        if (availableUnits.length === 0) onLoadAvailableUnits();
        if (motivoSalidaOptions.length === 0) onLoadMotivosSalida();
    }, [
        availableUnits.length,
        isOpen,
        motivoSalidaOptions.length,
        onLoadAvailableUnits,
        onLoadMotivosSalida,
    ]);

    useEffect(() => {
        if (!isOpen || form.motivoSalidaFk) return;

        const motivoDefault = motivoSalidaOptions.find(
            (option) => option.label.trim() === MOTIVO_SALIDA_CONCENTRADOR,
        );

        if (!motivoDefault) return;

        onChange({
            ...form,
            motivoSalida: motivoDefault.label,
            motivoSalidaFk: Number(motivoDefault.value),
        });
    }, [form, isOpen, motivoSalidaOptions, onChange]);

    const options = availableUnits
        .filter((unidad) => !selectedKeys.has(getUnidadPuestoSangradoKey(unidad)))
        .map((unidad) => ({
            label: `${getClaveBolsaPuestoSangrado(unidad)} - ${getComponentePuestoSangrado(
                unidad.componente,
            )}`.trim(),
            value: getUnidadPuestoSangradoKey(unidad),
        }));

    const handleSelect = (value: string | number | boolean) => {
        const found = availableUnits.find(
            (unidad) => getUnidadPuestoSangradoKey(unidad) === String(value),
        );
        if (found) {
            onChange({
                ...mapUnidadDisponibleToForm(found),
                motivoSalida: form.motivoSalida,
                motivoSalidaFk: form.motivoSalidaFk,
            });
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={1100}>
            <div className="flex flex-col gap-4 max-h-[85vh] overflow-y-auto pr-2">
                <Text
                    className="text-center text-2xl font-semibold text-base-700"
                    custom
                    text="Agregar unidad de sangre total"
                    type="h2"
                />
                <Divider />

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="md:col-span-2">
                            <SelectConBusqueda
                                label="Unidad"
                                name="unidad"
                                onChange={handleSelect}
                                onFocus={onLoadAvailableUnits}
                                options={options}
                                placeholder="Seleccione unidad disponible"
                                value={form.bolsaFk ? getUnidadPuestoSangradoKey(form) : ''}
                            />
                        </div>
                        <div className="md:col-span-2">
                            <SelectConBusqueda
                                disabled
                                label="Motivo salida"
                                name="motivoSalidaFk"
                                onChange={(value) => {
                                    const motivo = motivoSalidaOptions.find(
                                        (option) => option.value === value,
                                    );
                                    onChange({
                                        ...form,
                                        motivoSalida: motivo?.label ?? '',
                                        motivoSalidaFk: Number(value),
                                    });
                                }}
                                onFocus={onLoadMotivosSalida}
                                options={motivoSalidaOptions}
                                placeholder="Seleccione motivo de salida"
                                value={form.motivoSalidaFk}
                            />
                        </div>
                        <Input disabled label="Componente" value={form.componente} />
                        <Input disabled label="Donador" value={form.donador} />
                        <Input disabled label="Volumen" value={form.volumen ?? ''} />
                        <Input
                            disabled
                            label="Fecha extracción"
                            value={formatDatePuestoSangrado(form.fechaExtraccion)}
                        />
                        <Input
                            disabled
                            label="Fecha caducidad"
                            value={formatDatePuestoSangrado(form.fechaCaducidad)}
                        />
                    </div>

                    <div className="border border-base-200 rounded-sm overflow-hidden h-fit">
                        <div className="bg-base-100 p-3 font-semibold text-base-700">
                            Información unidad
                        </div>
                        <div className="grid grid-cols-[150px_1fr] text-sm">
                            <div className="p-3 border-t border-r border-base-200">Unidad</div>
                            <div className="p-3 border-t border-base-200">{form.unidad}</div>
                            <div className="p-3 border-t border-r border-base-200">
                                Componente
                            </div>
                            <div className="p-3 border-t border-base-200">{form.componente}</div>
                            <div className="p-3 border-t border-r border-base-200">Donador</div>
                            <div className="p-3 border-t border-base-200">{form.donador}</div>
                            <div className="p-3 border-t border-r border-base-200">Volumen</div>
                            <div className="p-3 border-t border-base-200">{form.volumen}</div>
                            <div className="p-3 border-t border-r border-base-200">
                                Fecha extracción
                            </div>
                            <div className="p-3 border-t border-base-200">
                                {formatDatePuestoSangrado(form.fechaExtraccion)}
                            </div>
                            <div className="p-3 border-t border-r border-base-200">
                                Fecha caducidad
                            </div>
                            <div className="p-3 border-t border-base-200">
                                {formatDatePuestoSangrado(form.fechaCaducidad)}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <Button onClick={onClose} text="Cancelar" typeButton="outline" />
                    <Button onClick={onSave} text="Guardar unidad" />
                </div>
            </div>
        </Modal>
    );
};
 */
