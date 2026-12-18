import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { schemaTanque, type _SchemaTanque } from './schemaTanque';
import { InputList } from 'src/shared/catalogos/InputList';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { Text } from 'components/Text';
import type { _FormTanqueProps } from 'models/administracion/catalogos/tanques';
import type { RootState } from 'store/index';

export const FormTanque = ({ onClose, catalog }: _FormTanqueProps) => {
    const dispatch = useDispatch();
    const { saveSucceeded, tanquesCajones } = useSelector(
        (state: RootState) => state.administracion.catalogos.tanquesReducer,
    );

    const methods = useForm<_SchemaTanque>({
        resolver: zodResolver(schemaTanque),
        defaultValues: {
            activo: catalog?.activo ?? true,
            clave: catalog?.clave ?? '',
            descripcion: catalog?.descripcion ?? '',
        },
    });

    useEffect(() => {
        dispatch(
            actions.administracion.catalogos.tanquesActions.setTanquesCajones(
                catalog?.tanquesCajones.map((clave) => clave.clave ? clave.clave : '') ?? [],
            ),
        );

        return () => {
            dispatch(actions.administracion.catalogos.tanquesActions.setTanquesCajones([]));
        };
    }, [catalog, dispatch]);

    useEffect(() => {
        if (!saveSucceeded) return;

        dispatch(actions.administracion.catalogos.tanquesActions.setSaveSucceeded(false));
        onClose();
    }, [dispatch, onClose, saveSucceeded]);

    const onSubmit = (data: _SchemaTanque) => {
        if (!tanquesCajones.length) {
            methods.setError('root', { message: 'Agregue al menos un cajón' });
            return;
        }

        const payload = {
            activo: data.activo,
            cajones: tanquesCajones,
            clave: data.clave,
            descripcion: data.descripcion,
        };

        dispatch(actions.administracion.catalogos.tanquesActions.addTanque(payload));
    };

    return (
        <div>
            <Form methods={methods} onSubmit={onSubmit}>
                <div className="grid grid-cols-12 auto-rows-auto gap-2">
                    <FormField
                        className="col-span-3"
                        component={Input}
                        name="clave"
                        label="Clave"
                        placeholder="Clave tanque"
                        required
                    />
                    <FormField
                        component={Input}
                        name="descripcion"
                        label="Descripción"
                        placeholder="Descripción"
                        className="col-span-8"
                        required
                    />
                    <FormField component={Checkbox} name="activo" label="Activo" />
                    <InputList
                        inputName="nuevoCajon"
                        isEditable
                        items={tanquesCajones}
                        label="Cajones"
                        onAdd={(item) => {
                            methods.clearErrors('root');
                            dispatch(
                                actions.administracion.catalogos.tanquesActions.addTanqueCajon(
                                    item,
                                ),
                            );
                        }}
                        onDelete={(item) =>
                            dispatch(
                                actions.administracion.catalogos.tanquesActions.removeTanqueCajon(
                                    item,
                                ),
                            )
                        }
                        placeholder="Ingresar nuevo cajón"
                    />
                    <div className="col-span-12">
                        {methods.formState.errors.root?.message && (
                            <Text
                                text={methods.formState.errors.root.message}
                                custom
                                className="text-sm text-error"
                            />
                        )}
                    </div>
                    <div className="col-span-12 flex justify-end gap-2">
                        <Button text="Cancelar" onClick={onClose} className="min-w-28" />
                        {catalog?.tanqueId ? null : (
                            <Button text="Guardar" type="submit" className="min-w-28" />
                        )}
                    </div>
                </div>
            </Form>
        </div>
    );
};
