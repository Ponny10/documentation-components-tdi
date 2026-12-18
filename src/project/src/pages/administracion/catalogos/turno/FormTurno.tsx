import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { ShowTimeOnly } from 'components/Timer';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaTurno, type _SchemaTurno } from './schemaTurno';

import type { _FormTurnoProps } from 'models/administracion/catalogos/turno';

import { parseTimeString } from 'src/utils/formatDates/parseTimeString';

export const FormTurno = ({ onClose, catalog }: _FormTurnoProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaTurno) => {
        dispatch(
            actions.administracion.catalogos.turnoActions.addTurno({
                ...data,
            }),
        );
    };

    const handleUpdate = (data: _SchemaTurno) => {
        dispatch(
            actions.administracion.catalogos.turnoActions.updateTurno({
                catalogItemId: catalog!.turnoId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaTurno}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                horaInicio: parseTimeString(catalog?.horaInicio) ?? undefined,
                horaFinal: parseTimeString(catalog?.horaFinal) ?? undefined,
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
                    placeholder="Clave turno"
                    required
                />

                <FormField
                    component={ShowTimeOnly}
                    name="horaInicio"
                    label="Hora Inicio"
                    isClearable
                />

                <FormField
                    component={ShowTimeOnly}
                    name="horaFinal"
                    label="Hora Final"
                    isClearable
                />
            </div>

            <div className="grid grid-cols-1 auto-rows-auto gap-2 mt-0">
                <FormField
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
