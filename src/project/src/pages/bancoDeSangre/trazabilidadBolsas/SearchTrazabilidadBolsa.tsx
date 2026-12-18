import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'src/store/slices';
import { Input } from 'components/Input';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import Button from 'components/Button';
import type { RootState } from 'src/store';
import type { _TrazabilidadRequest } from 'models/bancoDeSangre/trazabilidadBolsas';
import { useDebounce } from 'utils/hooks/useDebounce';

export const SearchTrazabilidadBolsa = () => {
    const dispatch = useDispatch();
    const { searchBolsaProps, predonador, loading } = useSelector(
        (state: RootState) => state.bancoDeSangre.trazabilidadBolsas,
    );

    const pageSize = 100;

    const searchTab = useCallback(
        (filters: _TrazabilidadRequest) => {
            dispatch(actions.bancoDeSangre.trazabilidadBolsas.buscarTab(filters));
        },
        [dispatch],
    );
    const { debounced } = useDebounce(searchTab, 300);
    const hasFilters = (filters: _TrazabilidadRequest) =>
        [filters.nombreDonador, filters.apPaterno, filters.apMaterno].some((value) =>
            Boolean(value?.trim()),
        );
    const onChangeDonador = (field: 'nombreDonador' | 'apPaterno' | 'apMaterno', value: string) => {
        const filters = { ...searchBolsaProps, [field]: value };
        dispatch(actions.bancoDeSangre.trazabilidadBolsas.searchBolsaProps(filters));
        if (!hasFilters(filters)) {
            dispatch(actions.bancoDeSangre.trazabilidadBolsas.resetState());
            return;
        }
        debounced({
            ...filters,
            page: 1,
            pageSize,
        });
    };
    const handleSearch = () => {
        if (searchBolsaProps?.bolsaClave) {
            dispatch(actions.bancoDeSangre.trazabilidadBolsas.buscarBolsa(searchBolsaProps));
            return;
        }
        searchTab({ ...searchBolsaProps, page: 1, pageSize });
    };

    return (
        <div className="flex flex-wrap gap-2">
            <div className="flex flex-1 flex-col gap-2">
                <div className="grid grid-cols-5 auto-rows-auto items-end gap-2">
                    <Input
                        label="Número de bolsa"
                        name="bolsaClave"
                        onChange={({ target }) => {
                            dispatch(
                                actions.bancoDeSangre.trazabilidadBolsas.searchBolsaProps({
                                    ...searchBolsaProps,
                                    bolsaClave: target.value === '' ? null : Number(target.value),
                                }),
                            );
                        }}
                        type="number"
                        min={1}
                        step={1}
                        onEnterNext={handleSearch}
                        value={searchBolsaProps?.bolsaClave ?? ''}
                    />
                    <Input
                        label="Nombre"
                        name="nombreDonador"
                        maskType="nombrePersona"
                        onChange={({ target }) => onChangeDonador('nombreDonador', target.value)}
                        onEnterNext={handleSearch}
                        value={searchBolsaProps?.nombreDonador ?? ''}
                    />
                    <Input
                        label="Primer apellido"
                        name="apPaterno"
                        maskType="nombrePersona"
                        onChange={({ target }) => onChangeDonador('apPaterno', target.value)}
                        onEnterNext={handleSearch}
                        value={searchBolsaProps?.apPaterno ?? ''}
                    />
                    <Input
                        label="Segundo apellido"
                        name="apMaterno"
                        maskType="nombrePersona"
                        onChange={({ target }) => onChangeDonador('apMaterno', target.value)}
                        onEnterNext={handleSearch}
                        value={searchBolsaProps?.apMaterno ?? ''}
                    />
                    <Button
                        svgName="search"
                        text="Buscar bolsa"
                        onClick={handleSearch}
                        disabled={loading}
                        loading={loading}
                    />
                </div>
                {predonador && (
                    <div className="grid grid-cols-5 auto-rows-auto items-center gap-2">
                        <div className="col-span-2">
                            <Input
                                disabled
                                name="nombrePredonador"
                                label="Predonador"
                                value={predonador?.nombreDonador}
                            />
                        </div>
                        <Input
                            disabled
                            name="ingreso"
                            label="Ingreso"
                            value={predonador?.ingreso}
                        />
                        <Input
                            disabled
                            name="transfusion"
                            label="Tipo transfusión"
                            value={predonador?.tipoTransfusion}
                        />
                        <Input
                            disabled
                            name="registro"
                            label="Registro"
                            value={predonador?.fechaCreoBolsa}
                        />
                    </div>
                )}
            </div>
            <TipoSangre
                borderRadius={6}
                size={110}
                fontSize={18}
                grupoRHFk={predonador?.grupoRH}
                grupoSanguineoFk={predonador?.grupoSanguineoFk}
            />
        </div>
    );
};
