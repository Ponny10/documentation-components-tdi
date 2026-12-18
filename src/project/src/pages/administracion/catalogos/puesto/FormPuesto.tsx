import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaPuesto, type _SchemaPuesto } from './schemaPuesto';

import type { _FormPuestoProps } from 'models/administracion/catalogos/puesto';

export const FormPuesto = ({ onClose, catalog }: _FormPuestoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaPuesto) => {
        dispatch(actions.administracion.catalogos.puestoActions.addPuesto(data));
    };

    const handleUpdate = (data: _SchemaPuesto) => {
        dispatch(
            actions.administracion.catalogos.puestoActions.updatePuesto({
                catalogItemId: catalog!.puestoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaPuesto}
            defaultValues={{
                nombre: catalog?.nombre ?? '',
                tecnico: catalog?.tecnico ?? false,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="nombre"
                    label="Nombre"
                    placeholder="Nombre del puesto"
                    required
                />

                <FormField
                    component={SelectConBusqueda}
                    name="tecnico"
                    label="Técnico"
                    options={[
                        { label: 'Si', value: 1 },
                        { label: 'No', value: 0 },
                    ]}
                />
            </div>
        </FormCatalogo>
    );
};
