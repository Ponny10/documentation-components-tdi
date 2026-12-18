import type { _Column } from 'models/components/table';
import type { UnknownAction } from '@reduxjs/toolkit';
import type { _OrderColumns, _OrderColumnsRequest } from '../baseCatalog';

export interface _LayaoutCatalogoProps<T> {
    seUpdatetOrderColumns: (props: _OrderColumnsRequest[]) => UnknownAction;
    updateOrderColumnsVisibility: ({
        id,
        visible,
    }: {
        id: number;
        visible: boolean;
    }) => UnknownAction;
    catalogSelect?: T;
    columns: _Column<T>[];
    deleteFlag: boolean;
    sendModalFlag?: boolean;
    info: _PaginationInfo;
    ModalComponent: React.ComponentType<{
        catalog?: T;
        isOpenModal: boolean;
        isDelete: boolean;
        isSendModal?: boolean;
        onDelete: () => void;
        onSend?: () => void;
        onClosedModal: () => void;
    }>;
    onItemsPerPageChange: (pageSize: number) => void;
    onPageChange: (page: number) => void;
    onRefresh: () => void;
    orderColumns: _OrderColumns[];
    results: T[] | null;
    getRowKey?: (row: T) => React.Key;
    setCatalogSelect: (value: T | undefined) => void;
    setDeleteFlag: (value: boolean) => void;
    setSendModalFlag?: (value: boolean) => void;
    setShowModal: (value: boolean) => void;
    showModal: boolean;
}
