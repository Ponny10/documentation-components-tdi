import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';

import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import DatePickerInput from 'components/DatePicker';

import { FormCatalogo } from '../general/FormCatalogo';
import {
    schemaVacacionesUsuarioInterno,
    type VacacionesUsuarioInternoFormOutput,
} from './schemaVacacionesUsuarioInterno';

import type { _FormVacacionesUsuarioInternoProps } from 'models/administracion/catalogos/vacacionesUsuarioInterno';
import formatLocalDate from 'src/utils/formatDates/formatLocalDate';

export const FormVacacionesUsuarioInterno = ({
    onClose,
    catalog,
}: _FormVacacionesUsuarioInternoProps) => {
    const dispatch = useDispatch();

    const { usuarioInternoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.usuarioInternoReducer,
    );

    const handleAdd = (data: VacacionesUsuarioInternoFormOutput) => {
        dispatch(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions.addVacacionesUsuarioInterno(
                {
                    ...data,
                    fechaInicial: formatLocalDate(data.fechaInicial),
                    fechaFinal: formatLocalDate(data.fechaFinal, true),
                },
            ),
        );
    };

    const handleUpdate = (data: VacacionesUsuarioInternoFormOutput) => {
        dispatch(
            actions.administracion.catalogos.vacacionesUsuarioInternoActions.updateVacacionesUsuarioInterno(
                {
                    catalogItemId: catalog!.vacacionesUsuarioInternoId,
                    ...data,
                    fechaInicial: formatLocalDate(data.fechaInicial),
                    fechaFinal: formatLocalDate(data.fechaFinal, true),
                },
            ),
        );
    };

    return (
        <FormCatalogo
            schema={schemaVacacionesUsuarioInterno}
            defaultValues={{
                fechaInicial: catalog?.fechaInicial ? new Date(catalog.fechaInicial) : new Date(),
                fechaFinal: catalog?.fechaFinal ? new Date(catalog.fechaFinal) : new Date(),
                usuarioInternoFk: catalog?.usuarioInternoFk,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={SelectConBusqueda}
                    name="usuarioInternoFk"
                    label="Usuario Interno"
                    placeholder="Usuario Interno"
                    options={
                        usuarioInternoCombo
                            ? usuarioInternoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />

                <FormField
                    component={DatePickerInput}
                    name="fechaInicial"
                    label="Fecha Inicial"
                    placeholder="Fecha Inicial"
                    minDate={new Date()}
                />

                <FormField
                    component={DatePickerInput}
                    name="fechaFinal"
                    label="Fecha Final"
                    placeholder="Fecha Final"
                    minDate={new Date()}
                />
            </div>
        </FormCatalogo>
    );
};
