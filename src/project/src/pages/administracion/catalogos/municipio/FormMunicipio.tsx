import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { CamposMunicipio } from './CamposMunicipio';
import { schemaMunicipio, type _SchemaMunicipio } from './schemaMunicipio';
import type { _FormMunicipioProps } from 'models/administracion/catalogos/municipio';
import { FormCatalogo } from '../general/FormCatalogo';
import type z from 'zod';

export const FormMunicipio = ({ onClose, catalog }: _FormMunicipioProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaMunicipio) => {
        dispatch(actions.administracion.catalogos.municipioActions.addMunicipio(data));
    };

    const handleUpdate = (data: _SchemaMunicipio) => {
        dispatch(
            actions.administracion.catalogos.municipioActions.updateMunicipio({
                catalogItemId: catalog!.municipioId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo<z.input<typeof schemaMunicipio>, _SchemaMunicipio>
            schema={schemaMunicipio}
            defaultValues={{
                clave: catalog?.clave ?? '',
                estadoFk: catalog?.estadoId ?? 0,
                paisFk: 143,
                nombre: catalog?.nombre ?? '',
            }}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            isEditing={!!catalog}
            onClose={onClose}
            submitLabel="Guardar">
            <CamposMunicipio />
        </FormCatalogo>
    );
};
