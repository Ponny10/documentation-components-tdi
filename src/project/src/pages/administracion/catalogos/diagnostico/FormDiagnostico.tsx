import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { schemaDiagnostico, type _SchemaDiagnostico } from './schemaDiagnostico';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormDiagnosticoProps } from 'models/administracion/catalogos/diagnostico';

export const FormDiagnostico = ({ onClose, catalog }: _FormDiagnosticoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaDiagnostico) => {
        dispatch(actions.administracion.catalogos.diagnosticoActions.addDiagnostico(data));
    };

    const handleUpdate = (data: _SchemaDiagnostico) => {
        dispatch(
            actions.administracion.catalogos.diagnosticoActions.updateDiagnostico({
                catalogItemId: catalog!.diagnosticoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaDiagnostico}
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
                    placeholder="Clave diagnostico"
                    required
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
