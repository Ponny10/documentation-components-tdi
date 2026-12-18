import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Button from 'components/Button';
import DatePickerInput from 'components/DatePicker';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import type {
    _ControlAnalisisFilters,
    _ControlAnalisisMode,
} from 'models/administracion/catalogos/controlAnalisis';
import type { _ControlCodigo } from 'models/administracion/catalogos/controlCodigo';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { requestApi } from 'utils/requestAPI';
import { QualityAnalysisChart } from './QualityAnalysisChart';
import { getRuleCount, getTrendDirection, WESTGARD_RULES } from './qualityAnalysisHelpers';

type Props = {
    mode: _ControlAnalisisMode;
    title: string;
    subtitle: string;
};

type _Option = {
    label: string;
    value: string | number;
};

const modeLabels: Record<_ControlAnalisisMode, string> = {
    shift: 'Shift Analysis',
    trending: 'Trending',
    westgard: 'Westgard',
};

const ChartLegend = ({ mode }: { mode: _ControlAnalisisMode }) => {
    if (mode === 'trending') {
        return (
            <div className="flex flex-wrap items-center gap-4 text-sm text-base-700">
                <div className="flex items-center gap-2">
                    <span>Tendencia</span>
                    <span className="inline-block w-10 h-1 rounded-sm bg-violet-500" />
                </div>
                <div className="flex items-center gap-2">
                    <span>Media</span>
                    <span className="inline-block w-10 border-t-2 border-dashed border-sky-500" />
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap items-center gap-4 text-sm text-base-700">
            <div className="flex items-center gap-2">
                <span>1 desviación</span>
                <span className="inline-block w-8 h-4 rounded-sm bg-green-600" />
            </div>
            <div className="flex items-center gap-2">
                <span>2 desviaciones</span>
                <span className="inline-block w-8 h-4 rounded-sm bg-amber-500" />
            </div>
            <div className="flex items-center gap-2">
                <span>3 desviaciones</span>
                <span className="inline-block w-8 h-4 rounded-sm bg-red-600" />
            </div>
        </div>
    );
};

export const QualityAnalysisPage = ({ mode, title, subtitle }: Props) => {
    const dispatch = useDispatch();
    const [pruebaCombo, setPruebaCombo] = useState<_Option[]>([]);
    const modeState = useSelector(
        (state: RootState) => state.administracion.catalogos.controlAnalisisReducer[mode],
    );
    const controlCombo = useSelector(
        (state: RootState) => state.administracion.catalogos.controlReducer.combo,
    );

    useEffect(() => {
        dispatch(actions.administracion.catalogos.controlActions.getComboControl());
        dispatch(
            actions.administracion.catalogos.controlAnalisisActions.getControlAnalisis({
                mode,
                filters: modeState.filters,
            }),
        );
    }, [dispatch, mode]);

    useEffect(() => {
        const loadPruebas = async () => {
            if (!modeState.filters.controlId) {
                setPruebaCombo([]);
                return;
            }

            const response = await requestApi<_ControlCodigo[]>({
                method: 'GET',
                target: `api/ControlCodigo/Control/${modeState.filters.controlId}`,
            });

            if (response.success) {
                setPruebaCombo(
                    response.data.map((prueba) => ({
                        label: `${prueba.codigo} - ${prueba.descripcion}`,
                        value: prueba.codigo,
                    })),
                );
            }
        };

        loadPruebas();
    }, [modeState.filters.controlId]);

    const updateFilters = (filters: Partial<_ControlAnalisisFilters>) => {
        dispatch(
            actions.administracion.catalogos.controlAnalisisActions.setControlAnalisisFilters({
                mode,
                data: filters,
            }),
        );
    };

    const summary = modeState.data?.resumen;
    const points = modeState.data?.puntos ?? [];
    const hasSelectedControl = !!modeState.filters.controlId;

    return (
        <div className="flex flex-col h-full bg-white p-3 gap-3">
            <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                    <h2 className="text-xl font-semibold text-base-700">{title}</h2>
                    <p className="text-sm text-base-500">{subtitle}</p>
                </div>
                <div className="flex gap-2">
                    <Button
                        text="Actualizar"
                        onClick={() =>
                            dispatch(
                                actions.administracion.catalogos.controlAnalisisActions.getControlAnalisis(
                                    {
                                        mode,
                                        filters: modeState.filters,
                                    },
                                ),
                            )
                        }
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                <SelectConBusqueda
                    label="Control"
                    name={`${mode}-control`}
                    options={controlCombo}
                    placeholder="Selecciona un control"
                    value={modeState.filters.controlId}
                    onChange={(value) =>
                        updateFilters({ controlId: Number(value) || 0, codigoExamen: '' })
                    }
                />
                <Input
                    label="Lote"
                    name={`${mode}-lote`}
                    placeholder="Filtrar por lote"
                    value={modeState.filters.lote}
                    onChange={(event) => updateFilters({ lote: event.target.value })}
                />
                <SelectConBusqueda
                    label="Código de examen"
                    name={`${mode}-codigo`}
                    options={pruebaCombo}
                    placeholder="Selecciona una prueba"
                    value={modeState.filters.codigoExamen}
                    onChange={(value) => updateFilters({ codigoExamen: String(value ?? '') })}
                />
                <DatePickerInput
                    label="Fecha inicio"
                    name={`${mode}-fecha-inicio`}
                    showTimeSelect
                    selected={
                        modeState.filters.fechaInicio
                            ? new Date(modeState.filters.fechaInicio)
                            : null
                    }
                    onChange={(date) =>
                        updateFilters({ fechaInicio: date ? date.toISOString() : null })
                    }
                />
                <DatePickerInput
                    label="Fecha fin"
                    name={`${mode}-fecha-fin`}
                    showTimeSelect
                    selected={
                        modeState.filters.fechaFin ? new Date(modeState.filters.fechaFin) : null
                    }
                    onChange={(date) =>
                        updateFilters({ fechaFin: date ? date.toISOString() : null })
                    }
                />
            </div>

            {hasSelectedControl && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div className="border border-base-200 rounded-md p-3">
                        <p className="text-xs text-base-500">Resultados</p>
                        <p className="text-lg font-semibold text-base-700">
                            {summary?.totalResultados ?? 0}
                        </p>
                    </div>
                    <div className="border border-base-200 rounded-md p-3">
                        <p className="text-xs text-base-500">
                            {mode === 'westgard'
                                ? 'Rechazos'
                                : mode === 'shift'
                                  ? 'Resultados'
                                  : 'Media real'}
                        </p>
                        <p
                            className={`text-lg font-semibold ${mode === 'westgard' ? 'text-error' : 'text-base-700'}`}>
                            {mode === 'westgard'
                                ? (summary?.totalRechazos ?? 0)
                                : mode === 'shift'
                                  ? (summary?.totalResultados ?? 0)
                                  : (summary?.mediaResultados?.toFixed(2) ?? '0.00')}
                        </p>
                    </div>
                    <div className="border border-base-200 rounded-md p-3">
                        <p className="text-xs text-base-500">Media objetivo</p>
                        <p className="text-lg font-semibold text-base-700">
                            {summary?.mediaObjetivo?.toFixed(2) ?? '0.00'}
                        </p>
                    </div>
                    <div className="border border-base-200 rounded-md p-3">
                        <p className="text-xs text-base-500">
                            {mode === 'trending' ? 'Pendiente de tendencia' : 'Desviacion objetivo'}
                        </p>
                        <p className="text-lg font-semibold text-base-700">
                            {mode === 'trending'
                                ? (summary?.pendienteTendencia?.toFixed(4) ?? '0.0000')
                                : (summary?.desviacionObjetivo?.toFixed(2) ?? '0.00')}
                        </p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-3 flex-1 min-h-0">
                <div className="flex flex-col gap-3 min-h-0">
                    <QualityAnalysisChart
                        controlSelected={hasSelectedControl}
                        mode={mode}
                        data={modeState.data ?? { puntos: [], resumen: {} as any }}
                    />

                    {(mode === 'westgard' || mode === 'trending') && <ChartLegend mode={mode} />}
                </div>

                <div className="border border-base-200 rounded-md bg-white p-3 overflow-auto">
                    <h3 className="text-sm font-semibold text-base-700 mb-2">{modeLabels[mode]}</h3>

                    {!hasSelectedControl && (
                        <p className="text-sm text-base-500">Seleccione un control</p>
                    )}

                    {hasSelectedControl &&
                        mode === 'westgard' &&
                        summary?.configuracionIncompleta && (
                            <div className="border border-amber-400 bg-amber-50 rounded-md p-2 mb-2">
                                <p className="text-xs font-semibold text-amber-700">
                                    Configuracion incompleta
                                </p>
                                <p className="text-xs text-base-600">
                                    {summary.mensajeConfiguracion}
                                </p>
                            </div>
                        )}

                    {hasSelectedControl &&
                        mode === 'westgard' &&
                        WESTGARD_RULES.map((rule) => {
                            const count = getRuleCount(points, rule.code);
                            const hasRejection = rule.severity === 'rejection' && count > 0;
                            const hasWarning = rule.severity === 'warning' && count > 0;

                            return (
                                <div
                                    key={rule.code}
                                    className={`border rounded-md p-2 mb-2 ${
                                        hasRejection
                                            ? 'border-error bg-red-50'
                                            : hasWarning
                                              ? 'border-amber-400 bg-amber-50'
                                              : 'border-base-200'
                                    }`}>
                                    <p className="text-xs font-semibold text-base-700">
                                        {rule.label}
                                    </p>
                                    <p className="text-xs text-base-500">Incidencias: {count}</p>
                                </div>
                            );
                        })}

                    {hasSelectedControl && mode === 'trending' && (
                        <div className="space-y-3">
                            <div className="border border-base-200 rounded-md p-2">
                                <p className="text-xs text-base-500">Direccion</p>
                                <p className="text-sm font-semibold text-base-700">
                                    {getTrendDirection(summary?.pendienteTendencia ?? 0)}
                                </p>
                            </div>
                            <div className="border border-base-200 rounded-md p-2">
                                <p className="text-xs text-base-500">Media real</p>
                                <p className="text-sm font-semibold text-base-700">
                                    {summary?.mediaResultados?.toFixed(2) ?? '0.00'}
                                </p>
                            </div>
                            <div className="border border-base-200 rounded-md p-2">
                                <p className="text-xs text-base-500">Rango observado</p>
                                <p className="text-sm font-semibold text-base-700">
                                    {(summary?.minimo ?? 0).toFixed(2)} -{' '}
                                    {(summary?.maximo ?? 0).toFixed(2)}
                                </p>
                            </div>
                        </div>
                    )}

                    {hasSelectedControl && mode === 'shift' && (
                        <div className="space-y-3">
                            <div className="border border-base-200 rounded-md p-2">
                                <p className="text-xs text-base-500">Resultados evaluados</p>
                                <p className="text-sm font-semibold text-base-700">
                                    {summary?.totalResultados ?? 0}
                                </p>
                            </div>
                            <p className="text-xs text-base-500">
                                Esta vista no muestra alertas Westgard ni corridas.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
