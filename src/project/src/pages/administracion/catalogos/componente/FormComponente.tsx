import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { FormField } from 'components/Form/FormField';
import { schemaComponente, type _SchemaComponente } from './schemaComponente';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import Form from 'components/Form';
import { Input } from 'components/Input';
import type { _FormComponenteProps } from 'models/administracion/catalogos/componente';

export const FormComponente = ({ onClose, catalog }: _FormComponenteProps) => {
    const dispatch = useDispatch();

    const { unidadMedidas } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedidaReducer,
    );

    const methods = useForm({
        resolver: zodResolver(schemaComponente),
        defaultValues: {
            activo: catalog ? catalog.activo === 'Si' : true,
            check: catalog ? catalog.check === 'Si' : true,
            clave: catalog?.clave ?? '',
            claveAlterna: catalog?.claveAlterna ?? '',
            densidad: catalog?.densidad ?? undefined,
            densidadUnidadMedidaFk: catalog?.idDensidadUnidadMedida ?? undefined,
            descripcion: catalog?.descripcion ?? '',
            diasConservacion: catalog?.diasConservacion ?? undefined,
            pesoBolsaVacia: catalog?.pesoBolsaVacia ?? undefined,
            pesoUnidadMedidaFk: catalog?.idPesoUnidadMedida ?? undefined,
            temperaturaMaxima: catalog?.temperaturaMaxima ?? undefined,
            temperaturaMinima: catalog?.temperaturaMinima ?? undefined,
            temperaturaUnidadMedidaFk: catalog?.idTemperaturaUnidadMedida ?? undefined,
            volumenIdeal: catalog?.volumenIdeal ?? undefined,
            volumenMaximo: catalog?.volumenMaximo ?? undefined,
            volumenMinimo: catalog?.volumenMinimo ?? undefined,
            volumenUnidadMedidaFk: catalog?.idVolumenUnidadMedida ?? undefined,
        },
    });

    const {
        densidadUnidadMedidaFk,
        pesoUnidadMedidaFk,
        temperaturaUnidadMedidaFk,
        volumenUnidadMedidaFk,
    } = methods.watch();

    const onSubmit = (data: _SchemaComponente) => {
        console.log('SEND COMPONENTE', data);

        if (catalog) {
            dispatch(
                actions.administracion.catalogos.componenteActions.updateComponente({
                    catalogItemId: catalog.componenteId,
                    ...data,
                }),
            );
            onClose();
        } else {
            dispatch(actions.administracion.catalogos.componenteActions.addComponente(data));
            onClose();
        }
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaComponente) => onSubmit(data)}>
            <div className="grid grid-cols-5 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave componente"
                    required
                />
                <FormField
                    component={Input}
                    name="claveAlterna"
                    label="Clave Alterna"
                    placeholder="Clave Alterna"
                />
                <FormField
                    className="md:col-span-3"
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    required
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="diasConservacion"
                    label="Dias de Conservación"
                    placeholder="Dias de Conservación"
                    type="number"
                />
                <FormField
                    component={SelectConBusqueda}
                    name="volumenUnidadMedidaFk"
                    label="Tipo de volumen"
                    options={
                        unidadMedidas
                            ? unidadMedidas.data.map((unidadMedida) => ({
                                  label: unidadMedida.descripcion,
                                  value: unidadMedida.id,
                              }))
                            : []
                    }
                    placeholder="Unidad de medida"
                    required
                />
                {volumenUnidadMedidaFk !== undefined && (
                    <>
                        <FormField
                            component={Input}
                            name="volumenMinimo"
                            label="Volumen Mínimo"
                            placeholder="Volumen Mínimo"
                            type="number"
                        />
                        <FormField
                            component={Input}
                            name="volumenMaximo"
                            label="Volumen Máximo"
                            placeholder="Volumen Máximo"
                            type="number"
                        />
                        <FormField
                            component={Input}
                            name="volumenIdeal"
                            label="Volumen Ideal"
                            placeholder="Volumen Ideal"
                            type="number"
                        />
                    </>
                )}
                <FormField
                    component={SelectConBusqueda}
                    name="temperaturaUnidadMedidaFk"
                    label="Tipo de temperatura"
                    options={
                        unidadMedidas
                            ? unidadMedidas.data.map((unidadMedida) => ({
                                  label: unidadMedida.descripcion,
                                  value: unidadMedida.id,
                              }))
                            : []
                    }
                    placeholder="Unidad de temperatura"
                    required
                />
                {temperaturaUnidadMedidaFk !== undefined && (
                    <>
                        <FormField
                            component={Input}
                            name="temperaturaMinima"
                            label="Temperatura Mínima"
                            placeholder="Temperatura Mínima"
                            type="number"
                        />
                        <FormField
                            component={Input}
                            name="temperaturaMaxima"
                            label="Temperatura Máxima"
                            placeholder="Temperatura Máxima"
                            type="number"
                        />
                    </>
                )}
                <FormField
                    component={SelectConBusqueda}
                    name="pesoUnidadMedidaFk"
                    label="Tipo de peso"
                    options={
                        unidadMedidas
                            ? unidadMedidas.data.map((unidadMedida) => ({
                                  label: unidadMedida.descripcion,
                                  value: unidadMedida.id,
                              }))
                            : []
                    }
                    placeholder="Unidad de peso"
                    required
                />
                {pesoUnidadMedidaFk !== undefined && (
                    <FormField
                        component={Input}
                        name="pesoBolsaVacia"
                        label="Peso de Bolsa Vacía"
                        placeholder="Peso de Bolsa Vacía"
                        type="number"
                    />
                )}
                <FormField
                    component={SelectConBusqueda}
                    name="densidadUnidadMedidaFk"
                    label="Tipo de densidad"
                    options={
                        unidadMedidas
                            ? unidadMedidas.data.map((unidadMedida) => ({
                                  label: unidadMedida.descripcion,
                                  value: unidadMedida.id,
                              }))
                            : []
                    }
                    placeholder="Unidad de densidad"
                    required
                />
                {densidadUnidadMedidaFk !== undefined && (
                    <>
                        <FormField
                            component={Input}
                            name="densidad"
                            label="Densidad"
                            placeholder="Densidad"
                            type="number"
                        />
                    </>
                )}
                <FormField
                    component={SelectConBusqueda}
                    name="check"
                    label="Check"
                    options={[
                        { label: 'Si', value: 1 },
                        { label: 'No', value: 0 },
                    ]}
                />
                <FormField
                    component={SelectConBusqueda}
                    name="activo"
                    label="Activo"
                    options={[
                        { label: 'Si', value: 1 },
                        { label: 'No', value: 0 },
                    ]}
                />
            </div>
            <div className="flex justify-end">
                <Button text={'Guardar'} className="min-w-28" type="submit" />
            </div>
        </Form>
    );
};
