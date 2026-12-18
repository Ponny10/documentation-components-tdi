import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import {
    schemaReglasInterpretaciones,
    type _ReglasInterpretacionesFormInput,
    type _ReglasInterpretacionesFormOutput,
} from './schemaReglasInterpretaciones';
import Button from 'components/Button';
import Form from 'components/Form';
import type { _FormReglasInterpretacionesProps } from 'models/administracion/catalogos/reglasInterpretaciones';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import type { RootState } from 'store/index';
import { Input } from 'components/Input';

export const FormReglasInterpretaciones = ({
    onClose,
    catalog,
}: _FormReglasInterpretacionesProps) => {
    const dispatch = useDispatch();

    const { tipoEdadMedidaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoEdadMedidaReducer,
    );

    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );

    const { tipoMetodoInterpretacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoMetodoInterpretacionReducer,
    );

    const { analitoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.analitoReducer,
    );

    const methods = useForm<_ReglasInterpretacionesFormInput, unknown, _ReglasInterpretacionesFormOutput>({
        resolver: zodResolver(schemaReglasInterpretaciones),
        defaultValues: {
            tipoEdadMedidaFk: catalog?.tipoEdadMedidaFk ?? 0,
            edadMaxima: catalog?.edadMaxima ?? 0,
            sexoFk: catalog?.sexoFk ?? 0,
            tipoMetodoInterpretacionesFk: catalog?.tipoMetodoInterpretacionesFk ?? 0,
            analitoFk: catalog?.analitoFk ?? 0,
        },
    });

    const onSubmit = (data: _ReglasInterpretacionesFormOutput) => {
        if (catalog) {
            dispatch(
                actions.administracion.catalogos.reglasInterpretacionesActions.updateReglasInterpretaciones(
                    {
                        catalogItemId: catalog.reglaInterpretacionesId,
                        ...data,
                    },
                ),
            );
            onClose();
        } else {
            dispatch(
                actions.administracion.catalogos.reglasInterpretacionesActions.addReglasInterpretaciones(
                    data,
                ),
            );
            onClose();
        }
    };

    return (
        <Form
            methods={methods}
            onSubmit={(data: _ReglasInterpretacionesFormOutput) => onSubmit(data)}>
            <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={SelectConBusqueda}
                    name="tipoEdadMedidaFk"
                    label="Tipo Edad Medida"
                    placeholder="Tipo Edad Medida"
                    options={
                        tipoEdadMedidaCombo
                            ? tipoEdadMedidaCombo?.data.map((item) => ({
                                  label: item.descripcion,
                                  value: item.id,
                              }))
                            : []
                    }
                />
                <FormField
                    component={Input}
                    name="edadMaxima"
                    label="Edad Máxima"
                    placeholder="Edad Máxima"
                />
                <FormField
                    component={SelectConBusqueda}
                    name="sexoFk"
                    label="Sexo"
                    placeholder="Sexo"
                    options={
                        sexoCombo
                            ? sexoCombo.data.map((item) => ({
                                  label: item.descripcion,
                                  value: item.id,
                              }))
                            : []
                    }
                />
                <FormField
                    component={SelectConBusqueda}
                    name="tipoMetodoInterpretacionesFk"
                    label="Tipo Metodo Interpretaciones"
                    placeholder="Tipo Metodo Interpretaciones"
                    options={
                        tipoMetodoInterpretacionCombo
                            ? tipoMetodoInterpretacionCombo.data.map((item) => ({
                                  label: item.descripcion,
                                  value: item.id,
                              }))
                            : []
                    }
                />
                <FormField
                    component={SelectConBusqueda}
                    name="analitoFk"
                    label="Analito"
                    placeholder="Analito"
                    options={
                        analitoCombo
                            ? analitoCombo.data.map((item) => ({
                                  label: item.descripcion,
                                  value: item.id,
                              }))
                            : []
                    }
                />
            </div>
            <div className="flex justify-end">
                <Button text={'Guardar'} type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
