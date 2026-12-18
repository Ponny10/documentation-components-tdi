import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type { _PerfilUsuario, _PerfilUsuarioResponse } from 'models/general/perfilUsuario';
import type { _SchemaUsuarioConfiguracion } from 'pages/dashboard/usuarioConfiguracion/schemaUsuarioConfiguracion';
import type { _UsuarioConfiguracionRequest } from 'models/general/usuarioConfiguracion';

const { fromApiOrderColumns } = baseCatalogMapper;
export const usuarioConfiguracionMapper = {
    fromApi: (
        data: _ResponseApiData<_PerfilUsuarioResponse>,
    ): _ResponseApiData<_PerfilUsuario> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                // ===== BaseCatalog =====
                activo: value.activo,
                descripcion: value.descripcion,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,

                // ===== PerfilUsuario =====
                usuarioId: value.usuarioId,
                usuariosInternoId: value.usuariosInternoId,
                apMaterno: value.apMaterno,
                apPaterno: value.apPaterno,
                cedulaProfesional: value.cedulaProfesional,
                clave: value.clave,
                email: value.email,
                matricula: value.matricula,
                nombre: value.nombre,
                perfil: value.perfil,
                telefono: value.telefono,
                turno: value.turno,
                unidad: value.unidad,
                perfilFk: value.perfilFk,
                // boolean NO se toca
                esMedico: value.esMedico,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaUsuarioConfiguracion): _UsuarioConfiguracionRequest => ({
        activo: data.activo,
        perfilFk: data.perfilFk,
    }),
    fromApiOrderColumns,
};
