import type {
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';
import type { _PerfilUsuario } from '../general/perfilUsuario';

//Se usa _PerfilUsuario y PerfilUsuarioResponse

export type _UsuarioConfiguracionRequest = {
    perfilFk: number;
    activo?: boolean;
};
export type _UsuarioConfiguracionState = _CatalogState<_PerfilUsuario>;

export type _ModalUsuarioConfiguracion = _ModalCatalog<_PerfilUsuario>;

export type _FormUsuarioConfiguracionProps = _FormCatalogProps<_PerfilUsuario>;

export type _GetUsuarioConfiguracionColumnsProps = _GetCatalogColumnsProps<_PerfilUsuario>;
