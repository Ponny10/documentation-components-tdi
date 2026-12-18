import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';

import { FormCatalogo } from '../general/FormCatalogo';

import { schemaEstado, type _SchemaEstado } from './schemaEstado';

import type { _FormEstadoProps } from 'models/administracion/catalogos/estado';

export const FormEstado = ({ onClose, catalog }: _FormEstadoProps) => {
    const dispatch = useDispatch();

    const { paisCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.paisReducer,
    );

    const handleAdd = (data: _SchemaEstado) => {
        dispatch(actions.administracion.catalogos.estadoActions.addEstado(data));
    };

    const handleUpdate = (data: _SchemaEstado) => {
        dispatch(
            actions.administracion.catalogos.estadoActions.updateEstado({
                catalogItemId: catalog!.estadoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaEstado}
            defaultValues={{
                clave: catalog?.clave ?? '',
                nombre: catalog?.nombre ?? '',
                paisFk: catalog?.paisId ?? 0,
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
                    placeholder="Clave convenio"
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
                    name="paisFk"
                    label="País"
                    options={
                        paisCombo
                            ? paisCombo.data.map(({ descripcion, id }) => ({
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
