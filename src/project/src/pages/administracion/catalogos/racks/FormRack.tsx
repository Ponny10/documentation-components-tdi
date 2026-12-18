import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { schemaRack, type _SchemaRack } from './schemaRack';
import type z from 'zod';
import { InputList } from 'src/shared/catalogos/InputList';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { Text } from 'components/Text';
import type { _FormRackProps } from 'models/administracion/catalogos/racks';
import type { RootState } from 'store/index';

export const FormRack = ({ onClose, catalog }: _FormRackProps) => {
    const dispatch = useDispatch();
    const { cajonCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.cajonesReducer,
    );
    const { tanqueCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tanquesReducer,
    );
    const { rackPosiciones, saveSucceeded } = useSelector(
        (state: RootState) => state.administracion.catalogos.racksReducer,
    );

    const methods = useForm<z.input<typeof schemaRack>, unknown, _SchemaRack>({
        resolver: zodResolver(schemaRack),
        defaultValues: {
            cajonFk: catalog?.cajonFk,
            clave: catalog?.clave ?? '',
            tanqueFk: catalog?.tanqueFk,
        },
    });

    const tanqueFk = methods.watch('tanqueFk');
    const cajonesPorTanque = useMemo(
        () => cajonCombo?.data.filter(({ fk }) => fk === tanqueFk) ?? [],
        [cajonCombo?.data, tanqueFk],
    );

    useEffect(() => {
        dispatch(
            actions.administracion.catalogos.racksActions.setRackPosiciones(
                catalog?.posiciones.map(({ clave }) => clave) ?? [],
            ),
        );

        return () => {
            dispatch(actions.administracion.catalogos.racksActions.setRackPosiciones([]));
        };
    }, [catalog, dispatch]);

    useEffect(() => {
        if (!cajonCombo) return;

        const cajonFk = methods.getValues('cajonFk');
        if (cajonFk && !cajonesPorTanque.some(({ id }) => id === cajonFk)) {
            methods.setValue('cajonFk', 0, { shouldValidate: true });
        }
    }, [cajonCombo, cajonesPorTanque, methods]);

    useEffect(() => {
        if (!saveSucceeded) return;

        dispatch(actions.administracion.catalogos.racksActions.setSaveSucceeded(false));
        onClose();
    }, [dispatch, onClose, saveSucceeded]);

    const onSubmit = (data: _SchemaRack) => {
        if (!rackPosiciones.length) {
            methods.setError('root', { message: 'Agregue al menos una posición' });
            return;
        }

        const posicionesOriginales = catalog?.posiciones ?? [];
        const payload = {
            rack: data,
            posiciones: rackPosiciones.filter(
                (clave) => !posicionesOriginales.some((posicion) => posicion.clave === clave),
            ),
        };

        dispatch(actions.administracion.catalogos.racksActions.addRack(payload));
    };

    return (
        <Form methods={methods} onSubmit={onSubmit}>
            <div className="grid grid-cols-3 gap-2">
                <FormField
                    component={Input}
                    disabled={!!catalog?.rackId}
                    name="clave"
                    label="Clave"
                    placeholder="Clave rack"
                    required
                />
                <FormField
                    component={SelectConBusqueda}
                    disabled={!!catalog?.rackId}
                    name="tanqueFk"
                    label="Tanque"
                    placeholder="Seleccione tanque"
                    options={(tanqueCombo?.data ?? []).map(({ descripcion, id }) => ({
                        label: descripcion,
                        value: id,
                    }))}
                    required
                />
                <FormField
                    component={SelectConBusqueda}
                    disabled={!!catalog?.rackId || !tanqueFk}
                    name="cajonFk"
                    label="Cajón"
                    placeholder="Seleccione cajón"
                    options={cajonesPorTanque.map(({ descripcion, id }) => ({
                        label: descripcion,
                        value: id,
                    }))}
                    required
                />
                <InputList
                    inputName="nuevaPosicion"
                    isEditable={!catalog?.rackId}
                    items={rackPosiciones}
                    label="Posiciones"
                    onAdd={(item) => {
                        methods.clearErrors('root');
                        dispatch(
                            actions.administracion.catalogos.racksActions.addRackPosicion(item),
                        );
                    }}
                    onDelete={(item) =>
                        dispatch(
                            actions.administracion.catalogos.racksActions.removeRackPosicion(item),
                        )
                    }
                    placeholder="Ingresar nueva posición"
                />
                {methods.formState.errors.root?.message && (
                    <Text
                        text={methods.formState.errors.root.message}
                        custom
                        className="col-span-full text-sm text-error"
                    />
                )}
            </div>
            <div className="mt-auto flex justify-end gap-2">
                <Button text="Cancelar" onClick={onClose} className="min-w-28" />
                {
                    catalog?.rackId ? null :
                        <Button text="Guardar" type="submit" className="min-w-28" />
                }
            </div>
        </Form>
    );
};
