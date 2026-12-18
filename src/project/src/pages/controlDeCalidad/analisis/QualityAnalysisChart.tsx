import { useMemo } from 'react';

import type {
    _ControlAnalisisMode,
    _ControlAnalisisPoint,
    _ControlAnalisisResponse,
} from 'models/administracion/catalogos/controlAnalisis';
import { formatDateTime } from 'src/utils/formatDates';
import { getMovingAverage, getPrimaryRule } from './qualityAnalysisHelpers';

type Props = {
    controlSelected: boolean;
    mode: _ControlAnalisisMode;
    data: _ControlAnalisisResponse;
};

export const QualityAnalysisChart = ({ controlSelected, mode, data }: Props) => {
    const points = data.puntos;
    const movingAverage = useMemo(() => getMovingAverage(points), [points]);

    if (!controlSelected) {
        return (
            <div className="border border-base-200 rounded-md bg-white p-6 text-sm text-base-500">
                Es necesario que seleccione un control para renderizar la gráfica.
            </div>
        );
    }

    if (points.length === 0) {
        return (
            <div className="border border-base-200 rounded-md bg-white p-6 text-sm text-base-500">
                No hay resultados para los filtros seleccionados.
            </div>
        );
    }

    const width = 980;
    const height = 430;
    const margin = { top: 24, right: 20, bottom: 60, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;
    const timestamps = points.map((point) => new Date(point.fecha).getTime());
    const minTimestamp = Math.min(...timestamps);
    const maxTimestamp = Math.max(...timestamps);

    const mean = data.resumen.mediaObjetivo;
    const sd = data.resumen.desviacionObjetivo;
    const safeSd = sd > 0 ? sd : 1;
    const values = [
        ...points.map((point) => point.resultado),
        mean - safeSd * 3,
        mean + safeSd * 3,
        ...movingAverage,
    ];
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const padding = Math.max((maxValue - minValue) * 0.12, 1);
    const domainMin = minValue - padding;
    const domainMax = maxValue + padding;

    const xForIndex = (index: number) => {
        if (points.length === 1 || minTimestamp === maxTimestamp)
            return margin.left + innerWidth / 2;

        return (
            margin.left +
            ((timestamps[index] - minTimestamp) / (maxTimestamp - minTimestamp)) * innerWidth
        );
    };

    const yForValue = (value: number) =>
        margin.top +
        innerHeight -
        ((value - domainMin) / (domainMax - domainMin || 1)) * innerHeight;

    const polylinePoints = points
        .map((point, index) => `${xForIndex(index)},${yForValue(point.resultado)}`)
        .join(' ');

    const movingAveragePoints = movingAverage
        .map((value, index) => `${xForIndex(index)},${yForValue(value)}`)
        .join(' ');

    const regression = (() => {
        const xValues = points.map((_, index) => index + 1);
        const yValues = points.map((point) => point.resultado);
        const xMean = xValues.reduce((acc, value) => acc + value, 0) / xValues.length;
        const yMean = yValues.reduce((acc, value) => acc + value, 0) / yValues.length;
        const numerator = xValues.reduce(
            (acc, value, index) => acc + (value - xMean) * (yValues[index] - yMean),
            0,
        );
        const denominator = xValues.reduce((acc, value) => acc + (value - xMean) ** 2, 0) || 1;
        const slope = numerator / denominator;
        const intercept = yMean - slope * xMean;

        return {
            start: intercept + slope * 1,
            end: intercept + slope * points.length,
        };
    })();

    const alertPoints = mode === 'westgard' ? points.filter((point) => point.tieneAlerta) : [];
    const showDeviationLines = mode === 'westgard';
    const yTicks = Array.from({ length: 7 }, (_, index) => {
        const value = domainMin + ((domainMax - domainMin) * index) / 6;
        return Number(value.toFixed(2));
    });

    return (
        <div className="border border-base-200 rounded-md bg-white p-3 overflow-x-auto">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[900px]">
                {[3, 2, 1, 0, -1, -2, -3].map((multiplier) => {
                    if (!showDeviationLines && multiplier !== 0) return null;

                    const value = mean + safeSd * multiplier;
                    const y = yForValue(value);
                    const color =
                        multiplier === 0
                            ? '#4b5563'
                            : Math.abs(multiplier) === 3
                              ? '#dc2626'
                              : Math.abs(multiplier) === 2
                                ? '#f59e0b'
                                : '#16a34a';

                    return (
                        <g key={`line-${multiplier}`}>
                            <line
                                x1={margin.left}
                                y1={y}
                                x2={width - margin.right}
                                y2={y}
                                stroke={color}
                                strokeDasharray={multiplier === 0 ? '0' : '6 4'}
                                strokeWidth={multiplier === 0 ? 1.5 : 1}
                            />
                            {showDeviationLines && (
                                <text
                                    x={width - margin.right + 4}
                                    y={y + 4}
                                    fontSize="9"
                                    fill={color}>
                                    {multiplier === 0
                                        ? 'Media'
                                        : `${multiplier > 0 ? '+' : ''}${multiplier} SD`}
                                </text>
                            )}
                        </g>
                    );
                })}

                {yTicks.map((tick) => (
                    <g key={`y-${tick}`}>
                        <line
                            x1={margin.left}
                            y1={yForValue(tick)}
                            x2={margin.left - 6}
                            y2={yForValue(tick)}
                            stroke="#374151"
                        />
                        <text
                            x={margin.left - 10}
                            y={yForValue(tick) + 4}
                            textAnchor="end"
                            fontSize="10"
                            fill="#374151">
                            {tick.toFixed(2)}
                        </text>
                    </g>
                ))}

                <line
                    x1={margin.left}
                    y1={margin.top}
                    x2={margin.left}
                    y2={height - margin.bottom}
                    stroke="#111827"
                />
                <line
                    x1={margin.left}
                    y1={height - margin.bottom}
                    x2={width - margin.right}
                    y2={height - margin.bottom}
                    stroke="#111827"
                />

                <polyline fill="none" stroke="#6b7280" strokeWidth="2" points={polylinePoints} />

                {mode === 'trending' && (
                    <>
                        <polyline
                            fill="none"
                            stroke="#0ea5e9"
                            strokeDasharray="6 6"
                            strokeWidth="2"
                            points={movingAveragePoints}
                        />
                        <line
                            x1={xForIndex(0)}
                            y1={yForValue(regression.start)}
                            x2={xForIndex(points.length - 1)}
                            y2={yForValue(regression.end)}
                            stroke="#8b5cf6"
                            strokeWidth="2"
                        />
                    </>
                )}

                {points.map((point, index) => {
                    const hasWarningOnly =
                        point.reglasVioladas.includes('1-2s') && !point.tieneRechazo;
                    const pointColor =
                        mode === 'westgard' && point.tieneRechazo
                            ? '#dc2626'
                            : mode === 'westgard' && (point.tieneAdvertencia || hasWarningOnly)
                              ? '#f59e0b'
                              : '#111827';
                    const pointRadius = mode === 'westgard' && point.tieneAlerta ? 5 : 4;

                    return (
                        <g key={point.resultadoCalidadId}>
                            <circle
                                cx={xForIndex(index)}
                                cy={yForValue(point.resultado)}
                                fill={pointColor}
                                r={pointRadius}
                                stroke="#ffffff"
                                strokeWidth="1.5">
                                <title>{`Fecha: ${formatDateTime(point.fecha)}\nResultado: ${point.resultado}`}</title>
                            </circle>
                            <text
                                x={xForIndex(index)}
                                y={height - margin.bottom + 18}
                                textAnchor="middle"
                                fontSize="9"
                                fill="#374151">
                                {index + 1}
                            </text>
                        </g>
                    );
                })}

                {mode === 'westgard' &&
                    alertPoints.slice(0, 6).map((point, index) => {
                        const pointIndex = points.findIndex(
                            (item) => item.resultadoCalidadId === point.resultadoCalidadId,
                        );
                        const x = xForIndex(pointIndex);
                        const y = yForValue(point.resultado);
                        const rules =
                            point.reglasVioladas.length >= 2
                                ? point.reglasVioladas
                                : [getPrimaryRule(point)];
                        const isRejection = point.tieneRechazo;
                        const longestRule = rules.reduce(
                            (longest, rule) => Math.max(longest, rule.length),
                            0,
                        );
                        const boxWidth = Math.max(120, longestRule * 8);
                        const boxHeight = 18 + rules.length * 16;
                        const boxX = Math.min(width - margin.right - boxWidth, x + 12);
                        const boxY = Math.max(margin.top, y - 46 - (index % 2) * 18);
                        const color = isRejection ? '#dc2626' : '#f59e0b';
                        const background = isRejection ? '#fef2f2' : '#fffbeb';

                        return (
                            <g key={`alert-${point.resultadoCalidadId}`}>
                                <line
                                    x1={x}
                                    y1={y}
                                    x2={boxX}
                                    y2={boxY + boxHeight / 2}
                                    stroke={color}
                                />
                                <rect
                                    x={boxX}
                                    y={boxY}
                                    width={boxWidth}
                                    height={boxHeight}
                                    fill={background}
                                    stroke={color}
                                    rx="4"
                                />
                                {rules.map((rule, ruleIndex) => (
                                    <text
                                        key={`${point.resultadoCalidadId}-${rule}`}
                                        x={boxX + 8}
                                        y={boxY + 18 + ruleIndex * 16}
                                        fontSize="10"
                                        fill={color}>
                                        {rule}
                                    </text>
                                ))}
                            </g>
                        );
                    })}

                <text
                    x={width / 2}
                    y={height - 16}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#374151">
                    Corridas / Fechas (
                    {points.map((point) => formatDateTime(point.fecha)).join(' | ')})
                </text>
            </svg>
        </div>
    );
};
