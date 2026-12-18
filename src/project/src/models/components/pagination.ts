export type _PaginationProps = {
    currentPage: number; // La página actual
    totalPages: number; // El número total de páginas
    itemsPerPage: number; // Cuántos elementos se muestran por página
    totalItems: number; // El número total de elementos
    onPageChange: (page: number) => void; // Función para cambiar de página
    onItemsPerPageChange: (items: number) => void; // Función para cambiar items por página
    itemsPerPageOptions?: number[]; // Opciones de items por página (ej. [10, 25, 50])
};

export type _UsePaginationOptions = {
    initialPage?: number;
    initialItemsPerPage?: number;
    itemsPerPageOptions?: number[];
};

export type _PaginationResult<T> = {
    paginatedData: T[];
    currentPage: number;
    totalPages: number;
    itemsPerPage: number;
    totalItems: number;
    onPageChange: (page: number) => void;
    onItemsPerPageChange: (items: number) => void;
    itemsPerPageOptions: number[];
};
