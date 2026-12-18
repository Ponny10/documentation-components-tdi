import type { Dispatch } from '@reduxjs/toolkit';
import Checkbox from 'components/CheckBox';
import { Input } from 'components/Input';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Analito, _OrdenesMultiplesSliceActions } from 'models/laboratorio/ordenesMultiples';
import lowerFirst from 'src/utils/lowerFirst';
import CheckboxCell from './CheckboxCell';
import { Svg } from 'components/Svg';
import { useDispatch, useSelector } from 'react-redux';
import { TipoDato } from 'src/utils/constants';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import { Select } from 'components/Select';
import type { RootState } from 'store/index';
import { useMemo } from 'react';
import type { _Option } from 'models/components/select';
import roundToDecimals from 'src/utils/roundToDecimals';
import formatFixedPoint from 'src/utils/formatFixedPoint';
import { esAnalitoConSelect } from 'utils/stateless/laboratorio/ordenesMultiplesHelpers';

export type _OrdenesMultiplesColumns = {
    orderColumns: _OrderColumns[] | undefined;
    dispatch: Dispatch;
    showModal: () => void;
    registerFocusable?: (key: string, el: HTMLElement | null, group?: string) => void;
    handleTabNavigation?: (e: React.KeyboardEvent, key: string) => void;
    valueEditable?: boolean;
    actions: _OrdenesMultiplesSliceActions;
};

export const OrdenesMultiplesColumns = ({
    orderColumns,
    dispatch,
    showModal,
    registerFocusable,
    handleTabNavigation,
    valueEditable = true,
    actions,
}: _OrdenesMultiplesColumns) => {
    if (orderColumns === undefined) {
        return [];
    }

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    const mapperColumns = visibleColumnsOrder.map((col) => {
        if (col.nombre.toLowerCase() === 'acciones') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (
                    row: _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean },
                ) => (
                    <div className="flex space-x-2 px-1">
                        <Svg
                            className="fill-base-700 hover:fill-base-400 hover:cursor-pointer"
                            name={`${row.comentario ? 'chat_dots' : 'chat'}`}
                            onClick={() => {
                                if (!actions.setSelectedAnalito) return;

                                dispatch(
                                    actions.setSelectedAnalito({
                                        ordenId: row.ordenId,
                                        estudioId: row.estudioId,
                                        analitoId: row.analitoId,
                                        comentario: row.comentario || '',
                                    }),
                                );
                                showModal();
                            }}
                            size={20}
                        />
                    </div>
                ),
                width: '80px',
            };
        }

        if (col.nombre === 'isValid') {
            return {
                ...col,
                header: col.field,
                render: (
                    row: _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean },
                ) => <ValidateCheckboxCell row={row} dispatch={dispatch} actions={actions} />,
            };
        }

        if (col.nombre === 'Checkbox') {
            return {
                ...col,
                header: '',
                render: (row: _Analito & { ordenId: number; estudioId: number }) => (
                    <CheckboxCell row={row} dispatch={dispatch} actions={actions} />
                ),
            };
        }

        if (col.nombre === 'Value') {
            return {
                ...col,
                header: col.field,
                render: (
                    row: _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean },
                ) => {
                    if (!valueEditable) {
                        return (
                            <span className="block w-[90px] px-2 py-1 text-sm">{row.value}</span>
                        );
                    }

                    if (esAnalitoConSelect(row.analitoClave)) {
                        return (
                            <ValueSelect
                                row={row}
                                registerFocusable={registerFocusable}
                                handleTabNavigation={handleTabNavigation}
                                actions={actions}
                            />
                        );
                    }

                    if (row.tipoDatoFk === TipoDato.BOOLEANO) {
                        return (
                            <ValueCheckbox
                                row={row}
                                dispatch={dispatch}
                                actions={actions}
                                registerFocusable={registerFocusable}
                                handleTabNavigation={handleTabNavigation}
                            />
                        );
                    }

                    return (
                        <ValueInput
                            row={row}
                            registerFocusable={registerFocusable}
                            handleTabNavigation={handleTabNavigation}
                            actions={actions}
                        />
                    );
                },
            };
        }

        if (col.nombre === 'ColorHex') {
            return {
                ...col,
                header: col.field,
                render: (row: _Analito) =>
                    row.tipoDatoFk === TipoDato.NUMERICO &&
                    row.colorHex !== '' && (
                        <div
                            className="w-10 h-8 rounded-sm"
                            style={{ backgroundColor: row.colorHex }}
                        />
                    ),
            };
        }

        return {
            ...col,
            accessor: lowerFirst(col.nombre),
            header: col.field,
            width:
                col.nombre === 'Descripcion'
                    ? '240px'
                    : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                      ? '180px'
                      : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                        ? '120px'
                        : '',
        };
    });

    return mapperColumns;
};

const ValueInput = ({
    row,
    registerFocusable,
    handleTabNavigation,
    actions,
}: {
    row: _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean };
    registerFocusable?: (key: string, el: HTMLElement | null, group?: string) => void;
    handleTabNavigation?: (e: React.KeyboardEvent, key: string) => void;
    actions: _OrdenesMultiplesSliceActions;
}) => {
    const dispatch = useDispatch();
    const key = `value-${row.ordenId}-${row.estudioId}-${row.analitoId}`;
    const isNumeric = row.tipoMetodoInterpretaciones === 'RANGO';
    const isNumericDato = row.tipoDatoFk === TipoDato.NUMERICO;
    const decimals = row.cantidadDecimal;

    const verifyResult = (value: string) => {
        // El color solo aplica a los analitos numéricos
        if (row.tipoDatoFk !== TipoDato.NUMERICO) return;
        if (!actions.getVerifiedResult) return;
        // Evita llamar al endpoint con valores incompletos como '', '-' o '.'
        if (value.trim() === '' || Number.isNaN(Number(value))) return;

        dispatch(
            actions.getVerifiedResult({
                resultado: value,
                interpretacionesRangoId: row.reglaInterpretacionRangoId.toString(),
                analitoId: row.analitoId,
                ordenId: row.ordenId,
                estudioId: row.estudioId,
            }),
        );
    };

    const { debounced: debouncedVerify } = useDebounce(verifyResult, 600);

    const updateValue = (value: string) => {
        if (!actions.updateAnalitoValue) return;

        dispatch(
            actions.updateAnalitoValue({
                ordenId: row.ordenId,
                analitoId: row.analitoId,
                estudioId: row.estudioId,
                value,
            }),
        );
    };

    const handleBlur = () => {
        if (!isNumericDato || decimals == null || row.isValid) return;

        const rounded = roundToDecimals(row.value, decimals);
        if (rounded === row.value) return;

        updateValue(rounded);
        verifyResult(rounded);
    };

    const handleChange = (value: string) => {
        if (isNumericDato && decimals != null) {
            const digits = value.replace(/\D/g, '').replace(/^0+/, '');
            if (digits.length > 12) return; // tope de dígitos

            const formatted = formatFixedPoint(value, decimals, value.length < row.value.length);
            updateValue(formatted);
            debouncedVerify(formatted);
            return;
        }

        if (isNumeric && !/^\d*\.?\d*$/.test(value) && value !== '') return;
        updateValue(value);
        debouncedVerify(value);
    };

    return (
        <Input
            name="valor"
            value={row.value}
            ref={(el: HTMLInputElement | null) => {
                registerFocusable?.(key, el, row.ordenId.toString());
            }}
            className="focus:bg-white focus:ring-2 focus:ring-base-800 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
            onChange={(e) => handleChange(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={(e) => handleTabNavigation?.(e, key)}
            width={90}
            disabled={row.isValid}
        />
    );
};

const ValueCheckbox = ({
    row,
    dispatch,
    actions,
    registerFocusable,
    handleTabNavigation,
}: {
    row: _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean };
    dispatch: Dispatch;
    actions: _OrdenesMultiplesSliceActions;
    registerFocusable?: (key: string, el: HTMLElement | null, group?: string) => void;
    handleTabNavigation?: (e: React.KeyboardEvent, key: string) => void;
}) => {
    const key = `value-${row.ordenId}-${row.estudioId}-${row.analitoId}`;
    const isChecked = row.value === '1';

    const handleToggle = () => {
        if (row.isValid) return;
        if (!actions.updateAnalitoValue) return;

        dispatch(
            actions.updateAnalitoValue({
                ordenId: row.ordenId,
                analitoId: row.analitoId,
                estudioId: row.estudioId,
                value: isChecked ? '0' : '1',
            }),
        );
    };

    return (
        <Checkbox
            name={key}
            checked={isChecked}
            ref={(el) => {
                registerFocusable?.(key, el, row.ordenId.toString());
            }}
            onKeyDown={(e) => {
                handleTabNavigation?.(e, key);
                if (e.key === 'Enter') {
                    e.preventDefault();
                    handleToggle();
                }
            }}
            onChange={handleToggle}
            disabled={row.isValid}
        />
    );
};

const ValidateCheckboxCell = ({
    row,
    dispatch,
    actions,
}: {
    row: _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean };
    dispatch: Dispatch;
    actions: _OrdenesMultiplesSliceActions;
}) => {
    const key = `isValid-${row.ordenId}-${row.estudioId}-${row.analitoId}`;

    const handleToggle = () => {
        if (row.isValid) return;
        if (!actions.toggleValidado) return;

        dispatch(
            actions.toggleValidado({
                ordenId: row.ordenId,
                analitoId: row.analitoId,
                estudioId: row.estudioId,
            }),
        );
    };

    return (
        <Checkbox
            name={key}
            tabIndex={-1}
            checked={row.isValidFromUI}
            onChange={handleToggle}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    handleToggle();
                }
            }}
            disabled={row.isValid}
        />
    );
};

const PCE_OPTIONS: _Option[] = [
    { value: '', label: 'SIN COMPATIBILIZAR' },
    { value: '0', label: 'INCOMPATIBLE' },
    { value: '1', label: 'COMPATIBLE' },
];

const mapCatalogToOptions = (data?: { descripcion: string }[]): _Option[] =>
    data?.map((option) => ({ value: option.descripcion, label: option.descripcion })) ?? [];

const useSelectOptionsByAnalito = () => {
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );
    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );

    return useMemo(
        () => ({
            ABO: mapCatalogToOptions(grupoSanguineoCombo?.data),
            RH: mapCatalogToOptions(grupoRhCombo?.data),
            PCE: PCE_OPTIONS,
        }),
        [grupoSanguineoCombo, grupoRhCombo],
    );
};

const ValueSelect = ({
    row,
    registerFocusable,
    handleTabNavigation,
    actions,
}: {
    row: _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean };
    registerFocusable?: (key: string, el: HTMLElement | null, group?: string) => void;
    handleTabNavigation?: (e: React.KeyboardEvent, key: string) => void;
    actions: _OrdenesMultiplesSliceActions;
}) => {
    const dispatch = useDispatch();
    const key = `value-${row.ordenId}-${row.estudioId}-${row.analitoId}`;
    const optionsByAnalito = useSelectOptionsByAnalito();

    const catalogOptions = esAnalitoConSelect(row.analitoClave)
        ? optionsByAnalito[row.analitoClave]
        : [];
    // Conserva el resultado cargado aunque el catálogo actual no lo incluya.
    const options =
        row.value && !catalogOptions.some((option) => option.value === row.value)
            ? [{ value: row.value, label: row.value }, ...catalogOptions]
            : catalogOptions;

    const handleChange = (value: string | number | boolean) => {
        if (!actions.updateAnalitoValue || typeof value !== 'string') return;

        dispatch(
            actions.updateAnalitoValue({
                ordenId: row.ordenId,
                analitoId: row.analitoId,
                estudioId: row.estudioId,
                value,
            }),
        );
    };

    return (
        <Select
            ref={(el: HTMLSelectElement | null) => {
                registerFocusable?.(key, el, row.ordenId.toString());
            }}
            onKeyDown={(e) => {
                if (e.key === 'ArrowUp' || e.key === 'ArrowDown') return;
                handleTabNavigation?.(e, key);
            }}
            name="valor"
            options={options}
            value={row.value}
            onChange={handleChange}
            disabled={row.isValid}
            defaultValue={row.analitoClave === 'PCE' ? undefined : 'Seleccionar'}
            classSelect="w-[140px]"
        />
    );
};
