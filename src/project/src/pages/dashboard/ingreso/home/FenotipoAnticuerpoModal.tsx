import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Text } from 'components/Text';
import type { _FenotipoAnticuerpo } from 'models/dashboard/ingreso/fenotipoAnticuerpo';

type _Option = {
    label: string;
    value: string | number;
};

type _Props = {
    isOpen: boolean;
    loading?: boolean;
    data: _FenotipoAnticuerpo | null;
    fenotipoOptions: _Option[];
    tecnicaOptions: _Option[];
    onClose: () => void;
    onChange: (value: _FenotipoAnticuerpo) => void;
    onSave: () => void;
};

const fenotipoFieldRows: Array<Array<keyof NonNullable<_FenotipoAnticuerpo['fenotipo']>>> = [
    ['ctrlRh', 'du', 'antiH', 'lectina'],
    ['fenotipoC', 'fenotipocc', 'fenotipoE', 'fenotipoee'],
    ['fenotipoD', 'fenotipoM', 'fenotipoN', 'fenotipoS'],
    ['fenotipoFs', 'fenotipoP1', 'fenotipoFya', 'fenotipoFyb'],
    ['fenotipoK1', 'fenotipoK2', 'fenotipoJka', 'fenotipoJkb'],
    ['fenotipoLea', 'fenotipoLeb', 'fenotipoDia', 'fenotipoCd'],
    ['fenotipoAt', 'fenotipoAb', 'kell', 'diego'],
    ['grupoDirectoA1', 'grupoDirectoA2', 'grupoDirectoB', 'grupoDirectoO'],
    ['grupoInversoA1', 'grupoInversoA2', 'grupoInversoB', 'grupoInversoO'],
    ['cell1', 'cell2', 'cell3', 'rastreo'],
];

const anticuerpoFieldRows: Array<Array<keyof NonNullable<_FenotipoAnticuerpo['anticuerpoDonador']>>> = [
    ['coombs', 'metodo', 'tipo', 'lote'],
    ['caducidad', 'celdas', 's1', 's2'],
    ['c1', 'c2', 'c3', 'c4'],
    ['c5', 'c6', 'c7', 'c8'],
    ['c9', 'c10', 'c11', 'c12'],
    ['c13', 'c14', 'c15', 'at'],
    ['resultado', 'igG', 'c3d', 'ctl'],
];

const fieldLabel = (field: string) =>
    field
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, (letter) => letter.toUpperCase())
        .trim();

export default function FenotipoAnticuerpoModal({
    isOpen,
    loading = false,
    data,
    fenotipoOptions,
    tecnicaOptions,
    onClose,
    onChange,
    onSave,
}: _Props) {
    const updateFenotipoField = (
        field: keyof NonNullable<_FenotipoAnticuerpo['fenotipo']>,
        value: string | number | null,
    ) => {
        if (!data) return;
        onChange({
            ...data,
            fenotipo: {
                ...data.fenotipo,
                [field]: value === '' ? null : value,
            },
        });
    };

    const updateAnticuerpoField = (
        target: 'anticuerpoDonador' | 'anticuerpoPaciente',
        field: keyof NonNullable<_FenotipoAnticuerpo['anticuerpoDonador']>,
        value: string | number | null,
    ) => {
        if (!data) return;
        const currentTarget = data[target] ?? {};
        onChange({
            ...data,
            [target]: {
                ...currentTarget,
                [field]: value === '' ? null : value,
            },
        });
    };

    const renderAnticuerpoSection = (
        title: string,
        target: 'anticuerpoDonador' | 'anticuerpoPaciente',
        current: _FenotipoAnticuerpo['anticuerpoDonador'] | _FenotipoAnticuerpo['anticuerpoPaciente'],
    ) => {
        if (!current) return null;

        return (
            <div className="space-y-3">
                <Text custom className="text-lg font-semibold text-base-700">
                    {title}
                </Text>
                {anticuerpoFieldRows.map((row, rowIndex) => (
                    <div
                        key={`${target}-${rowIndex}`}
                        className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                        {row.map((field) => (
                            <Input
                                key={`${target}-${String(field)}`}
                                label={fieldLabel(String(field))}
                                value={
                                    current[field] === null || current[field] === undefined
                                        ? ''
                                        : String(current[field])
                                }
                                onChange={(event) =>
                                    updateAnticuerpoField(target, field, event.target.value)
                                }
                            />
                        ))}
                    </div>
                ))}
            </div>
        );
    };

    return (
        <Modal
            isFullRender
            isOpen={isOpen}
            onClose={onClose}
            sizeWidthModal={1180}
            sizeHeightModal={680}>
            <div className="space-y-4 max-h-[72vh] overflow-y-auto pr-2">
                <Text custom className="text-center text-2xl font-semibold text-base-700">
                    Fenotipos y anticuerpos
                </Text>
                <Divider />

                {!data ? (
                    <Text custom className="text-center text-base-700">
                        {loading ? 'Cargando información...' : 'No hay información disponible.'}
                    </Text>
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <Input disabled label="Donador" value={data.donador} />
                            <Input disabled label="Paciente" value={data.paciente ?? 'No dirigida'} />
                        </div>

                        <div className="space-y-3">
                            <Text custom className="text-lg font-semibold text-base-700">
                                Fenotipo
                            </Text>
                            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                <SelectConBusqueda
                                    label="Tipo fenotipo"
                                    options={fenotipoOptions}
                                    value={data.fenotipo.fenotipoFk ?? ''}
                                    onChange={(value) =>
                                        updateFenotipoField('fenotipoFk', value ? Number(value) : null)
                                    }
                                />
                                <SelectConBusqueda
                                    label="Técnica"
                                    options={tecnicaOptions}
                                    value={data.fenotipo.fenotipoTecnicaFk ?? ''}
                                    onChange={(value) =>
                                        updateFenotipoField(
                                            'fenotipoTecnicaFk',
                                            value ? Number(value) : null,
                                        )
                                    }
                                />
                            </div>

                            {fenotipoFieldRows.map((row, rowIndex) => (
                                <div
                                    key={`fenotipo-row-${rowIndex}`}
                                    className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                                    {row.map((field) => (
                                        <Input
                                            key={String(field)}
                                            label={fieldLabel(String(field))}
                                            value={
                                                data.fenotipo[field] === null ||
                                                data.fenotipo[field] === undefined
                                                    ? ''
                                                    : String(data.fenotipo[field])
                                            }
                                            onChange={(event) =>
                                                updateFenotipoField(field, event.target.value)
                                            }
                                        />
                                    ))}
                                </div>
                            ))}

                            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                                <Input
                                    label="Antígeno presente"
                                    value={data.fenotipo.antigenoPresente ?? ''}
                                    onChange={(event) =>
                                        updateFenotipoField('antigenoPresente', event.target.value)
                                    }
                                />
                                <Input
                                    label="Fenotipo probable"
                                    value={data.fenotipo.fenotipoProbable ?? ''}
                                    onChange={(event) =>
                                        updateFenotipoField('fenotipoProbable', event.target.value)
                                    }
                                />
                                <Input
                                    label="Comentarios"
                                    value={data.fenotipo.comentarios ?? ''}
                                    onChange={(event) =>
                                        updateFenotipoField('comentarios', event.target.value)
                                    }
                                />
                            </div>
                        </div>

                        <Divider />
                        {renderAnticuerpoSection(
                            'Anticuerpos donador',
                            'anticuerpoDonador',
                            data.anticuerpoDonador,
                        )}
                        {data.pacienteFk && data.anticuerpoPaciente && (
                            <>
                                <Divider />
                                {renderAnticuerpoSection(
                                    'Anticuerpos paciente',
                                    'anticuerpoPaciente',
                                    data.anticuerpoPaciente,
                                )}
                            </>
                        )}
                    </>
                )}

                <div className="flex justify-end gap-3 pt-4">
                    <Button text="Cancelar" typeButton="outline" onClick={onClose} />
                    <Button disabled={!data || loading} text="Guardar" onClick={onSave} />
                </div>
            </div>
        </Modal>
    );
}
