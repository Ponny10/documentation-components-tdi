import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TextArea } from 'components/TextArea';
import { Text } from 'components/Text';
import type { _BolsaDashboard } from 'models/dashboard/ingreso';
import type { _Option } from 'models/components/select';

type _Props = {
    isOpen: boolean;
    bolsa: _BolsaDashboard | null;
    loading?: boolean;
    anticoagulanteOptions: _Option[];
    eventoAdversoOptions: _Option[];
    tipoBolsaOptions: _Option[];
    onClose: () => void;
    onChange: (value: _BolsaDashboard) => void;
    onSave: () => void;
};

const formatDateValue = (value?: string | null) => {
    if (!value) return '';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleString('es-MX');
};

export default function BolsaModal({
    isOpen,
    bolsa,
    loading = false,
    anticoagulanteOptions,
    eventoAdversoOptions,
    tipoBolsaOptions,
    onClose,
    onChange,
    onSave,
}: _Props) {
    const updateBolsa = (patch: Partial<_BolsaDashboard>) => {
        if (!bolsa) return;
        onChange({
            ...bolsa,
            ...patch,
        });
    };

    return (
        <Modal
            isFullRender
            isOpen={isOpen}
            onClose={onClose}
            sizeWidthModal={1080}
            sizeHeightModal={720}>
            <Text custom className="text-center text-2xl font-semibold text-base-700">
                Editar bolsa
            </Text>
            <Divider />
            <div className="max-h-[78vh] space-y-4 overflow-y-auto pr-2">
                {!bolsa ? (
                    <Text custom className="text-center text-base-700">
                        {loading ? 'Cargando bolsa...' : 'No hay información disponible.'}
                    </Text>
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                            <Input disabled label="Bolsa" value={bolsa.clave ?? ''} name={''} />
                            <Input
                                disabled
                                label="Ingreso"
                                value={bolsa.ingresoClave ?? ''}
                                name={''}
                            />
                            <Input
                                disabled
                                label="Orden"
                                value={bolsa.ordenClave ?? ''}
                                name={''}
                            />
                            <Input
                                disabled
                                label="Estatus"
                                value={String(bolsa.estatus ?? '')}
                                name={''}
                            />
                            <Input
                                disabled
                                label="Motivo salida"
                                value={bolsa.motivoSalida ?? ''}
                                name={''}
                            />
                            <Input disabled label="Puesto" value={bolsa.puesto ?? ''} name={''} />
                            <Input disabled label="Usuario" value={bolsa.usuario ?? ''} name={''} />
                            <Input
                                disabled
                                label="Fecha inicio"
                                value={formatDateValue(bolsa.fechaInicio)}
                                name={''}
                            />
                            <Input
                                disabled
                                label="Fecha fin"
                                value={formatDateValue(bolsa.fechaFin)}
                                name={''}
                            />
                            <Input
                                disabled
                                label="Fecha efectiva"
                                value={formatDateValue(bolsa.fechaEfectiva)}
                                name={''}
                            />
                            <Input
                                disabled
                                label="Fecha procesamiento"
                                value={formatDateValue(bolsa.fechaProcesamiento)}
                                name={''}
                            />
                            <Input
                                disabled
                                label="Ingreso ligado"
                                value={bolsa.ingreso ?? ''}
                                name={''}
                            />
                        </div>

                        <Divider />

                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                            <SelectConBusqueda
                                label="Anticoagulante"
                                options={anticoagulanteOptions.map((item) => ({
                                    label: item.label,
                                    value: item.value,
                                }))}
                                value={bolsa.anticoagulanteFk ?? ''}
                                onChange={(value) =>
                                    updateBolsa({
                                        anticoagulanteFk: value ? Number(value) : null,
                                    })
                                }
                            />
                            <SelectConBusqueda
                                label="Evento adverso"
                                options={eventoAdversoOptions}
                                value={bolsa.eventoAdversoFk ?? ''}
                                onChange={(value) =>
                                    updateBolsa({
                                        eventoAdversoFk: value ? Number(value) : null,
                                    })
                                }
                            />
                            <SelectConBusqueda
                                label="Tipo bolsa"
                                options={tipoBolsaOptions}
                                value={bolsa.tipoBolsaFk ?? ''}
                                onChange={(value) =>
                                    updateBolsa({
                                        tipoBolsaFk: value ? Number(value) : null,
                                    })
                                }
                            />
                            <Input
                                label="Brazo"
                                type="number"
                                value={bolsa.brazo ?? ''}
                                onChange={(event) =>
                                    updateBolsa({
                                        brazo:
                                            event.target.value === ''
                                                ? null
                                                : Number(event.target.value),
                                    })
                                }
                                name={''}
                            />
                            <Input
                                label="Inspección"
                                type="number"
                                value={bolsa.inspeccion ?? ''}
                                onChange={(event) =>
                                    updateBolsa({
                                        inspeccion:
                                            event.target.value === ''
                                                ? null
                                                : Number(event.target.value),
                                    })
                                }
                                name={''}
                            />
                            <Input
                                label="Tolerancia"
                                type="number"
                                value={bolsa.tolerancia ?? ''}
                                onChange={(event) =>
                                    updateBolsa({
                                        tolerancia:
                                            event.target.value === ''
                                                ? null
                                                : Number(event.target.value),
                                    })
                                }
                                name={''}
                            />
                            <Input
                                label="Volumen final"
                                type="number"
                                value={bolsa.volumenFinal ?? ''}
                                onChange={(event) =>
                                    updateBolsa({
                                        volumenFinal:
                                            event.target.value === ''
                                                ? null
                                                : Number(event.target.value),
                                    })
                                }
                                name={''}
                            />
                            <div className="flex items-end gap-6">
                                <Checkbox
                                    name="doblePuncion"
                                    label="Doble punción"
                                    checked={Boolean(bolsa.doblePuncion)}
                                    onChange={(checked) => updateBolsa({ doblePuncion: checked })}
                                />
                                <Checkbox
                                    name="dificultad"
                                    label="Dificultad"
                                    checked={Boolean(bolsa.dificultad)}
                                    onChange={(checked) => updateBolsa({ dificultad: checked })}
                                />
                            </div>
                        </div>

                        <TextArea
                            label="Comentarios"
                            name="comentariosBolsa"
                            rows={4}
                            value={bolsa.comentarios ?? ''}
                            onChange={(event) => updateBolsa({ comentarios: event.target.value })}
                        />

                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <Input
                                disabled
                                label="Rechazo complemento"
                                value={bolsa.rechazoComplemento ?? ''}
                                name={''}
                            />
                            <Input
                                disabled
                                label="Combinada"
                                value={bolsa.combinada ? 'Si' : 'No'}
                                name={''}
                            />
                        </div>
                    </>
                )}

                <div className="flex justify-end gap-3 pt-2">
                    <Button text="Cerrar" typeButton="outline" onClick={onClose} />
                    <Button disabled={!bolsa || loading} text="Guardar" onClick={onSave} />
                </div>
            </div>
        </Modal>
    );
}
