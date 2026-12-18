import { useSelector } from 'react-redux';

import DatePickerInput from 'components/DatePicker';
import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import type { _IngresoFilters } from 'models/dashboard/ingreso';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import type { RootState } from 'store/index';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';

interface IngresoFiltersProps {
    filters: _IngresoFilters;
    onChange: (key: keyof _IngresoFilters, value: any) => void;
    onNuevoIngreso: () => void;
}

export const IngresoFilters = ({ filters, onChange, onNuevoIngreso }: IngresoFiltersProps) => {
    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );
    const hasTipoSangre = Boolean(filters.abo && filters.rh);

    return (
        <div className="flex gap-2 flex-wrap items-center mb-2">
            <Input
                name="clave"
                label="Búsqueda"
                placeholder="Ingrese una clave"
                value={filters.search}
                onChange={(e) => onChange('search', e.target.value)}
            />
            <DatePickerInput
                label="Fecha inicio"
                selected={filters.fechaInicio}
                onChange={(date) => onChange('fechaInicio', date)}
                name="fechaInicio"
                placeholder="Seleccione fecha inicio"
                minDate={new Date(2023, 0, 1)}
                maxDate={new Date()}
                required
                dateFormat="dd/MM/yyyy"
                isClearable
                showYearDropdown
                showMonthDropdown
                dropdownMode="select"
                scrollableYearDropdown
                yearDropdownItemNumber={50}
            />
            <DatePickerInput
                label="Fecha final"
                selected={filters.fechaFin}
                onChange={(date) => onChange('fechaFin', date)}
                name="fechaFin"
                placeholder="Seleccione fecha final"
                minDate={new Date(2023, 0, 1)}
                maxDate={new Date()}
                required
                dateFormat="dd/MM/yyyy"
                isClearable
                showYearDropdown
                showMonthDropdown
                dropdownMode="select"
                scrollableYearDropdown
                yearDropdownItemNumber={50}
            />
            <SelectConBusqueda
                name="abo"
                label="Grupo sanguíneo"
                placeholder="Ingrese un ID"
                value={filters.abo}
                onChange={(value) => onChange('abo', value)}
                options={
                    grupoSanguineoCombo
                        ? grupoSanguineoCombo.data.map(({ descripcion, id }) => ({
                              label: descripcion,
                              value: id,
                          }))
                        : []
                }
            />
            <SelectConBusqueda
                name="rh"
                label="Rh"
                placeholder="Ingrese un ID"
                value={filters.rh}
                onChange={(value) => onChange('rh', value)}
                options={
                    grupoRhCombo
                        ? grupoRhCombo.data.map(({ descripcion, id }) => ({
                              label: descripcion,
                              value: id,
                          }))
                        : []
                }
            />
            {filters.rh && filters.abo && (
                <TipoSangre
                    grupoSanguineoFk={
                        hasTipoSangre ? (Number(filters.abo) as GrupoSanguineo) : undefined
                    }
                    grupoRHFk={hasTipoSangre ? (Number(filters.rh) as GrupoRH) : undefined}
                    borderRadius={6}
                    size={44}
                    fontSize={20}
                />
            )}
            <Svg
                className="text-base-700 bg-base-200 rounded-md p-1 hover:cursor-pointer"
                fill="currentColor"
                name="add"
                onClick={onNuevoIngreso}
                size={44}
            />
        </div>
    );
};
