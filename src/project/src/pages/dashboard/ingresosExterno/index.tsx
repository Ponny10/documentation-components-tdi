import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Input } from 'components/Input';
import { Svg } from 'components/Svg';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import type { _IngresoExterno, _IngresosExternoRequest } from 'models/dashboard/ingresosExterno';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { pageSizeOptions } from 'src/utils/constants';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import IngresoExternoDetalleModal from './IngresoExternoDetalleModal';
import { IngresosExternoColumns } from './ingresosExternoColumns';

export default function IngresosExternoDashboardPage() {
    const dispatch = useDispatch();
    const [search, setSearch] = useState('');
    const [showDetailModal, setShowDetailModal] = useState(false);

    const { results, info } = useSelector(
        (state: RootState) => state.dashboard.ingresosExterno.response.data,
    );
    const selectedIngreso = useSelector(
        (state: RootState) => state.dashboard.ingresosExterno.selectedIngreso,
    );
    const { currentPage, pageSize, pages, count } = info;

    const searchIngresosExterno = useCallback(
        (params: _IngresosExternoRequest) => {
            dispatch(actions.dashboard.ingresosExterno.getIngresosExterno(params));
        },
        [dispatch],
    );

    const { debounced } = useDebounce(searchIngresosExterno, 300);

    const handleViewIngreso = useCallback(
        (row: _IngresoExterno) => {
            setShowDetailModal(true);
            dispatch(actions.dashboard.ingresosExterno.setIngresoExternoSelected(null));
            dispatch(actions.dashboard.ingresosExterno.getIngresoExternoById(row.ingresoExternoId));
        },
        [dispatch],
    );

    const columns = useMemo(
        () => IngresosExternoColumns({ onView: handleViewIngreso }),
        [handleViewIngreso],
    );

    useEffect(() => {
        dispatch(actions.dashboard.ingresosExterno.setCurrentPage(1));
    }, [dispatch, search]);

    useEffect(() => {
        debounced({
            page: currentPage,
            pageSize,
            busqueda: search,
        });
    }, [currentPage, debounced, pageSize, search]);

    const handlePageChange = (page: number) => {
        dispatch(actions.dashboard.ingresosExterno.setCurrentPage(page));
    };

    const handleItemsPerPageChange = (items: number) => {
        dispatch(actions.dashboard.ingresosExterno.setPageSize(items));
        dispatch(actions.dashboard.ingresosExterno.setCurrentPage(1));
    };

    const handleRefresh = () => {
        dispatch(actions.dashboard.ingresosExterno.setCurrentPage(1));
        debounced({
            page: 1,
            pageSize,
            busqueda: search,
        });
    };

    const handleCloseDetailModal = () => {
        setShowDetailModal(false);
        dispatch(actions.dashboard.ingresosExterno.setIngresoExternoSelected(null));
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex gap-2 flex-wrap items-center mb-2">
                <Input
                    name="busqueda"
                    label="Busqueda"
                    placeholder="Ingreso, envia, unidad o comentarios"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
            </div>

            <div className="flex-1 overflow-auto">
                <Table columns={columns} data={results} defaultWidth="160px" />
            </div>

            {results.length > 0 && (
                <div className="flex flex-row min-h-7 gap-2">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={pages}
                        itemsPerPage={pageSize}
                        totalItems={count}
                        onPageChange={handlePageChange}
                        onItemsPerPageChange={handleItemsPerPageChange}
                        itemsPerPageOptions={pageSizeOptions}
                    />
                    <Svg
                        className="text-base-700"
                        name="refresh"
                        tooltip="Refrescar"
                        onClick={() => handleRefresh()}
                    />
                </div>
            )}

            <IngresoExternoDetalleModal
                ingreso={selectedIngreso}
                isOpen={showDetailModal}
                onClose={handleCloseDetailModal}
            />
        </div>
    );
}
