import { useDispatch, useSelector } from 'react-redux';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import type { _FormEncuestaSeccionProps } from 'models/administracion/catalogos/encuestaSeccion';
import { schemaEncuestaSeccion, type _SchemaEncuestaSeccion } from './schemaEncuestaSeccion';
import { FormCatalogo } from '../general/FormCatalogo';

export const FormEncuestaSeccion = ({ onClose, catalog }: _FormEncuestaSeccionProps) => {
    const dispatch = useDispatch();

    const { encuestaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.encuestaReducer,
    );

    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );

    const handleAdd = (data: _SchemaEncuestaSeccion) => {
        dispatch(actions.administracion.catalogos.encuestaSeccionActions.addEncuestaSeccion(data));
    };

    const handleUpdate = (data: _SchemaEncuestaSeccion) => {
        dispatch(
            actions.administracion.catalogos.encuestaSeccionActions.updateEncuestaSeccion({
                catalogItemId: catalog!.encuestaSeccionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaEncuestaSeccion}
            defaultValues={{
                descripcion: catalog?.descripcion ?? '',
                orden: catalog?.orden ?? 0,
                encuestaFk: catalog?.encuestaFk ?? 0,
                sexoFk: catalog?.sexoFk ?? null,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={SelectConBusqueda}
                    name="encuestaFk"
                    label="Encuesta"
                    placeholder="Encuesta"
                    options={
                        encuestaCombo
                            ? encuestaCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />

                <FormField
                    component={SelectConBusqueda}
                    name="sexoFk"
                    label="Sexo"
                    placeholder="Sexo"
                    options={
                        sexoCombo
                            ? sexoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />

                <FormField
                    component={Input}
                    name="orden"
                    label="Orden"
                    placeholder="Orden"
                    className="md:col-span-1"
                />
            </div>

            <div className="grid grid-cols-1 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                />
            </div>
        </FormCatalogo>
    );
};
