import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';

import { schemaDocument, type _SchemaDocument } from './schemaDocument';
import { FormCatalogo } from '../general/FormCatalogo';

import type { _FormDocumentoProps } from 'models/administracion/catalogos/documentos';

export const FormDocument = ({ onClose, catalog }: _FormDocumentoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaDocument) => {
        dispatch(actions.administracion.catalogos.documentosActions.addDocument(data));
    };

    const handleUpdate = (data: _SchemaDocument) => {
        dispatch(
            actions.administracion.catalogos.documentosActions.updateDocument({
                catalogItemId: catalog!.documentoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaDocument}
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
                    placeholder="Clave documento"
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
