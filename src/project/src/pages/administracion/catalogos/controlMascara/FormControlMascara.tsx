import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';

import { schemaControlMascara, type _SchemaControlMascara } from './schemaControlMascara';

import type { _FormControlMascaraProps } from 'models/administracion/catalogos/controlMascara';

export const FormControlMascara = ({ onClose, catalog }: _FormControlMascaraProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaControlMascara) => {
        dispatch(actions.administracion.catalogos.controlMascaraActions.addControlMascara(data));
    };

    const handleUpdate = (data: _SchemaControlMascara) => {
        dispatch(
            actions.administracion.catalogos.controlMascaraActions.updateControlMascara({
                catalogItemId: catalog!.controlMascaraId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaControlMascara}
            defaultValues={{
                clave: catalog?.clave ?? '',
                valor: catalog?.valor ?? '',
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
                    placeholder="Clave Control Mascara"
                    className="col-span-1"
                    required
                />

                <FormField
                    component={Input}
                    name="valor"
                    label="Valor"
                    placeholder="Valor"
                    className="col-span-4"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
