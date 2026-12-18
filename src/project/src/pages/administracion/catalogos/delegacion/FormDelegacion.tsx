import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';

import { schemaDelegacion, type _SchemaDelegacion } from './schemaDelegacion';

import type { _FormDelegacionProps } from 'models/administracion/catalogos/delegaciones';

export const FormDelegacion = ({ onClose, catalog }: _FormDelegacionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaDelegacion) => {
        dispatch(actions.administracion.catalogos.delegacionActions.addDelegacion(data));
    };

    const handleUpdate = (data: _SchemaDelegacion) => {
        dispatch(
            actions.administracion.catalogos.delegacionActions.updateDelegacion({
                catalogItemId: catalog!.delegacionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaDelegacion}
            defaultValues={{
                clave: catalog?.clave ?? '',
                prei: catalog?.prei ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-0">
                <div className="col-span-1">
                    <FormField
                        component={Input}
                        name="clave"
                        label="Clave"
                        placeholder="Clave devolución"
                        required
                    />
                </div>

                <div className="col-span-1">
                    <FormField
                        component={Input}
                        name="prei"
                        label="PREI"
                        placeholder="PREI"
                        required
                    />
                </div>

                <div className="md:col-span-1 col-span-1">
                    <FormField
                        component={Input}
                        name="descripcion"
                        label="Descripción"
                        placeholder="Descripción"
                        required
                    />
                </div>
            </div>
        </FormCatalogo>
    );
};
