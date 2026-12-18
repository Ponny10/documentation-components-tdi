import { useState, useMemo } from 'react';

import type { _PaginationResult, _UsePaginationOptions } from 'models/components/pagination';

export default <T>(data: T[], options?: _UsePaginationOptions): _PaginationResult<T> => {
    const {
        initialPage = 1,
        initialItemsPerPage = 10,
        itemsPerPageOptions = [10, 20, 50, 100],
    } = options || {};

    const [currentPage, setCurrentPage] = useState<number>(initialPage);
    const [itemsPerPage, setItemsPerPage] = useState<number>(initialItemsPerPage);

    const totalItems = data.length;

    const totalPages = useMemo(() => {
        return Math.ceil(totalItems / itemsPerPage);
    }, [totalItems, itemsPerPage]);

    // Asegurarse de que la página actual no exceda el total de páginas si itemsPerPage cambia
    useMemo(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        } else if (totalPages === 0 && currentPage !== 1) {
            setCurrentPage(1);
        }
    }, [currentPage, totalPages]);

    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return data.slice(startIndex, endIndex);
    }, [data, currentPage, itemsPerPage]);

    const onPageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const onItemsPerPageChange = (items: number) => {
        setItemsPerPage(items);
        // Cuando cambian los ítems por página, volvemos a la primera página para evitar páginas vacías
        setCurrentPage(1);
    };

    return {
        paginatedData,
        currentPage,
        totalPages,
        itemsPerPage,
        totalItems,
        onPageChange,
        onItemsPerPageChange,
        itemsPerPageOptions,
    };
};
