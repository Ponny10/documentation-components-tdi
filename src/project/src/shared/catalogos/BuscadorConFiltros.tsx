import type { ReactNode } from 'react';

import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { MultiSelectDropdown } from 'components/MultiSelectDropdown';
import Button from 'components/Button';
import { Input } from 'components/Input';
import Checkbox, { type CheckboxProps } from 'components/CheckBox';
import type { _InputProps } from 'models/components/input';
import type { _Option, _SelectProps } from 'models/components/select';
import type { _MultiSelectDropdownProps } from 'models/components/multiSelectDropdown';
import DatePickerInput from 'components/DatePicker';

type _FiltroMultiSelect = Pick<
    _MultiSelectDropdownProps,
    'value' | 'placeholder' | 'selectedLabel' | 'showSelectAll' | 'selectAllLabel'
> & {
    type: 'multi-select';
    name: string;
    label?: string;
    options: _Option[];
    onChange: (values: string[]) => void;
    width?: number | string;
};

export type Filtro =
    | ({ type: 'select' } & _SelectProps)
    | _FiltroMultiSelect
    | ({ type: 'input' } & _InputProps)
    | ({ type: 'date' } & _DateProps)
    | ({ type: 'boolean' } & CheckboxProps);

type _DateProps = {
    type: 'date';
    name: string;
    label?: string;
    value: Date | null;
    onChange: (date: Date | null) => void; // opciones de negocio

    disabled?: boolean;
    width?: number; // opciones del datepicker

    minDate?: Date;
    maxDate?: Date;
    showTimeSelect?: boolean;
    dateFormat?: string;
};

interface BuscadorConFiltrosProps {
    filtros: Filtro[];
    extraActions?: ReactNode;
    filterToggle?: ReactNode;
    filtersVisible?: boolean;
    filtersPanelId?: string;
    onAddClick?: () => void;
    onClearClick?: () => void;
    searchOnClick?: () => void;
}

const BuscadorConFiltros: React.FC<BuscadorConFiltrosProps> = ({
    filtros,
    extraActions,
    filterToggle,
    filtersVisible = true,
    filtersPanelId,
    onAddClick,
    onClearClick,
    searchOnClick,
}) => {
    const renderedFilters = filtros.map((filtro) =>
        filtro.type === 'multi-select' ? (
            <div
                key={filtro.name}
                className="flex flex-col gap-2"
                style={{ width: filtro.width ?? 260 }}>
                <MultiSelectDropdown
                    ariaLabel={`Seleccionar ${filtro.label ?? filtro.name}`}
                    options={filtro.options.map((option) => ({
                        label: option.label,
                        value: String(option.value),
                    }))}
                    onSelect={filtro.onChange}
                    value={filtro.value}
                    placeholder={filtro.placeholder ?? 'Seleccionar...'}
                    selectedLabel={filtro.selectedLabel}
                    showSelectAll={filtro.showSelectAll}
                    selectAllLabel={filtro.selectAllLabel}
                    className="w-full"
                    label={filtro.label}
                />
            </div>
        ) : filtro.type === 'select' ? (
            <SelectConBusqueda
                key={filtro.name}
                options={filtro.options}
                name={filtro.name}
                onChange={filtro.onChange}
                onClear={filtro.onClear}
                allowClear={filtro.allowClear}
                placeholder={filtro.placeholder}
                loading={filtro.loading}
                remoteSearch={filtro.remoteSearch}
                onSearch={filtro.onSearch}
                onOpen={filtro.onOpen}
                value={filtro.value}
                width={filtro.width ?? 360}
                label={filtro.label}
                disabled={filtro.disabled}
            />
        ) : filtro.type === 'date' ? (
            <DatePickerInput
                key={filtro.name}
                name={filtro.name}
                label={filtro.label}
                selected={filtro.value}
                onChange={filtro.onChange}
                disabled={filtro.disabled}
                minDate={filtro.minDate}
                maxDate={filtro.maxDate}
                //showTimeSelect={filtro.showTimeSelect}
                //dateFormat={filtro.dateFormat}
            />
        ) : filtro.type === 'boolean' ? (
            <Checkbox
                key={filtro.name}
                label={filtro.label}
                name={filtro.name}
                onChange={filtro.onChange}
                checked={filtro.checked}
            />
        ) : (
            <Input
                key={filtro.name}
                type="text"
                label={filtro.label}
                name={filtro.name}
                onChange={filtro.onChange}
                value={filtro.value}
                width={filtro.width ?? 360}
                disabled={filtro.disabled}
            />
        ),
    );

    const actions = (
        <div className="flex flex-wrap gap-2 items-center">
            {onClearClick && (
                <Button
                    onClick={onClearClick}
                    svgName="x"
                    text="Limpiar filtros"
                    className="hover:cursor-pointer"
                    typeButton="tertiary"
                />
            )}
            {onAddClick && (
                <Button
                    onClick={onAddClick}
                    text="Agregar"
                    className="hover:cursor-pointer"
                    svgName="add"
                />
            )}
            {searchOnClick && (
                <Button
                    onClick={searchOnClick}
                    svgName="search"
                    text="Buscar"
                    className="hover:cursor-pointer"
                    typeButton="secondary"
                />
            )}
            {extraActions}
        </div>
    );

    if (filterToggle) {
        return (
            <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    {filterToggle}
                    {actions}
                </div>
                <div
                    id={filtersPanelId}
                    className={
                        filtersVisible
                            ? 'flex flex-wrap gap-3 rounded-md border border-base-200 bg-base-50/50 p-3'
                            : 'hidden'
                    }>
                    {renderedFilters}
                </div>
            </div>
        );
    }

    return (
        <div className="flex gap-3 flex-wrap items-center mb-2 justify-between">
            <div className="flex flex-wrap gap-3">{renderedFilters}</div>
            {actions}
        </div>
    );
};

export default BuscadorConFiltros;
