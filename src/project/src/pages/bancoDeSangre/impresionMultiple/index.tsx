import { FormProvider, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from 'components/Button';
import { Input } from 'components/Input';
import { Text } from 'components/Text';
import { FormField } from 'components/Form/FormField';
import {
    impresionMultipleSchema,
    type ImpresionMultipleBody,
    type ImpresionMultipleForm,
} from './impresionMultiple';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { useDispatch, useSelector } from 'react-redux';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { useMemo } from 'react';
import { Divider } from 'components/Divider';
import SelectableList from 'src/shared/general/SelectableList';
import SelectedCounter from 'src/shared/general/SelectedCounter';

const ImpresionMultiplePage = () => {
    const dispatch = useDispatch();

    const { componentes } = useSelector(
        (state: RootState) => state.administracion.catalogos.componenteReducer,
    );

    const methods = useForm<ImpresionMultipleForm, any, ImpresionMultipleBody>({
        resolver: zodResolver(impresionMultipleSchema),
        defaultValues: { desde: '', hasta: '', componentes: [] },
    });

    const { control, handleSubmit, setValue, formState } = methods;

    const seleccionados = useWatch({ control, name: 'componentes' }) ?? [];

    const options = useMemo(
        () =>
            componentes?.data.map((c) => ({
                id: c.id.toString(),
                label: c.descripcion,
            })) ?? [],
        [componentes],
    );

    const reasonsDisabled: string[] = [];
    if (seleccionados.length === 0) {
        reasonsDisabled.push('Selecciona al menos un componente');
    }

    useGetCatalogosDependiente({
        context: 'ImpresionesMultiples',
        selector: (state: RootState) => state.bancoDeSangre.impresionMultiple,
        catalogosDependientes: {
            Componente: componentes,
        },
        actions: {
            getCatalogDependencies: actions.bancoDeSangre.impresionMultiple.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.bancoDeSangre.impresionMultiple.getCatalogDependenciesValidation,
            getCatalogs: actions.bancoDeSangre.impresionMultiple.getCatalogs,
        },
    });

    const handleToggle = (id: string | number, checked: boolean) => {
        const key = String(id);
        const next = checked
            ? [...seleccionados, key]
            : seleccionados.filter((item) => item !== key);
        setValue('componentes', next, { shouldValidate: formState.isSubmitted });
    };

    const handleSelectAll = () => {
        setValue(
            'componentes',
            options.map((o) => String(o.id)),
            { shouldValidate: formState.isSubmitted },
        );
    };

    const handleClear = () => {
        setValue('componentes', [], { shouldValidate: formState.isSubmitted });
    };

    const onSubmit = (data: ImpresionMultipleBody) => {
        dispatch(
            actions.bancoDeSangre.impresionMultiple.imprimirFragmentaciones({
                desde: data.desde,
                hasta: data.hasta,
                componentes: data.componentes,
            }),
        );
    };

    return (
        <div className="w-full h-full p-4">
            <FormProvider {...methods}>
                <form
                    className="h-full flex flex-col items-center"
                    onSubmit={handleSubmit(onSubmit)}>
                    <div className="w-full flex justify-center items-start gap-10">
                        <FormField
                            component={Input}
                            name="desde"
                            label="Desde"
                            className="w-64"
                            reserveErrorSpace
                        />
                        <FormField
                            component={Input}
                            name="hasta"
                            label="Hasta"
                            className="w-64"
                            reserveErrorSpace
                        />
                    </div>

                    <div className="w-full max-w-4xl flex flex-col min-h-0 grow mt-10 p-2 border rounded-2xl border-base-600">
                        <Text
                            text="Componentes"
                            className="text-center text-2xl font-semibold text-base-500 mb-4"
                            custom
                        />
                        <div className="flex justify-end gap-2 mb-2">
                            <Button
                                text="Seleccionar todos"
                                type="button"
                                size="sm"
                                onClick={handleSelectAll}
                                disabled={
                                    options.length === 0 || seleccionados.length === options.length
                                }
                            />
                            <Button
                                text="Limpiar"
                                type="button"
                                size="sm"
                                onClick={handleClear}
                                disabled={seleccionados.length === 0}
                            />
                        </div>
                        <div className="w-full min-h-0 overflow-y-auto grow">
                            <SelectableList
                                options={options}
                                selectedIds={seleccionados}
                                onChange={handleToggle}
                            />
                        </div>
                        <span className="block min-h-5 text-sm text-red-500 mt-2">
                            {formState.errors.componentes?.message ?? ''}
                        </span>
                        <Divider />
                        <div className="p-2 flex flex-col items-center gap-2">
                            <SelectedCounter count={seleccionados.length} />
                            <Button
                                text="Imprimir"
                                type="submit"
                                disabled={reasonsDisabled.length > 0}
                                reasonDisabled={reasonsDisabled}
                                typeButton="primary"
                            />
                        </div>
                    </div>
                </form>
            </FormProvider>
        </div>
    );
};

export default ImpresionMultiplePage;
