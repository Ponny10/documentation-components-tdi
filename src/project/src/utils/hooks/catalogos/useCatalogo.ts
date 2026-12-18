import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useDebounce } from 'src/utils/hooks/useDebounce';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { RootState } from 'store/index';

interface UseCatalogOptions<T> {
    actions: {
        getSearch: (params: any) => any;
        setCurrentPage: (page: number) => any;
        setPageSize: (size: number) => any;
    };
    autoSearch?: boolean;
    extraParams?: Record<string, any>;
    getColumns?: (params: {
        dispatch: ReturnType<typeof useDispatch>;
        onDelete: () => void;
        orderColumns: _OrderColumns[];
        setCatalogSelect: (value: T) => void;
        showModal: () => void;
        onView: (row: T) => void;
    }) => any[];
    selector: (state: RootState) => {
        response: {
            data: { info: _PaginationInfo; results: T[] | null };
            metadata: _Metadata | null;
        };
        orderColumns: _OrderColumns[];
    };
}

export const useCatalog = <T extends Record<string, any>>({
    actions,
    autoSearch = true,
    extraParams = {},
    getColumns,
    selector,
}: UseCatalogOptions<T>) => {
    const dispatch = useDispatch();
    const { response, orderColumns } = useSelector(selector);
    const {
        data: { info, results },
    } = response;

    const [catalogSelect, setCatalogSelect] = useState<T>();
    const [deleteFlag, setDeleteFlag] = useState(false);
    const [viewFlag, setViewFlag] = useState(false);
    const [search, _setSearch] = useState('');
    const [sendModalFlag, setSendModalFlag] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const extraParamsKey = JSON.stringify(extraParams);

    const _search = useCallback(
        (value: string) => {
            dispatch(
                actions.getSearch({
                    ...extraParams,
                    busqueda: value,
                    page: info.currentPage || 1,
                    pageSize: info.pageSize || 10,
                }),
            );
        },
        [dispatch, info.currentPage, info.pageSize, extraParamsKey],
    );

    const { debounced } = useDebounce(_search, 300);

    const hasUserInteracted = useRef(autoSearch);
    const skipNextSearch = useRef(false);

    const setSearch = useCallback((value: string) => {
        hasUserInteracted.current = true;
        _setSearch(value);
    }, []);

    // Cualquier filtro puede llamar esto justo antes de limpiar su valor
    // para que ese cambio en extraParams no dispare una búsqueda.
    const suppressNextSearch = useCallback(() => {
        skipNextSearch.current = true;
    }, []);

    // Marca interacción ante cualquier cambio real en extraParams (para desbloquear
    // futuras búsquedas si autoSearch=false), independientemente de si se suprime o no.
    const prevExtraParamsKey = useRef(extraParamsKey);
    useEffect(() => {
        if (extraParamsKey !== prevExtraParamsKey.current) {
            prevExtraParamsKey.current = extraParamsKey;
            hasUserInteracted.current = true;
        }
    }, [extraParamsKey]);

    useEffect(() => {
        if (skipNextSearch.current) {
            skipNextSearch.current = false;
            return;
        }
        if (!hasUserInteracted.current) return;
        debounced(search);
    }, [debounced, search, info.currentPage, info.pageSize, extraParamsKey]);

    const handlePageChange = (newPage: number) => dispatch(actions.setCurrentPage(newPage));

    const handleRefresh = () => {
        hasUserInteracted.current = true;
        skipNextSearch.current = false;
        if (info.currentPage === 1) {
            debounced(search);
        } else {
            handlePageChange(1);
        }
    };

    const handleItemsPerPageChange = (newSize: number) => {
        dispatch(actions.setPageSize(newSize));
        dispatch(actions.setCurrentPage(1));
    };

    const columns = useMemo(
        () =>
            getColumns?.({
                dispatch,
                onDelete: () => setDeleteFlag(true),
                onView: (row: T) => {
                    setCatalogSelect(row);
                    setViewFlag(true);
                },
                orderColumns,
                setCatalogSelect,
                showModal: () => setShowModal(true),
            }) ?? [],
        [orderColumns],
    );

    return {
        catalogSelect,
        columns,
        deleteFlag,
        viewFlag,
        sendModalFlag,
        handleItemsPerPageChange,
        handlePageChange,
        handleRefresh,
        info,
        orderColumns,
        results,
        search,
        setCatalogSelect,
        setDeleteFlag,
        setViewFlag,
        setSearch,
        setSendModalFlag,
        setShowModal,
        showModal,
        suppressNextSearch,
    };
};
