import type { _AnalitoByIdForEstudio } from 'models/administracion/catalogos/analito';
import type {
    _Estudio,
    _EstudioRequest,
    _EstudioResponse,
    _ImplicitAnalitoToCreate,
} from 'models/administracion/catalogos/estudio';
import type { _SchemaEstudio } from 'pages/administracion/catalogos/estudio/schemaEstudio';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const estudioMapper = {
    fromApi: (data: _ResponseApiData<_EstudioResponse>): _ResponseApiData<_Estudio> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                activa: value.activa ? 'Si' : 'No',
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

    toApi: (
        data: _SchemaEstudio & { estudioId?: number },
        implicitAnalitos: _AnalitoByIdForEstudio[] = [],
    ): _EstudioRequest => ({
        estudio: {
            ...data,
        },
        analitos: implicitAnalitos.map((analito) => ({
            analito: {
                analitoId: typeof analito.analitosId === 'number' ? analito.analitosId : undefined,
                clave: analito.clave || '',
                claveCPIM: analito.claveCPIM || '',
                claveLOINC: analito.claveLOINC || '',
                descripcion: analito.descripcion || '',
                cantidadDecimal: analito.cantidadDecimal,
                estudioFk: analito.estudioFk,
                grupoResultadoReferenciasFk: analito.grupoResultadoReferenciasFk,
                noVersion: analito.noVersion,
                tipoDatoFk: analito.tipoDatoFk,
                tipoProcesamientoFk: analito.tipoProcesamientoFk,
                unidadMedidaFk: analito.unidadMedidaFk,
            },
            reglas: (analito.reglas || []).map((regla) => ({
                regla: {
                    tipoEdadMedidaFk: 3,
                    edadMaxima: regla.edadMaxima,
                    sexoFk: +regla.sexoFk,
                    tipoMetodoInterpretacionesFk: +regla.tipoMetodoInterpretacionesFk,
                    analitoFk:
                        typeof analito.analitosId === 'number' ? analito.analitosId : undefined,
                },
                interpretacion: {
                    tipoMetodoInterpretacionesFk: +regla.tipoMetodoInterpretacionesFk,
                    valorMinimoReferencia: regla.valorMinimoReferencia,
                    valorMaximoReferencia: regla.valorMaximoReferencia,
                    valorMinimoGrisReferencia: regla.valorMinimoGrisReferencia,
                    valorMaximoGrisReferencia: regla.valorMaximoGrisReferencia,
                    valorTextoReferencia: regla.valorTextoReferencia,
                },
            })),
        })),
    }),

    fromApiOrderColumns,
};
