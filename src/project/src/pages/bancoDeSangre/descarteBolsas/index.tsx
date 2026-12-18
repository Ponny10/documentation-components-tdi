import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { getDescarteBolsasColumns } from './columnsDescarteBolsas';
import { ModalDescarteBolsa } from './ModalDescarteBolsas';
import { useDebounce } from 'utils/hooks/useDebounce_';
import { Input } from 'components/Input';
import { Pagination } from 'components/Pagination';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import type { AppDispatch, RootState } from 'store/index';

const DescarteBolsasPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const state = useSelector((root: RootState) => root.bancoDeSangre.descartesBolsas);
    const info = state.response.data.info;
    const [search, setSearch] = useState('');
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const debouncedSearch = useDebounce(search, 300);

    const refresh = useCallback(() => {
        dispatch(
            actions.bancoDeSangre.descartesBolsas.getSearchDesacarteBolsas({
                busqueda: debouncedSearch,
                page: info.currentPage,
                pageSize: info.pageSize,
            }),
        );
    }, [debouncedSearch, dispatch, info.currentPage, info.pageSize]);

    useEffect(() => {
        refresh();
    }, [refresh]);

    useEffect(() => {
        if (state.saveSuccess) refresh();
    }, [refresh, state.saveSuccess]);

    const columns = useMemo(
        () =>
            getDescarteBolsasColumns({
                onDetails: (descarteId) => {
                    setIsAdding(false);
                    setDetailsOpen(true);
                    dispatch(actions.bancoDeSangre.descartesBolsas.getDesarteBolsaId(descarteId));
                },
                onPrint: (descarteId) =>
                    dispatch(actions.bancoDeSangre.descartesBolsas.printComprobante(descarteId)),
                onViewComprobante: (descarteId) =>
                    dispatch(actions.bancoDeSangre.descartesBolsas.viewComprobante(descarteId)),
            }),
        [dispatch],
    );

    return (
        <div className="flex h-full flex-col gap-2">
            <div className="flex flex-row items-center gap-2">
                <Input
                    label="Buscar"
                    name="buscar"
                    placeholder="Clave, responsable, incinera..."
                    value={search}
                    onChange={(event: ChangeEvent<HTMLInputElement>) => {
                        setSearch(event.target.value);
                        dispatch(actions.bancoDeSangre.descartesBolsas.setCurrentPage(1));
                    }}
                    width={300}
                />
                <Svg
                    className="text-base-700 bg-base-200 rounded-md p-1 hover:cursor-pointer"
                    name="add"
                    size={40}
                    onClick={() => {
                        setIsAdding(true);
                        dispatch(actions.bancoDeSangre.descartesBolsas.clearDesarteBolsaId());
                        setDetailsOpen(true);
                    }}
                />
            </div>

            <div className="min-h-0 flex-1 rounded-sm bg-white">
                <Table data={state.response.data.results} columns={columns} />
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    totalPages={Math.max(info.pages, 1)}
                    itemsPerPage={info.pageSize}
                    totalItems={info.count}
                    onPageChange={(page) =>
                        dispatch(actions.bancoDeSangre.descartesBolsas.setCurrentPage(page))
                    }
                    onItemsPerPageChange={(pageSize) =>
                        dispatch(actions.bancoDeSangre.descartesBolsas.setPageSize(pageSize))
                    }
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => refresh()}
                />
            </div>
            {detailsOpen && (
                <ModalDescarteBolsa
                    isOpen
                    isAdding={isAdding}
                    descarte={state.selected}
                    onClose={() => {
                        setDetailsOpen(false);
                        setIsAdding(false);
                        dispatch(actions.bancoDeSangre.descartesBolsas.clearDesarteBolsaId());
                    }}
                />
            )}
        </div>
    );
};

export default DescarteBolsasPage;
