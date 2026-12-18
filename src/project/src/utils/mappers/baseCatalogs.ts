import type {
    _OrderColumns,
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

export const toColumnPreferences = (columns: Partial<_OrderColumns>[]): _OrderColumnsRequest[] =>
    columns.flatMap(({ vistaId, vistaColumnaId, visible }, index) => {
        if (
            typeof vistaId !== 'number' ||
            !Number.isInteger(vistaId) ||
            typeof vistaColumnaId !== 'number' ||
            !Number.isInteger(vistaColumnaId)
        ) {
            return [];
        }
        return [{ vistaId, vistaColumnaId, visible: visible !== false, orden: index + 1 }];
    });

export const baseCatalogMapper = {
    fromApiOrderColumns: (data: _OrderColumnsResponse[]) =>
        data.map((value) => ({
            ...value,
            nombre:
                value.nombre === 'UsuarioModificoFk'
                    ? 'idUsuarioModifico'
                    : value.nombre === 'UsuarioCreoFk'
                      ? 'idUsuarioCreo'
                      : value.nombre === 'PaisFk'
                        ? 'paisId'
                        : value.nombre === 'VistaFk'
                          ? 'idVista'
                          : value.nombre === 'PREI'
                            ? 'prei'
                            : value.nombre === 'GrupoSanguineoId'
                              ? 'grupoResultadoReferenciasId'
                              : value.nombre,
        })),
};
