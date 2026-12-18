import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { ordenesMultiplesActions } from 'store/slices/laboratorio/ordenesMultiples';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Simbologia } from './Simbologia';
import Checkbox from 'components/CheckBox';
import DatePickerInput from 'components/DatePicker';
import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import type { _RequestOrdenesMultiples } from 'models/laboratorio/ordenesMultiples';
import type { _RequestOrdenesMultiplesEnvios } from 'models/administracion/catalogos/envioOrdenes';
import type { _RequestOrdenesMultiplesResultadosEnvios } from 'models/administracion/catalogos/envioResultados';
import type { RootState } from 'store/index';

type FiltroOrdenMultiplesProps = {
    showOnlyFilters?: boolean;
    filters?:
        | _RequestOrdenesMultiples
        | _RequestOrdenesMultiplesEnvios
        | _RequestOrdenesMultiplesResultadosEnvios;
    onFilterChange?: (filters: Partial<_RequestOrdenesMultiples>) => void;
    isEnvio?: boolean;
};

export const FiltroOrdenMultiples = ({
    showOnlyFilters,
    filters: externalFilters,
    onFilterChange,
    isEnvio = false,
}: FiltroOrdenMultiplesProps) => {
    const dispatch = useDispatch();
    const globalFilters = useSelector(
        (state: RootState) => state.laboratorio.ordenesMultiples.filters,
    );

    const filters = externalFilters ?? globalFilters;

    const updateFilters = (newFilters: Partial<_RequestOrdenesMultiples>) => {
        if (onFilterChange) {
            onFilterChange(newFilters);
        } else {
            dispatch(ordenesMultiplesActions.setFilters(newFilters));
            dispatch(ordenesMultiplesActions.setCurrentPage(1));
        }
    };
    const { estudiosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );
    const { tipoOrdenCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoOrdenReducer,
    );

    return (
        <div className="flex flex-col gap-2 m-2">
            <div className="flex flex-row flex-wrap">
                <div className="grid grid-cols-5 auto-rows-auto gap-2 w-full">
                    <Input
                        label="Folio"
                        name="folio"
                        placeholder="Folio"
                        value={filters.folio}
                        onChange={(e) => updateFilters({ folio: e.target.value })}
                    />
                    {!isEnvio && (
                        <>
                            <Input
                                label="Ingreso"
                                name="ingreso"
                                placeholder="Ingreso"
                                value={'ingreso' in filters && typeof filters.ingreso === 'string' ? filters.ingreso : ''}
                                onChange={(e) => updateFilters({ ingreso: e.target.value })}
                            />
                            <Input
                                label="Bolsa clave"
                                name="bolsaClave"
                                placeholder="Bolsa clave"
                                value={'bolsaClave' in filters && typeof filters.bolsaClave === 'string' ? filters.bolsaClave : ''}
                                onChange={(e) => updateFilters({ bolsaClave: e.target.value })}
                            />
                            <Input
                                label="Desde bolsa clave"
                                name="bolsaClaveDesde"
                                placeholder="Desde bolsa clave"
                                value={'bolsaClaveDesde' in filters && typeof filters.bolsaClaveDesde === 'string' ? filters.bolsaClaveDesde : ''}
                                onChange={(e) => updateFilters({ bolsaClaveDesde: e.target.value })}
                            />
                            <Input
                                label="Hasta bolsa clave"
                                name="bolsaClaveHasta"
                                placeholder="Hasta bolsa clave"
                                value={'bolsaClaveHasta' in filters && typeof filters.bolsaClaveHasta === 'string' ? filters.bolsaClaveHasta : ''}
                                onChange={(e) => updateFilters({ bolsaClaveHasta: e.target.value })}
                            />
                        </>
                    )}
                    <SelectConBusqueda
                        label="Estudio"
                        name="estudioId"
                        options={
                            estudiosCombo
                                ? estudiosCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                        value={filters.estudioId}
                        placeholder="Seleccionar estudio"
                        onChange={(value) =>
                            updateFilters({
                                estudioId: value ? Number(value) : 0,
                            })
                        }
                    />
                    <DatePickerInput
                        disabled={false}
                        label="Fecha inicio"
                        name="fechaInicio"
                        onChange={(date) =>
                            updateFilters({
                                fechaCreoInicio: date?.toISOString() ?? null,
                            })
                        }
                        selected={
                            filters.fechaCreoInicio ? new Date(filters.fechaCreoInicio) : null
                        }
                    />
                    <DatePickerInput
                        disabled={false}
                        label="Fecha final"
                        name="fechaFinal"
                        onChange={(date) =>
                            updateFilters({
                                fechaCreoFin: date?.toISOString() ?? null,
                            })
                        }
                        selected={filters.fechaCreoFin ? new Date(filters.fechaCreoFin) : null}
                    />
                    <SelectConBusqueda
                        label="Unidad médica"
                        name="unidadMedicaId"
                        options={
                            unidadMedicaCombo
                                ? unidadMedicaCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                        value={filters.unidadMedicaId}
                        placeholder="Seleccionar unidad médica"
                        onChange={(value) =>
                            updateFilters({
                                unidadMedicaId: value ? Number(value) : 0,
                            })
                        }
                    />
                    {showOnlyFilters && (
                        <SelectConBusqueda
                            label="Tipo orden"
                            name="tipoOrdenId"
                            options={
                                tipoOrdenCombo?.data.map(({ descripcion, id }) => ({
                                    label: descripcion,
                                    value: id,
                                })) ?? []
                            }
                            value={filters.tipoOrdenId}
                            placeholder="Seleccionar tipo orden"
                            onChange={(value) =>
                                updateFilters({ tipoOrdenId: value ? Number(value) : 0 })
                            }
                        />
                    )}
                    <Input
                        label="Paciente"
                        name="paciente"
                        placeholder="Paciente"
                        value={filters.paciente}
                        onChange={(e) => updateFilters({ paciente: e.target.value })}
                    />
                    {!isEnvio && (
                        <div className="flex gap-8">
                            <Checkbox
                                label="Externa"
                                name="esExterna"
                                onChange={() =>
                                    updateFilters({
                                        esExterno: !(filters as _RequestOrdenesMultiples).esExterno,
                                    })
                                }
                                checked={(filters as _RequestOrdenesMultiples).esExterno}
                            />
                            <Checkbox
                                label="Enviada"
                                name="enviada"
                                onChange={() =>
                                    updateFilters({
                                        enviada: !(filters as _RequestOrdenesMultiples).enviada,
                                    })
                                }
                                checked={(filters as _RequestOrdenesMultiples).enviada}
                            />
                        </div>
                    )}
                    {!showOnlyFilters && (
                        <div className="flex items-center">
                            <Svg
                                className="text-base-700 bg-base-200 rounded-md hover:cursor-pointer"
                                name="add"
                                onClick={() =>
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            path: `bancodesangre/orden`,
                                            label: 'Ordenes',
                                        }),
                                    )
                                }
                                size={44}
                            />
                        </div>
                    )}
                </div>
            </div>
            {!showOnlyFilters && (
                <Simbologia
                    tipoOrdenId={filters.tipoOrdenId}
                    onTipoOrdenSelect={(id) =>
                        updateFilters({ tipoOrdenId: filters.tipoOrdenId === id ? 0 : id })
                    }
                />
            )}
        </div>
    );
};
