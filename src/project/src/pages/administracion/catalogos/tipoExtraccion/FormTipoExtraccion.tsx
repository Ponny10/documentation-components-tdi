import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

import { FormField } from 'components/Form/FormField';
import Checkbox from 'components/CheckBox';
import { Input } from 'components/Input';

import { FormCatalogo } from '../general/FormCatalogo';
import { schemaTipoExtraccion, type _SchemaTipoExtraccion } from './schemaTipoExtraccion';

import type { _FormTipoExtraccionProps } from 'models/administracion/catalogos/tipoExtraccion';

export const FormTipoExtraccion = ({ onClose, catalog }: _FormTipoExtraccionProps) => {
    const dispatch = useDispatch();

    const handleAdd = (data: _SchemaTipoExtraccion) => {
        dispatch(actions.administracion.catalogos.tipoExtraccionActions.addTipoExtraccion(data));
    };

    const handleUpdate = (data: _SchemaTipoExtraccion) => {
        dispatch(
            actions.administracion.catalogos.tipoExtraccionActions.updateTipoExtraccion({
                catalogItemId: catalog!.tipoExtraccionId,
                ...data,
            }),
        );
    };

    return (
        <FormCatalogo
            schema={schemaTipoExtraccion}
            defaultValues={{
                cantidadAñoFemenino: catalog?.cantidadAñoFemenino ?? undefined,
                cantidadAñoMasculino: catalog?.cantidadAñoMasculino ?? undefined,
                clave: catalog?.clave ?? undefined,
                confirmarBolsa: catalog?.confirmarBolsa,
                descripcion: catalog?.descripcion ?? undefined,
                serologiaPrevia: catalog?.serologiaPrevia,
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
                    placeholder="Clave tipo extracción"
                    required
                />

                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    className="col-span-2"
                    required
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="cantidadAñoMasculino"
                    label="Cantidad Máxima de Extracciones para el Sexo Masculino"
                    type="number"
                    required
                />

                <FormField
                    component={Input}
                    name="cantidadAñoFemenino"
                    label="Cantidad Máxima de Extracciones para el Sexo Femenino"
                    type="number"
                    required
                />

                <div className="flex flex-col gap-2">
                    <FormField
                        component={Checkbox}
                        name="serologiaPrevia"
                        label="Serologia Previa"
                    />

                    <FormField
                        component={Checkbox}
                        name="confirmarBolsa"
                        label="Confirmar Bolsa?"
                    />
                </div>
            </div>
        </FormCatalogo>
    );
};
