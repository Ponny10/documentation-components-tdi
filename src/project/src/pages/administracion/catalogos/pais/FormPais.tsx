import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaPais, type _SchemaPais } from './schemaPais';

import type { _FormPaisProps } from 'models/administracion/catalogos/pais';

export const FormPais = ({ onClose, catalog }: _FormPaisProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaPais) => {
        dispatch(actions.administracion.catalogos.paisActions.addPais(data));
    };

    const handleUpdate = (data: _SchemaPais) => {
        dispatch(
            actions.administracion.catalogos.paisActions.updatePais({
                catalogItemId: catalog!.paisId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaPais}
            defaultValues={{
                clave: catalog?.clave ?? '',
                nombre: catalog?.nombre ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave pais"
                    required
                />

                <FormField
                    component={Input}
                    name="nombre"
                    label="Nombre"
                    placeholder="Nombre"
                    className="col-span-2"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
