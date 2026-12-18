import { useCallback, useEffect, useMemo, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FiltroOrdenMultiples } from './FiltroOrdenMultiples';
import { ordenesMultiplesActions } from 'store/slices/laboratorio/ordenesMultiples';
import { OrdenesMultiplesColumns } from './OrdenesMultiplesColumns';
import { TablaOrdenesMultiples } from './TablaOrdenesMultiples';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import { useFocusNavigation } from 'src/utils/hooks/useFocusNavigation';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import type { _Analito } from 'models/laboratorio/ordenesMultiples';
import type { _Column } from 'models/components/table';
import type { RootState } from 'store/index';

export const Laboratorio = () => {
    const dispatch = useDispatch();
    const selector = useSelector((state: RootState) => state.laboratorio.ordenesMultiples);
    const sliceSelector = (state: RootState) => state.laboratorio.ordenesMultiples;

    const { response, orderColumns, filters } = selector;

    const {
        data: { info },
    } = response;

    const [showCommentModal, setShowCommentModal] = useState(false);

    const { register, handleKeyDown } = useFocusNavigation();

    const registerFocusable = useCallback(
        (key: string, el: HTMLElement | null, group?: string) => register(key, el, group),
        [register],
    );

    const handleTabNavigation = useCallback(
        (e: React.KeyboardEvent, key: string) => handleKeyDown(e, key),
        [handleKeyDown],
    );

    const { estudiosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
    );

    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    const { tipoOrdenCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoOrdenReducer,
    );

    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );

    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );

    useGetCatalogosDependiente({
        context: 'OrdenesMultiples',
        selector: (state) => state.laboratorio.ordenesMultiples,
        catalogosDependientes: {
            Estudio: estudiosCombo,
            UnidadMedica: unidadMedicaCombo,
            TipoOrden: tipoOrdenCombo,
            GrupoSanguineo: grupoSanguineoCombo,
            GrupoRh: grupoRhCombo,
        },
        actions: {
            getCatalogDependencies: actions.laboratorio.ordenesMultiples.getDependencies,
            getCatalogDependenciesValidation:
                actions.laboratorio.ordenesMultiples.getDependenciesValidation,
            getCatalogs: actions.laboratorio.ordenesMultiples.getCatalogs,
        },
    });

    const _search = useCallback(() => {
        dispatch(actions.laboratorio.ordenesMultiples.getSearchOrdenesMultiples(filters));
    }, [dispatch, filters]);

    const { debounced } = useDebounce(_search, 300);

    useEffect(() => {
        debounced();
    }, [
        filters.folio,
        filters.ingreso,
        filters.fechaCreoInicio,
        filters.fechaCreoFin,
        filters.paciente,
        filters.bolsaClave,
        filters.bolsaClaveDesde,
        filters.bolsaClaveHasta,
        filters.unidadMedicaId,
        filters.tipoOrdenId,
        filters.estudioId,
        filters.esExterno,
        filters.enviada,
        info.currentPage,
        info.pageSize,
        debounced,
    ]);

    const handlePageChange = (newPage: number) =>
        dispatch(actions.laboratorio.ordenesMultiples.setCurrentPage(newPage));

    const handleItemsPerPageChange = (newSize: number) => {
        dispatch(actions.laboratorio.ordenesMultiples.setPageSize(newSize));
        dispatch(actions.laboratorio.ordenesMultiples.setCurrentPage(1));
    };

    const onRefresh = () => {
        dispatch(actions.laboratorio.ordenesMultiples.getSearchOrdenesMultiples(filters));
        dispatch(actions.laboratorio.ordenesMultiples.setCurrentPage(1));
    };

    const columns: _Column<
        _Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean }
    >[] = useMemo(
        () =>
            OrdenesMultiplesColumns({
                orderColumns,
                dispatch,
                showModal: () => setShowCommentModal(true),
                registerFocusable,
                handleTabNavigation,
                actions: actions.laboratorio.ordenesMultiples,
            }),
        [orderColumns, dispatch, registerFocusable, handleTabNavigation],
    );

    return (
        <div className="flex flex-col h-full relative bg-white">
            <FiltroOrdenMultiples />
            <TablaOrdenesMultiples
                columns={columns}
                orderColumns={orderColumns}
                onRefresh={() => onRefresh()}
                info={info}
                onItemsPerPageChange={handleItemsPerPageChange}
                onPageChange={handlePageChange}
                showCommentModal={showCommentModal}
                onCloseCommentModal={() => setShowCommentModal(false)}
                externalFocusNav={{ register, handleKeyDown }}
                showFooterControls
                readOnly={false}
                sliceSelector={sliceSelector}
                sliceActions={ordenesMultiplesActions}
            />
        </div>
    );
};
