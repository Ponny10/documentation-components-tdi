import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import type { _FormAnticoagulanteProps } from 'models/administracion/catalogos/anticoagulante';
import { schemaAnticoagulante, type _SchemaAnticoagulante } from './schemaAnticoagulante';
import { FormCatalogo } from '../general/FormCatalogo';

export const FormAnticoagulante = ({ onClose, catalog }: _FormAnticoagulanteProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaAnticoagulante) => {
        dispatch(actions.administracion.catalogos.anticoagulanteActions.addAnticoagulante(data));
    };

    const handleUpdate = (data: _SchemaAnticoagulante) => {
        dispatch(
            actions.administracion.catalogos.anticoagulanteActions.updateAnticoagulante({
                catalogItemId: catalog!.anticoagulanteId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaAnticoagulante}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                dias: catalog?.dias ?? 0,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave anticoagulante"
                    required
                />

                <FormField
                    component={Input}
                    name="dias"
                    label="Días"
                    placeholder="Días"
                    type="number"
                />
            </div>

            <div className="grid grid-cols-1 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
