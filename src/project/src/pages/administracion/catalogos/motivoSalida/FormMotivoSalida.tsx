import { useDispatch, useSelector } from 'react-redux';
import { useFormContext } from 'react-hook-form';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Checkbox from 'components/CheckBox';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaMotivoSalida, type _SchemaMotivoSalida } from './schemaMotivoSalida';

import type { _FormMotivoSalidaProps } from 'models/administracion/catalogos/motivoSalida';
import type { RootState } from 'store/index';

export const FormMotivoSalida = ({ onClose, catalog }: _FormMotivoSalidaProps) => {
    const dispatch = useDispatch();

    const { motivosRechazoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.motivoRechazoReducer,
    );

    const handleAdd = (data: _SchemaMotivoSalida) => {
        dispatch(actions.administracion.catalogos.motivoSalidaActions.addMotivoSalida(data));
    };

    const handleUpdate = (data: _SchemaMotivoSalida) => {
        dispatch(
            actions.administracion.catalogos.motivoSalidaActions.updateMotivoSalida({
                catalogItemId: catalog!.motivoSalidaId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaMotivoSalida}
            defaultValues={{
                clave: catalog?.clave ?? '',
                descripcion: catalog?.descripcion ?? '',
                rechazarIngreso: catalog?.rechazarIngreso,
                motivoRechazoFk: catalog?.motivoRechazoFk ?? undefined,
            }}
            isEditing={!!catalog}
            onAdd={handleAdd}
            onUpdate={handleUpdate}
            onClose={onClose}>
            <MotivoSalidaFields motivosRechazoCombo={motivosRechazoCombo} />
        </FormCatalogo>
    );
};

type MotivoSalidaFieldsProps = {
    motivosRechazoCombo: {
        data: {
            id: number;
            descripcion: string;
        }[];
    } | null;
};

const MotivoSalidaFields = ({ motivosRechazoCombo }: MotivoSalidaFieldsProps) => {
    const { watch } = useFormContext<_SchemaMotivoSalida>();

    const rechazarIngreso = watch('rechazarIngreso');

    return (
        <>
            <div className="grid grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave motivo salida"
                    required
                />

                <FormField
                    className="col-span-2"
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    required
                />
            </div>

            <div className="flex gap-6">
                <FormField component={Checkbox} name="rechazarIngreso" label="Rechaza ingreso" />

                {rechazarIngreso && (
                    <FormField
                        component={SelectConBusqueda}
                        name="motivoRechazoFk"
                        label="Motivo Rechazo"
                        placeholder="Motivo Rechazo"
                        options={
                            motivosRechazoCombo
                                ? motivosRechazoCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                        width={300}
                    />
                )}
            </div>
        </>
    );
};
