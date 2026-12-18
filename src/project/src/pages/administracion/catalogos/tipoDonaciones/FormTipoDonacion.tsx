import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaTipoDonacion, type _SchemaTipoDonacion } from './schemaTipoDonacion';

import type { _FormTipoDonacionProps } from 'models/administracion/catalogos/tiposDonacion';

export const FormTipoDonacion = ({ onClose, catalog }: _FormTipoDonacionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaTipoDonacion) => {
        dispatch(actions.administracion.catalogos.tipoDonacionesActions.addTipoDonacion(data));
    };

    const handleUpdate = (data: _SchemaTipoDonacion) => {
        dispatch(
            actions.administracion.catalogos.tipoDonacionesActions.updateTipoDonacion({
                catalogItemId: catalog!.tipoDonacionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaTipoDonacion}
            defaultValues={{
                clave: catalog?.clave ?? '',
                // claveCpim: catalog?.claveCpim ?? '',
                // claveLoinc: catalog?.claveLoinc ?? '',
                descripcion: catalog?.descripcion ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave tipo donación"
                    required
                />

                {/* <FormField
                    component={Input}
                    name="claveCpim"
                    label="CPIM"
                    placeholder="Clave CPIM"
                />

                <FormField
                    component={Input}
                    name="claveLoinc"
                    label="LOINC"
                    placeholder="Clave LOINC"
                /> */}

                <FormField
                    className="col-span-2"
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
