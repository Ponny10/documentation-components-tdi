import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';

import Checkbox from 'components/CheckBox';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaUnidadMedica, type _SchemaUnidadMedica } from './schemaUnidadMedica';

import type { _FormUnidadMedicaProps } from 'models/administracion/catalogos/unidadMedica';

export const FormUnidadMedica = ({ onClose, catalog }: _FormUnidadMedicaProps) => {
    const dispatch = useDispatch();

    const { delegacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.delegacionReducer,
    );

    const { tipoUnidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoUnidadMedicaReducer,
    );

    const handleAdd = (data: _SchemaUnidadMedica) => {
        dispatch(actions.administracion.catalogos.unidadMedicaActions.addUnidadMedica(data));
    };

    const handleUpdate = (data: _SchemaUnidadMedica) => {
        dispatch(
            actions.administracion.catalogos.unidadMedicaActions.updateUnidadMedica({
                catalogItemId: catalog!.unidadMedicaId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaUnidadMedica}
            defaultValues={{
                clave: catalog?.clave ?? '',
                clavePresupuestal: catalog?.clavePresupuestal ?? '',
                conexion: catalog?.conexion ?? '',
                delegacionFk: catalog?.delegacionFk ?? undefined,
                descripcion: catalog?.descripcion ?? '',
                direccion: catalog?.direccion ?? '',
                prei: catalog?.prei ?? '',
                sectorPublico: catalog?.sectorPublico ?? false,
                telefono: catalog?.telefono ?? '',
                tipoUnidadMedicaFk: catalog?.tipoUnidadMedicaFk ?? undefined,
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
                    placeholder="Clave Unidad médica"
                    required
                />

                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    required
                />

                <FormField
                    component={Input}
                    name="clavePresupuestal"
                    label="Clave Presupuestal"
                    placeholder="Clave Presupuestal"
                    required
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField component={Input} name="prei" label="PREI" placeholder="PREI" required />

                <FormField
                    component={Input}
                    name="direccion"
                    label="Dirección"
                    placeholder="Dirección"
                />

                <FormField
                    component={Input}
                    name="telefono"
                    label="Teléfono"
                    placeholder="Teléfono"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField component={Checkbox} name="sectorPublico" label="¿Es sector público?" />

                <FormField
                    component={SelectConBusqueda}
                    name="tipoUnidadMedicaFk"
                    label="Tipo unidad medica"
                    options={
                        tipoUnidadMedicaCombo
                            ? tipoUnidadMedicaCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />

                <FormField
                    component={SelectConBusqueda}
                    name="delegacionFk"
                    label="Delegación"
                    placeholder="Delegación"
                    options={
                        delegacionCombo
                            ? delegacionCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
            </div>

            <div className="grid grid-cols-1 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="conexion"
                    label="Conexión"
                    placeholder="Conexión"
                    required
                />
            </div>
        </FormCatalogo>
    );
};
