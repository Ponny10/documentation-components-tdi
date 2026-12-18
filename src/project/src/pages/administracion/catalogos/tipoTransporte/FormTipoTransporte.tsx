import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaTipoTransporte, type _SchemaTipoTransporte } from './schemaTipoTransporte';

import type { _FormTipoTransporteProps } from 'models/administracion/catalogos/tipoTransporte';

export const FormTipoTransporte = ({ onClose, catalog }: _FormTipoTransporteProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaTipoTransporte) => {
        dispatch(actions.administracion.catalogos.tipoTransporteActions.addTipoTransporte(data));
    };

    const handleUpdate = (data: _SchemaTipoTransporte) => {
        dispatch(
            actions.administracion.catalogos.tipoTransporteActions.updateTipoTransporte({
                catalogItemId: catalog!.tipoTransporteID,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaTipoTransporte}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                comentario: catalog?.comentario ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-5 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave tipo transporte"
                    className="col-span-1"
                    required
                />

                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-4"
                    required
                />
            </div>

            <div className="grid grid-cols-1 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="comentario"
                    label="Comentario"
                    placeholder="Comentario tipo transporte"
                    className="col-span-1"
                />
            </div>
        </FormCatalogo>
    );
};
