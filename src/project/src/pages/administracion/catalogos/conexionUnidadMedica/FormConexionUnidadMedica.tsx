import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';

import { FormCatalogo } from '../general/FormCatalogo';

import {
    schemaConexionUnidadMedica,
    type _SchemaConexionUnidadMedica,
} from './schemaConexionUnidadMedica';

import type { _FormConexionUnidadMedicaProps } from 'models/administracion/catalogos/conexionUnidadMedica';

export const FormConexionUnidadMedica = ({ onClose, catalog }: _FormConexionUnidadMedicaProps) => {
    const dispatch = useDispatch();

    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    const handleAdd = (data: _SchemaConexionUnidadMedica) => {
        dispatch(
            actions.administracion.catalogos.conexionUnidadMedicaActions.addConexionUnidadMedica(
                data,
            ),
        );
    };

    const handleUpdate = (data: _SchemaConexionUnidadMedica) => {
        dispatch(
            actions.administracion.catalogos.conexionUnidadMedicaActions.updateConexionUnidadMedica(
                {
                    catalogItemId: catalog!.conexionUnidadMedicaId,
                    ...data,
                },
            ),
        );
    };

    return (
        <FormCatalogo
            schema={schemaConexionUnidadMedica}
            defaultValues={{
                unidadMedicaFk: catalog?.unidadMedicaFk ?? 0,
                url: catalog?.url ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-3 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="url"
                    label="URL"
                    placeholder="URL"
                    className="col-span-2"
                    required
                />

                <FormField
                    component={SelectConBusqueda}
                    name="unidadMedicaFk"
                    label="Unidad Médica"
                    options={
                        unidadMedicaCombo
                            ? unidadMedicaCombo.data.map(({ descripcion, id }) => ({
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
