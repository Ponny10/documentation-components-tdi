import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormCatalogo } from '../general/FormCatalogo';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { schemaEquipoLISAnalito, type _SchemaEquipoLISAnalito } from './schemaEquipoLISAnalito';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Checkbox from 'components/CheckBox';
import type { RootState } from 'store/index';

import type { _FormEquipoLISAnalitoProps } from 'models/administracion/catalogos/equipoLISAnalito';

export const FormEquipoLISAnalito = ({ onClose, catalog }: _FormEquipoLISAnalitoProps) => {
    const dispatch = useDispatch();

    const { equipoLISCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.equipoReducer,
    );

    const { analitoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.analitoReducer,
    );

    const handleAdd = (data: _SchemaEquipoLISAnalito) => {
        dispatch(
            actions.administracion.catalogos.equipoLISAnalitoActions.addEquipoLISAnalito(data),
        );
    };

    const handleUpdate = (data: _SchemaEquipoLISAnalito) => {
        dispatch(
            actions.administracion.catalogos.equipoLISAnalitoActions.updateEquipoLISAnalito({
                catalogItemId: catalog!.equipoLISAnalitoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaEquipoLISAnalito}
            defaultValues={{
                analitoFk: catalog?.analitoFk ?? 0,
                enviarAnalizador: catalog?.enviarAnalizador ?? false,
                equipoAnalito: catalog?.equipoAnalito ?? '',
                equipoLISFk: catalog?.equipoLISFk ?? 0,
                equipoMuestra: catalog?.equipoMuestra ?? '',
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="equipoAnalito"
                    label="Equipo analito"
                    placeholder="Equipo analito"
                    required
                />

                <FormField
                    component={SelectConBusqueda}
                    name="analitoFk"
                    label="Analito"
                    placeholder="Analito"
                    options={
                        analitoCombo
                            ? analitoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />

                <FormField
                    component={SelectConBusqueda}
                    name="equipoLISFk"
                    label="Equipo LIS"
                    placeholder="Equipo LIS"
                    options={
                        equipoLISCombo
                            ? equipoLISCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />

                <FormField
                    component={Input}
                    name="equipoMuestra"
                    label="Equipo Muestra"
                    placeholder="Equipo Muestra"
                    required
                />
            </div>

            <FormField component={Checkbox} name="enviarAnalizador" label="Enviar analizador" />
        </FormCatalogo>
    );
};
