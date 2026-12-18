import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { FormCatalogo } from 'pages/administracion/catalogos/general/FormCatalogo';
import { schemaPerfil, type _SchemaPerfil } from './schemaPerfil';
import type { _FormPerfilProps } from 'models/seguridad/perfiles';

export const FormPerfil = ({ catalog, onClose }: _FormPerfilProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaPerfil) => {
        dispatch(actions.seguridad.perfiles.addPerfil(data));
    };

    const handleUpdate = (data: _SchemaPerfil) => {
        dispatch(
            actions.seguridad.perfiles.updatePerfil({
                catalogItemId: catalog!.perfilId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaPerfil}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave perfil"
                    required
                />
                <FormField
                    className="col-span-2"
                    component={Input}
                    name="descripcion"
                    label="Descripcion"
                    placeholder="Descripcion"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
