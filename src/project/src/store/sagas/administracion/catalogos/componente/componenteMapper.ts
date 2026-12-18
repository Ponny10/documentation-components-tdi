import type {
    _Componente,
    _ComponenteRequest,
    _ComponenteResponse,
} from 'models/administracion/catalogos/componente';
import type { _SchemaComponente } from 'pages/administracion/catalogos/componente/schemaComponente';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const componenteMapper = {
    fromApi: ({
        data,
        metadata,
    }: _ResponseApiData<_ComponenteResponse>): _ResponseApiData<_Componente> => ({
        data: {
            info: data.info,
            results: data.results.map(
                (value): _Componente => ({
                    clave: value.clave,
                    descripcion: value.descripcion,
                    fechaCreo: formatDateTime(value.fechaCreo),
                    fechaModifico: formatDateTime(value.fechaModifico),
                    idUsuarioCreo: value.usuarioCreoFk,
                    idUsuarioModifico: value.usuarioModificoFk,
                    usuarioCreo: value.usuarioCreo,
                    usuarioModifico: value.usuarioModifico,

                    // Conversión de boolean → string
                    activo: value.activo ? 'true' : 'false',
                    check: value.check ? 'true' : 'false',

                    // Campos propios de componente
                    claveAlterna: value.claveAlterna,
                    componenteId: value.componenteId,
                    densidad: value.densidad,
                    diasConservacion: value.diasConservacion,
                    pesoBolsaVacia: value.pesoBolsaVacia,
                    temperaturaMaxima: value.temperaturaMaxima,
                    temperaturaMinima: value.temperaturaMinima,
                    volumenIdeal: value.volumenIdeal,
                    volumenMaximo: value.volumenMaximo,
                    volumenMinimo: value.volumenMinimo,
                    pesoUnidadMedida: value.pesoUnidadMedida,
                    volumenUnidadMedida: value.volumenUnidadMedida,
                    temperaturaUnidadMedida: value.temperaturaUnidadMedida,
                    densidadUnidadMedida: value.densidadUnidadMedida,
                    idDensidadUnidadMedida: value.densidadUnidadMedidaFk,
                    idPesoUnidadMedida: value.pesoUnidadMedidaFk,
                    idTemperaturaUnidadMedida: value.temperaturaUnidadMedidaFk,
                    idVolumenUnidadMedida: value.volumenUnidadMedidaFk,
                }),
            ),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _SchemaComponente): _ComponenteRequest => ({
        activo: data.activo,
        check: data.check,
        clave: data.clave,
        claveAlterna: data.claveAlterna,
        descripcion: data.descripcion,
        diasConservacion: data.diasConservacion,
        volumenMinimo: data.volumenMinimo,
        volumenMaximo: data.volumenMaximo,
        volumenIdeal: data.volumenIdeal,
        temperaturaMinima: data.temperaturaMinima,
        temperaturaMaxima: data.temperaturaMaxima,
        pesoBolsaVacia: data.pesoBolsaVacia,
        densidad: data.densidad,
        volumenUnidadMedidaFk: data.volumenUnidadMedidaFk,
        densidadUnidadMedidaFk: data.densidadUnidadMedidaFk,
        temperaturaUnidadMedidaFk: data.temperaturaUnidadMedidaFk,
        pesoUnidadMedidaFk: data.pesoUnidadMedidaFk,
    }),
    fromApiOrderColumns,
};
