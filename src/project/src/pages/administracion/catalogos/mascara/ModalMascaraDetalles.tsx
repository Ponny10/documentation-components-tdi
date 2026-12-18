import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Select } from 'components/Select';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _Mascara, _MascaraDetalle } from 'models/administracion/catalogos/mascara';
import { mascaraMapper } from 'store/sagas/administracion/catalogos/mascara/mascaraMapper';
import type { _Option } from 'models/components/select';
import { mascaraRequest } from 'store/sagas/administracion/catalogos/mascara/mascaraRequest';
import { controlMascaraRequest } from 'store/sagas/administracion/catalogos/controlMascara/controlMascaraRequest';
import { actions } from 'store/slices';

type _ModalMascaraDetallesProps = {
    catalog?: _Mascara;
    isOpen: boolean;
    onClose: () => void;
    onSaved: () => void;
};

export const ModalMascaraDetalles = ({
    catalog,
    isOpen,
    onClose,
    onSaved,
}: _ModalMascaraDetallesProps) => {
    const dispatch = useDispatch();
    const [detalles, setDetalles] = useState<_MascaraDetalle[]>([]);
    const [options, setOptions] = useState<_Option[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            if (!isOpen || !catalog?.mascaraId) {
                return;
            }

            setLoading(true);
            const [mascaraResponse, controlMascaraResponse] = await Promise.all([
                mascaraRequest.getById(catalog.mascaraId),
                controlMascaraRequest.combo(),
            ]);

            if (!mascaraResponse.success) {
                dispatch(
                    actions.general.setToast({
                        id: Date.now(),
                        message: mascaraResponse.errors[0].message,
                        type: 'error',
                    }),
                );
                setLoading(false);
                return;
            }

            if (!controlMascaraResponse.success) {
                dispatch(
                    actions.general.setToast({
                        id: Date.now(),
                        message: controlMascaraResponse.errors[0].message,
                        type: 'error',
                    }),
                );
                setLoading(false);
                return;
            }

            setDetalles(
                (mascaraResponse.data.mascaraDetalles ?? []).map((detail, index) => ({
                    ...detail,
                    orden: detail.orden ?? index + 1,
                })),
            );
            setOptions(
                (controlMascaraResponse.data ?? []).map((item) => ({
                    value: String(item.controlMascaraId),
                    label: item.descripcion ?? '',
                })),
            );
            setLoading(false);
        };

        loadData();
    }, [isOpen, catalog?.mascaraId]);

    const handleAddDetalle = () => {
        if (!catalog?.mascaraId) return;

        setDetalles((prev) => [
            ...prev,
            {
                orden: prev.length + 1,
                mascaraFk: catalog.mascaraId,
                controlMascaraFk: 0,
                controlMascara: '',
            },
        ]);
    };

    const handleRemoveDetalle = (index: number) => {
        setDetalles((prev) =>
            prev
                .filter((_, itemIndex) => itemIndex !== index)
                .map((item, itemIndex) => ({
                    ...item,
                    orden: itemIndex + 1,
                })),
        );
    };

    const handleChangeDetalle = (index: number, controlMascaraFk: number) => {
        const selected = options.find((item) => Number(item.value) === Number(controlMascaraFk));

        setDetalles((prev) =>
            prev.map((item, itemIndex) =>
                itemIndex === index
                    ? {
                          ...item,
                          controlMascaraFk,
                          controlMascara: selected?.label ?? '',
                      }
                    : item,
            ),
        );
    };

    const handleSave = async () => {
        if (!catalog?.mascaraId) return;

        if (detalles.some((item) => !item.controlMascaraFk)) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Todos los detalles deben tener una referencia seleccionada.',
                    type: 'error',
                }),
            );
            return;
        }

        const response = await mascaraRequest.updateDetalles(
            catalog.mascaraId,
            mascaraMapper.toApiDetalles(detalles),
        );

        if (!response.success) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
            return;
        }

        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: 'Detalles de máscara actualizados correctamente.',
                type: 'success',
            }),
        );
        onSaved();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={960}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`Detalles de máscara${catalog?.descripcion ? `: ${catalog.descripcion}` : ''}`}
            />
            <Divider className="mt-3 mb-3" />

            <div className="flex justify-end mb-3">
                <Button className="min-w-36" onClick={handleAddDetalle} text="Agregar detalle" />
            </div>

            <div className="max-h-[420px] overflow-auto border border-base-200 rounded-lg">
                <table className="table-auto w-full text-sm text-left text-base-850">
                    <thead className="bg-base-100 sticky top-0 z-1">
                        <tr>
                            <th className="p-3 border-r border-base-200 w-[100px]">Orden</th>
                            <th className="p-3 border-r border-base-200">Referencia</th>
                            <th className="p-3 w-[90px]">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {detalles.map((detalle, index) => (
                            <tr key={`${detalle.mascaraDetalleId ?? 'new'}-${index}`} className="border-b border-base-200">
                                <td className="p-3 border-r border-base-200">{index + 1}</td>
                                <td className="p-3 border-r border-base-200">
                                    <Select
                                        classSelect="w-full"
                                        defaultValue="Seleccione una referencia"
                                        name={`controlMascaraFk-${index}`}
                                        onChange={(value) => handleChangeDetalle(index, Number(value))}
                                        options={options}
                                        value={detalle.controlMascaraFk || ''}
                                    />
                                </td>
                                <td className="p-3">
                                    <div className="flex justify-center">
                                        <Svg
                                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                                            name="x"
                                            onClick={() => handleRemoveDetalle(index)}
                                            size={20}
                                            tooltip="Quitar detalle"
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {!loading && detalles.length === 0 && (
                            <tr>
                                <td className="p-6 text-center text-base-700" colSpan={3}>
                                    No hay detalles configurados.
                                </td>
                            </tr>
                        )}
                        {loading && (
                            <tr>
                                <td className="p-6 text-center text-base-700" colSpan={3}>
                                    Cargando detalles...
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex justify-end gap-3 mt-4">
                <Button
                    className="min-w-28 text-base-700 hover:bg-base-500 hover:text-base-300"
                    onClick={onClose}
                    text="Cancelar"
                />
                <Button className="min-w-28" onClick={handleSave} text="Guardar" />
            </div>
        </Modal>
    );
};
