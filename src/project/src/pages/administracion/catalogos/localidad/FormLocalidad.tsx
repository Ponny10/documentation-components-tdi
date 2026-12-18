import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaLocalidad, type _SchemaLocalidad } from './schemaLocalidad';

import type { _FormLocalidadProps } from 'models/administracion/catalogos/localidad';
import type { RootState } from 'store/index';

export const FormLocalidad = ({ onClose, catalog }: _FormLocalidadProps) => {
    const dispatch = useDispatch();

    const { municipioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.municipioReducer,
    );

    const handleAdd = (data: _SchemaLocalidad) => {
        dispatch(actions.administracion.catalogos.localidadActions.addLocalidad(data));
    };

    const handleUpdate = (data: _SchemaLocalidad) => {
        dispatch(
            actions.administracion.catalogos.localidadActions.updateLocalidad({
                catalogItemId: catalog!.idLocalidad,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaLocalidad}
            defaultValues={{
                clave: catalog?.clave ?? '',
                nombre: catalog?.nombre ?? '',
                municipioFk: catalog?.idMunicipio ?? 0,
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
                    placeholder="Clave localidad"
                    required
                />

                <FormField
                    component={Input}
                    name="nombre"
                    label="Nombre"
                    placeholder="Nombre"
                    required
                />

                <FormField
                    component={SelectConBusqueda}
                    name="municipioFk"
                    label="Municipio"
                    placeholder="Municipio"
                    options={
                        municipioCombo
                            ? municipioCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
            </div>
        </FormCatalogo>
    );
};
