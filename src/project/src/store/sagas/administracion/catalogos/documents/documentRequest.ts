import type {
    _Documento,
    _DocumentoRequest,
    _DocumentoResponse,
} from 'models/administracion/catalogos/documentos';
import type { _SchemaDocument } from 'pages/administracion/catalogos/documentos/schemaDocument';
import { catalogRequestFactoryApiCall } from '../baseCatalog/catalogRequestFactoryApiCall';

export const documentRequest = catalogRequestFactoryApiCall<_DocumentoRequest, _DocumentoResponse>({
    baseUrl: 'api/Documento',
    comboUrl: () => `api/Documento/Combo`,
    searchUrl: () => `api/Documento/Search`,
});
