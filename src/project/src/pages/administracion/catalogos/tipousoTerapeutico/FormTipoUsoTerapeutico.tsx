import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import {
    schemaTipoUsoTerapeutico,
    type _SchemaTipoUsoTerapeutico,
} from './schemaTipoUsoTerapeutico';

import type { _FormTipoUsoTerapeuticoProps } from 'models/administracion/catalogos/tipousoterapeutico';

export const FormTipoUsoTerapeutico = ({ onClose, catalog }: _FormTipoUsoTerapeuticoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaTipoUsoTerapeutico) => {
        dispatch(
            actions.administracion.catalogos.tipoUsoTerapeuticoActions.addTipoUsoTerapeutico(data),
        );
    };

    const handleUpdate = (data: _SchemaTipoUsoTerapeutico) => {
        dispatch(
            actions.administracion.catalogos.tipoUsoTerapeuticoActions.updateTipoUsoTerapeutico({
                catalogItemId: catalog!.tipoUsoTerapeuticoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaTipoUsoTerapeutico}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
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
                    placeholder="Clave Tipo Uso Terapeutico"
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
        </FormCatalogo>
    );
};
