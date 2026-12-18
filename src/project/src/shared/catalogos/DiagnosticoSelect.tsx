import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { useDebounce } from 'utils/hooks/useDebounce';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import type { _Option, _SelectProps } from 'models/components/select';
import type { _DiagnosticoComboSearch } from 'models/administracion/catalogos/diagnostico';

type _DiagnosticoSelectProps = Omit<
    _SelectProps,
    'options' | 'loading' | 'onSearch' | 'onScrollEnd'
>;

const PAGE_SIZE = 1000;

export const DiagnosticoSelect = (props: _DiagnosticoSelectProps) => {
    const dispatch = useDispatch();
    const diagnosticoCombo = useSelector(
        (state: RootState) => state.administracion.catalogos.diagnosticoReducer.diagnosticoCombo,
    );
    const search = useSelector(
        (state: RootState) =>
            state.administracion.catalogos.diagnosticoReducer.diagnosticoComboSearch,
    );
    const [loading, setLoading] = useState(false);
    const [selectedDiagnostico, setSelectedDiagnostico] = useState<_Option | null>(null);

    const cargar = useCallback(
        (params: _DiagnosticoComboSearch) => {
            setLoading(true);
            dispatch(
                actions.administracion.catalogos.diagnosticoActions.getSearchDiagnosticoCombo(
                    params,
                ),
            );
        },
        [dispatch],
    );

    useEffect(() => {
        cargar({ page: 1, pageSize: PAGE_SIZE, busqueda: '' });
    }, [cargar]);

    useEffect(() => {
        if (!diagnosticoCombo) return;
        setLoading(false);
    }, [diagnosticoCombo]);

    const { debounced: buscar } = useDebounce((texto: string) => {
        cargar({ page: 1, pageSize: PAGE_SIZE, busqueda: texto });
    }, 300);

    const cargarSiguiente = () => {
        if (loading || !diagnosticoCombo) return;
        if (search.page >= diagnosticoCombo.info.pages) return;

        cargar({
            ...search,
            page: search.page + 1,
        });
    };

    const options = useMemo(() => {
        const diagnosticoOptions = (diagnosticoCombo?.results ?? []).map(
            ({ diagnosticoId, descripcion }) => ({
                value: diagnosticoId,
                label: descripcion,
            }),
        );

        return selectedDiagnostico &&
            !diagnosticoOptions.some((option) => option.value === selectedDiagnostico.value)
            ? [selectedDiagnostico, ...diagnosticoOptions]
            : diagnosticoOptions;
    }, [diagnosticoCombo, selectedDiagnostico]);

    useEffect(() => {
        if (props.value === undefined || props.value === '') {
            setSelectedDiagnostico(null);
            return;
        }

        const selected = options.find((option) => option.value == props.value);
        if (selected && selected.value !== selectedDiagnostico?.value) {
            setSelectedDiagnostico(selected);
        }
    }, [options, props.value, selectedDiagnostico?.value]);

    const handleChange = (value: string | number | boolean) => {
        const selected = options.find((option) => option.value == value) ?? null;
        setSelectedDiagnostico(value === '' ? null : selected);
        props.onChange?.(value);
    };

    return (
        <SelectConBusqueda
            {...props}
            remoteSearch
            loading={loading}
            options={options}
            value={props.value ?? ''}
            onChange={handleChange}
            onSearch={buscar}
            onScrollEnd={cargarSiguiente}
        />
    );
};
