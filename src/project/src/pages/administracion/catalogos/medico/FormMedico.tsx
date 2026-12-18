import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaMedico, type _SchemaMedico } from './schemaMedico';

import type { _FormMedicoProps } from 'models/administracion/catalogos/medico';
import type { RootState } from 'store/index';

export const FormMedico = ({ onClose, catalog }: _FormMedicoProps) => {
    const dispatch = useDispatch();

    const { especialidadesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.especialidadesReducer,
    );

    const { puestoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.puestoReducer,
    );

    const handleAdd = (data: _SchemaMedico) => {
        dispatch(actions.administracion.catalogos.medicoActions.addMedico(data));
    };

    const handleUpdate = (data: _SchemaMedico) => {
        dispatch(
            actions.administracion.catalogos.medicoActions.updateMedico({
                catalogItemId: catalog!.medicoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaMedico}
            defaultValues={{
                matricula: catalog?.matricula ?? '',
                cedula: catalog?.cedula ?? '',
                nombre: catalog?.nombre ?? '',
                apPaterno: catalog?.apPaterno ?? '',
                apMaterno: catalog?.apMaterno ?? '',
                especialidadFk: catalog?.especialidadFk ?? undefined,
                puestoFk: catalog?.puestoFk ?? undefined,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid md:grid-cols-2 gap-2">
                <FormField
                    component={Input}
                    name="matricula"
                    label="Matrícula"
                    placeholder="Matrícula"
                    className="md:col-span-1"
                    required
                />

                <FormField
                    component={Input}
                    name="cedula"
                    label="Cédula"
                    placeholder="Cédula"
                    className="md:col-span-1"
                    required
                />
            </div>

            <div className="grid md:grid-cols-3 gap-3">
                <FormField
                    component={Input}
                    name="nombre"
                    maskType="nombrePersona"
                    label="Nombre"
                    placeholder="Nombre"
                    className="md:col-span-1"
                    required
                />

                <FormField
                    component={Input}
                    name="apPaterno"
                    maskType="nombrePersona"
                    label="Primer apellido"
                    placeholder="Primer apellido"
                    className="md:col-span-1"
                    required
                />

                <FormField
                    component={Input}
                    name="apMaterno"
                    maskType="nombrePersona"
                    label="Segundo apellido"
                    placeholder="Segundo apellido"
                    className="md:col-span-1"
                />
            </div>

            <div className="grid md:grid-cols-2 gap-2">
                <FormField
                    component={SelectConBusqueda}
                    name="puestoFk"
                    label="Puesto"
                    placeholder="Puesto"
                    options={
                        puestoCombo
                            ? puestoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />

                <FormField
                    component={SelectConBusqueda}
                    name="especialidadFk"
                    label="Especialidad"
                    placeholder="Especialidad"
                    options={
                        especialidadesCombo
                            ? especialidadesCombo.data.map(({ descripcion, id }) => ({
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
