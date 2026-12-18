import type { _PerfilUsuario, _PerfilUsuarioResponse } from 'models/general/perfilUsuario';
import { formatDateTime } from 'src/utils/formatDates';
const EMPTY_VALUE = 'Sin contenido';

const withFallback = (value?: string | null): string =>
    value && value.trim() !== '' ? value : EMPTY_VALUE;

export const perfilUsuarioMapper = {
    fromApi: (data: _PerfilUsuarioResponse): _PerfilUsuario => ({
        // ===== BaseCatalog =====
        activo: data.activo ? 'Si' : 'No',
        descripcion: withFallback(data.descripcion),
        fechaCreo: formatDateTime(data.fechaCreo),
        fechaModifico: formatDateTime(data.fechaModifico),
        idUsuarioCreo: data.usuarioCreoFk,
        idUsuarioModifico: data.usuarioModificoFk,
        usuarioCreo: withFallback(data.usuarioCreo),
        usuarioModifico: withFallback(data.usuarioModifico),

        // ===== PerfilUsuario =====
        usuarioId: data.usuarioId,
        apMaterno: withFallback(data.apMaterno),
        apPaterno: withFallback(data.apPaterno),
        cedulaProfesional: withFallback(data.cedulaProfesional),
        clave: withFallback(data.clave),
        email: withFallback(data.email),
        matricula: withFallback(data.matricula),
        nombre: withFallback(data.nombre),
        perfil: withFallback(data.perfil),
        perfilFk: data.perfilFk,
        telefono: withFallback(data.telefono),
        turno: withFallback(data.turno),
        unidad: withFallback(data.unidad),

        // boolean NO se toca
        esMedico: data.esMedico,
    }),

    /** Modelo interno → API (update perfil) */
    toApi: (data: _PerfilUsuario): Partial<_PerfilUsuarioResponse> => ({
        usuarioId: data.usuarioId,
        apMaterno: data.apMaterno,
        apPaterno: data.apPaterno,
        cedulaProfesional: data.cedulaProfesional,
        email: data.email,
        telefono: data.telefono,
    }),
};
