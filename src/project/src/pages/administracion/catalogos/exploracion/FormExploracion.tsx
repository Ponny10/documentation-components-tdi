import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';

import { schemaExploracion, type _SchemaExploracion } from './schemaExploracion';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormExploracionProps } from 'models/administracion/catalogos/exploracion';
import { Select } from 'components/Select';

export const FormExploracion = ({ onClose, catalog }: _FormExploracionProps) => {
    const dispatch = useDispatch();

    const { tiposExploracionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoExploracionReducer,
    );

    const handleAdd = (data: _SchemaExploracion) => {
        dispatch(actions.administracion.catalogos.exploracionActions.addExploracion(data));
    };

    const handleUpdate = (data: _SchemaExploracion) => {
        dispatch(
            actions.administracion.catalogos.exploracionActions.updateExploracion({
                catalogItemId: catalog!.exploracionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaExploracion}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                tipoExploracionFk: catalog?.tipoExploracionFk ?? 0,
                orden: Number(catalog?.orden) ?? 0,
                activa: catalog?.activa ?? true,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 auto-rows-auto gap-3 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave"
                    className="col-span-1"
                    required
                />

                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-1"
                    required
                />

                <FormField
                    component={SelectConBusqueda}
                    name="tipoExploracionFk"
                    label="Tipo Exploración"
                    className="col-span-1"
                    options={
                        tiposExploracionCombo
                            ? tiposExploracionCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />
            </div>

            <div className="grid grid-cols-3 auto-rows-auto gap-3 mt-0">
                <FormField
                    component={Input}
                    name="orden"
                    label="Orden"
                    placeholder="Orden"
                    className="col-span-1"
                    required
                />

                <FormField
                    component={Select}
                    name="activa"
                    label="Activa"
                    options={[
                        { label: 'Si', value: 1 },
                        { label: 'No', value: 0 },
                    ]}
                />
            </div>
        </FormCatalogo>
    );
};
