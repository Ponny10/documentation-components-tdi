import { useId } from 'react';

import { Select } from 'components/Select';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _PaginationProps } from 'models/components/pagination';
import type { _Option } from 'models/components/select';

export const Pagination = ({
    currentPage,
    totalPages,
    itemsPerPage,
    onPageChange,
    onItemsPerPageChange,
    itemsPerPageOptions = [10, 25, 50, 100], // Opciones por defecto si no se proveen
}: _PaginationProps) => {
    const id = useId();
    const pageCount = Number.isFinite(totalPages) ? Math.max(0, Math.trunc(totalPages)) : 0;
    const page = Number.isFinite(currentPage)
        ? Math.min(Math.max(1, Math.trunc(currentPage)), Math.max(1, pageCount))
        : 1;
    const previousDisabled = pageCount === 0 || page <= 1;
    const nextDisabled = pageCount === 0 || page >= pageCount;
    const changePage = (next: number) => {
        if (Number.isInteger(next) && next >= 1 && next <= pageCount && next !== currentPage) {
            onPageChange(next);
        }
    };
    const _itemsPerPageOptions: _Option[] = itemsPerPageOptions.map((item) => ({
        label: `${item}`,
        value: item,
    }));
    const _pageNumbers: _Option[] = Array.from({ length: pageCount }, (_, index) => ({
        label: `${index + 1}`,
        value: index + 1,
    }));

    return (
        <div className="flex items-center bg-base-50 rounded-sm border border-base-100 shadow-md transition-all duration-300 hover:shadow-xl hover:shadow-base/100">
            <div className="flex items-center px-2 gap-2">
                <Text custom className="text-base-700 text-sm font-medium" text="Mostrar" />
                <Select
                    name={id + '-size'}
                    classSelect="px-2 text-base-700 bg-white rounded-sm text-sm font-medium shadow-xs transition-all duration-200 cursor-pointer hover:shadow-sm"
                    onChange={(value) => {
                        const size = Number(value);
                        if (
                            Number.isInteger(size) &&
                            size > 0 &&
                            itemsPerPageOptions.includes(size) &&
                            size !== itemsPerPage
                        ) {
                            onItemsPerPageChange(size);
                        }
                    }}
                    options={_itemsPerPageOptions}
                    value={itemsPerPage}
                    varianteSelect="custom"
                />
                <Text custom className="text-base-700 text-sm font-medium" text="elementos" />
            </div>
            <div className="flex items-center gap-2" aria-label="Paginación">
                <Svg
                    className={`text-base-700 text-sm font-medium ${previousDisabled ? 'cursor-no-drop text-base-700/35' : ''}`}
                    clickable={!previousDisabled}
                    name="arrow_left_circle"
                    onClick={() => changePage(page - 1)}
                    tooltip="Página anterior"
                />
                <Text custom className="text-base-700 text-sm font-medium" text="Página actual" />
                <Select
                    name={id + '-page'}
                    disabled={pageCount === 0}
                    classSelect="px-2 text-base-700 bg-white rounded-sm text-sm font-medium shadow-xs transition-all duration-200 cursor-pointer hover:shadow-sm"
                    onChange={(value) => changePage(Number(value))}
                    options={_pageNumbers}
                    value={pageCount > 0 ? page : ''}
                    varianteSelect="custom"
                />
                <Svg
                    className={`text-base-700 text-sm font-medium rotate-180 ${nextDisabled ? 'cursor-no-drop text-base-700/35' : ''}`}
                    clickable={!nextDisabled}
                    name="arrow_left_circle"
                    onClick={() => changePage(page + 1)}
                    tooltip="Pagina siguiente"
                />
            </div>
        </div>
    );
};
