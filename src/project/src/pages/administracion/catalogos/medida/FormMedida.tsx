import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { FormField } from 'components/Form/FormField';
import { schemaMedida, type _SchemaMedida } from './schemaMedida';
import { Input } from 'components/Input';
import type { _FormMedidaProps } from 'models/administracion/catalogos/medida';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Checkbox from 'components/CheckBox';
import { FormCatalogo } from '../general/FormCatalogo';

export const FormMedida = ({ onClose, catalog }: _FormMedidaProps) => {
    const dispatch = useDispatch();

    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );
    const { tipoDatoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDatoReducer,
    );
    const { unidadMedidas } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedidaReducer,
    );

    const defaultValues: _SchemaMedida = {
        clave: catalog?.clave ?? '',
        descripcion: catalog?.descripcion ?? '',
        tipoDatoFk: catalog?.tipoDatoFk ?? 0,
        orden: catalog?.orden ?? 0,
        activo: catalog?.activo ?? undefined,
        obligatoria: catalog?.obligatoria ?? false,
        sexoFk: catalog?.sexoFk ?? undefined,
        unidadMedidaFk: catalog?.unidadMedidaFk ?? 0,
    };

    const handleAdd = (data: _SchemaMedida) => {
        dispatch(actions.administracion.catalogos.medidaActions.addMedida(data));
    };

    const handleUpdate = (data: _SchemaMedida) => {
        if (!catalog) return;
        dispatch(
            actions.administracion.catalogos.medidaActions.updateMedida({
                catalogItemId: catalog.medidaId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaMedida}
            defaultValues={defaultValues}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            isEditing={!!catalog}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-5 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave medida"
                    required
                />
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-2"
                    required
                />
                <FormField
                    component={SelectConBusqueda}
                    name="tipoDatoFk"
                    label="Tipo"
                    options={
                        tipoDatoCombo
                            ? tipoDatoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
                <FormField
                    component={Input}
                    name="orden"
                    label="Orden"
                    placeholder="Orden"
                    required
                />
                <FormField
                    className="col-span-2"
                    component={SelectConBusqueda}
                    name="unidadMedidaFk"
                    label="Unidad de medida"
                    options={
                        unidadMedidas
                            ? unidadMedidas.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
                <FormField
                    component={SelectConBusqueda}
                    name="sexoFk"
                    label="Sexo"
                    options={
                        sexoCombo
                            ? sexoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />
                <div className="flex gap-6">
                    <FormField component={Checkbox} name="activo" label="Activo" />
                    <FormField component={Checkbox} name="obligatoria" label="Obligatoria" />
                </div>
            </div>
        </FormCatalogo>
    );
};
