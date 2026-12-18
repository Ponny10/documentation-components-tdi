import { useEffect, useMemo, useState } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { formatValue } from './helpers';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { AppDispatch } from 'store/index';
import type { _Option } from 'models/components/select';
import type {
    _SolicitudEventosAdversosRequest,
    _SolicitudRow,
    _SolicitudTransfusionUnit,
} from 'models/dashboard/solicitud';

type _ModalEventosAdversosSolicitudProps = {
    eventoOptions: _Option[];
    isOpen: boolean;
    loading: boolean;
    onClose: () => void;
    onSubmit: (request: _SolicitudEventosAdversosRequest) => void;
    saving: boolean;
    solicitud: _SolicitudRow | null;
    units: _SolicitudTransfusionUnit[];
};

export const ModalEventosAdversosSolicitud = ({
    eventoOptions,
    isOpen,
    loading,
    onClose,
    onSubmit,
    saving,
    solicitud,
    units,
}: _ModalEventosAdversosSolicitudProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const transfusedUnits = useMemo(
        () => units.filter((unit) => Boolean(unit.transfusionId)),
        [units],
    );
    const [values, setValues] = useState<Record<number, string | number>>({});

    useEffect(() => {
        if (!isOpen) return;
        setValues(
            Object.fromEntries(
                transfusedUnits.map((unit) => [
                    unit.transfusionId ?? 0,
                    unit.eventoAdversoFk ?? '',
                ]),
            ),
        );
    }, [isOpen, transfusedUnits]);

    const submit = () => {
        if (!solicitud) return;
        const selected = transfusedUnits
            .map((unit) => ({
                transfusionId: unit.transfusionId ?? 0,
                eventoAdversoFk: Number(values[unit.transfusionId ?? 0] || 0),
            }))
            .filter(
                ({ eventoAdversoFk, transfusionId }) => eventoAdversoFk > 0 && transfusionId > 0,
            );
        if (!selected.length) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Seleccione al menos un evento adverso.',
                    type: 'warning',
                }),
            );
            return;
        }
        onSubmit({ solicitudId: solicitud.solicitudId, unidades: selected });
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            sizeWidthModal={1100}
            styleModal={{
                width: 'min(1100px, calc(100vw - 48px))',
                maxHeight: 'calc(100vh - 48px)',
                overflow: 'hidden',
            }}>
            <Text
                text="Eventos adversos de transfusión"
                custom
                className="text-2xl text-base-700 font-semibold text-center"
            />
            <Divider className='mt-2 mb-2' />
            <div className="flex max-h-[calc(100vh-64px)] min-h-0 flex-col gap-2">
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                    <Input
                        name="folioEventos"
                        label="Folio"
                        value={formatValue(solicitud?.folio)}
                        disabled
                    />
                    <Input
                        name="pacienteEventos"
                        label="Paciente"
                        value={formatValue(solicitud?.paciente)}
                        disabled
                    />
                </div>
                <div className="min-h-0 flex-1 overflow-auto rounded-sm border border-base-200">
                    <table className="w-full min-w-[920px] text-left text-sm text-base-700">
                        <thead className="sticky top-0 bg-base-100">
                            <tr>
                                <th className="p-3">Unidad</th>
                                <th className="p-3">Clave de fragmentación</th>
                                <th className="p-3">Componente</th>
                                <th className="p-3">Donador</th>
                                <th className="p-3">ABO</th>
                                <th className="p-3">Evento adverso</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td className="p-6 text-center" colSpan={6}>
                                        Cargando unidades...
                                    </td>
                                </tr>
                            ) : !transfusedUnits.length ? (
                                <tr>
                                    <td className="p-6 text-center" colSpan={6}>
                                        No hay unidades transfundidas.
                                    </td>
                                </tr>
                            ) : (
                                transfusedUnits.map((unit) => {
                                    const id = unit.transfusionId ?? 0;
                                    return (
                                        <tr key={id} className="border-t border-base-200">
                                            <td className="p-2">{formatValue(unit.unidad)}</td>
                                            <td className="p-2">
                                                {formatValue(unit.claveFragmentacion)}
                                            </td>
                                            <td className="p-2">
                                                {formatValue(unit.fragmentacion)}
                                            </td>
                                            <td className="p-2">{formatValue(unit.donador)}</td>
                                            <td className="p-2">{formatValue(unit.abo)}</td>
                                            <td className="min-w-[260px] p-2">
                                                <SelectConBusqueda
                                                    label=""
                                                    options={eventoOptions}
                                                    value={values[id] ?? ''}
                                                    onChange={(value) =>
                                                        setValues((current) => ({
                                                            ...current,
                                                            [id]:
                                                                typeof value === 'boolean'
                                                                    ? String(value)
                                                                    : value,
                                                        }))
                                                    }
                                                />
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="flex justify-end gap-2">
                    <Button text="Cerrar" typeButton="base" disabled={saving} onClick={onClose} />
                    <Button
                        text={saving ? 'Guardando...' : 'Guardar'}
                        typeButton="base"
                        disabled={saving || loading}
                        onClick={submit}
                    />
                </div>
            </div>
        </Modal>
    );
};
