import type { _FormReservacionesProps } from 'models/bancoDeSangre/reservaciones';
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';
import { schemaReservaciones, type _SchemaReservaciones } from './schemaReservaciones';
import { FormCatalogo } from 'pages/administracion/catalogos/general/FormCatalogo';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';

export const FormReservaciones = ({ onClose, catalog }: _FormReservacionesProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaReservaciones) => {
        dispatch(actions.bancoDeSangre.reservaciones.addReservacion(data));
    };

    const handleUpdate = (data: _SchemaReservaciones) => {
        dispatch(
            actions.bancoDeSangre.reservaciones.updateReservacion({
                catalogItemId: catalog!.reservacionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaReservaciones}
            defaultValues={{
                clave: catalog?.clave ?? '',
                pacienteFk: catalog?.pacienteFk ?? 0,
                fechaCaducidad: catalog?.fechaCaducidad ?? '',
                estatusReservacionFk: catalog?.estatusReservacionFk ?? 0,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <TipoSangre grupoSanguineoFk={3} grupoRHFk={1} padding={30} fontSize={24} />
        </FormCatalogo>
    );
};
