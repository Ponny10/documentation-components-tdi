import { useDispatch } from 'react-redux';

import { pageSizeOptions } from 'src/utils/constants';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { Svg } from 'components/Svg';
import ColumnManager from 'components/ColumnManager';
import type { _LayaoutCatalogoProps } from 'models/administracion/catalogos/shared/layaoutCatalogo';

export const LayaoutCatalogo = <T extends object>({
    catalogSelect,
    columns,
    deleteFlag,
    sendModalFlag = false,
    info,
    ModalComponent,
    onItemsPerPageChange,
    onPageChange,
    onRefresh,
    results = [],
    getRowKey,
    setCatalogSelect,
    setDeleteFlag,
    setSendModalFlag,
    setShowModal,
    showModal,
    seUpdatetOrderColumns,
    updateOrderColumnsVisibility,
}: _LayaoutCatalogoProps<T>) => {
    const dispatch = useDispatch();
    const {
        columnOrder,
        setColumnOrder,
        handleDrop,
        handleManagerDragOver,
        handleManagerDragStart,
    } = useColumnManager(columns);

    const closeModal = () => {
        setShowModal(false);
        setCatalogSelect(undefined);
        setDeleteFlag(false);
        setSendModalFlag?.(false);
    };

    return (
        <>
            <div className="flex-1 overflow-auto mt-2">
                <Table
                    columns={columns}
                    customOrder={columnOrder}
                    data={results}
                    getRowKey={getRowKey}
                    handleManagerDragStart={handleManagerDragStart}
                    handleDrop={handleDrop}
                    handleManagerDragOver={handleManagerDragOver}
                />
            </div>
            <ModalComponent
                catalog={catalogSelect}
                isOpenModal={showModal}
                onClosedModal={closeModal}
                isDelete={deleteFlag}
                onDelete={() => setDeleteFlag(false)}
                isSendModal={sendModalFlag}
                onSend={closeModal}
            />
            <div className="flex items-center min-h-7 gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    totalPages={info.pages}
                    itemsPerPage={info.pageSize}
                    totalItems={info.count}
                    onPageChange={onPageChange}
                    onItemsPerPageChange={onItemsPerPageChange}
                    itemsPerPageOptions={pageSizeOptions}
                />
                <Svg
                    className="block translate-y-px text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => onRefresh()}
                />
                <ColumnManager
                    columns={columns}
                    columnOrder={columnOrder}
                    onReorder={setColumnOrder}
                    onSaveColumns={(updatedColumns) => {
                        const preferences = toColumnPreferences(updatedColumns);
                        if (preferences.length > 0) {
                            dispatch(seUpdatetOrderColumns(preferences));
                        }
                    }}
                    onToggleColumn={(column, visible) => {
                        const id = column.vistaColumnaId;
                        if (typeof id === 'number' && Number.isInteger(id)) {
                            dispatch(updateOrderColumnsVisibility({ id, visible }));
                        }
                    }}
                />
            </div>
        </>
    );
};
