import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Documento,
    _DocumentoRequest,
    _DocumentoResponse,
} from 'models/administracion/catalogos/documentos';
import type { _SchemaDocument } from 'pages/administracion/catalogos/documentos/schemaDocument';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const documentMapper = {
    fromApi: (data: _ResponseApiData<_DocumentoResponse>): _ResponseApiData<_Documento> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                documentoId: value.documentoId,
                clave: value.clave,
                descripcion: value.descripcion,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaDocument): _DocumentoRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
