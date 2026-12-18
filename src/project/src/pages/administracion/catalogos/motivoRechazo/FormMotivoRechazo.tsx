import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaMotivoRechazo, type _SchemaMotivoRechazo } from './schemaMotivoRechazo';

import type { _FormMotivoRechazoProps } from 'models/administracion/catalogos/motivoRechazo';
import type { RootState } from 'store/index';

export const FormMotivoRechazo = ({ onClose, catalog }: _FormMotivoRechazoProps) => {
    const dispatch = useDispatch();

    const { tipoRechazoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoRechazoReducer,
    );

    const handleAdd = (data: _SchemaMotivoRechazo) => {
        dispatch(actions.administracion.catalogos.motivoRechazoActions.addMotivoRechazo(data));
    };

    const handleUpdate = (data: _SchemaMotivoRechazo) => {
        dispatch(
            actions.administracion.catalogos.motivoRechazoActions.updateMotivoRechazo({
                catalogItemId: catalog!.motivoRechazoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaMotivoRechazo}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                tipoRechazoFk: catalog?.tipoRechazoFk ?? 0,
                diasRechazo: catalog?.diasRechazo ?? 0,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave motivo salida"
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
            </div>

            <div className="grid grid-cols-3 gap-2 mt-0">
                <FormField
                    component={SelectConBusqueda}
                    name="tipoRechazoFk"
                    label="Tipo rechazo"
                    options={
                        tipoRechazoCombo
                            ? tipoRechazoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />

                <FormField
                    component={Input}
                    name="diasRechazo"
                    label="Dias de Rechazo"
                    type="number"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
