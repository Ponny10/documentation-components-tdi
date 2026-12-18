import { FormField } from 'components/Form/FormField';
import { SchemaFormField } from 'components/Form/SchemaFormField';
import { useSchemaFieldPresentation } from 'components/Form/schemaFields';
import { Text } from 'components/Text';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { useMemo, useEffect, type ReactNode } from 'react';
import { useFormContext, type FieldValues, type Path } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import type { _FormFieldProps } from 'models/components/form';

type _RequiredLevels = Partial<Record<'pais' | 'estado' | 'municipio' | 'localidad', boolean>>;

type _UbicacionInputsProps<T extends FieldValues> = {
    context: string;
    title?: string;
    paisField: Path<T>;
    estadoField: Path<T>;
    municipioField: Path<T>;
    localidadField: Path<T>;
    fieldComponent?: <P>(props: _FormFieldProps<P>) => ReactNode;
    required?: boolean | _RequiredLevels;
    errorDisplay?: 'tooltip';
    desdeStore?: boolean;
};

const itemsDe = (entry: _CatalogEntry | null): _ItemCatalog[] => entry?.data ?? [];

const aOpciones = (items: _ItemCatalog[]) =>
    items.map(({ id, descripcion }) => ({ label: descripcion, value: id }));

const UbicacionInputs = <T extends FieldValues>({
    context,
    title,
    paisField,
    estadoField,
    municipioField,
    localidadField,
    fieldComponent: Field = FormField,
    required = false,
    errorDisplay = 'tooltip',
    desdeStore = true,
}: _UbicacionInputsProps<T>) => {
    const dispatch = useDispatch();
    const isRequired = (level: keyof _RequiredLevels) =>
        typeof required === 'boolean' ? required : !!required[level];

    const { watch, setValue } = useFormContext<T>();

    const paisFk = watch(paisField);
    const estadoFk = watch(estadoField);
    const municipioFk = watch(municipioField);

    const { paises, estadosByContext, municipiosByContext, localidadesByContext } = useSelector(
        (state: RootState) => state.ubicacion,
    );

    const paisesStore = useSelector(
        (state: RootState) => state.administracion.catalogos.paisReducer.paisCombo,
    );
    const estadosStore = useSelector(
        (state: RootState) => state.administracion.catalogos.estadoReducer.estadoCombo,
    );
    const municipiosStore = useSelector(
        (state: RootState) => state.administracion.catalogos.municipioReducer.municipioCombo,
    );

    useEffect(() => {
        if (desdeStore) return;
        if (paises.length === 0) {
            dispatch(actions.ubicacion.getPaises());
        }
    }, [desdeStore, dispatch, paises.length]);

    useEffect(() => {
        if (desdeStore || !paisFk) return;
        dispatch(actions.ubicacion.getEstados({ context, paisFk: Number(paisFk) }));
    }, [desdeStore, paisFk, context, dispatch]);

    useEffect(() => {
        if (desdeStore || !estadoFk) return;
        dispatch(actions.ubicacion.getMunicipios({ context, estadoFk: Number(estadoFk) }));
    }, [desdeStore, estadoFk, context, dispatch]);

    useEffect(() => {
        if (!municipioFk) return;
        dispatch(actions.ubicacion.getLocalidades({ context, municipioFk: Number(municipioFk) }));
    }, [municipioFk, context, dispatch]);

    useEffect(
        () => () => {
            dispatch(actions.ubicacion.resetUbicacionContext(context));
        },
        [context, dispatch],
    );

    useEffect(() => {
        const subscription = watch((_values, { name, type }) => {
            if (type !== 'change') return;

            if (name === paisField) {
                setValue(estadoField, undefined as never);
                setValue(municipioField, undefined as never);
                setValue(localidadField, undefined as never);
            } else if (name === estadoField) {
                setValue(municipioField, undefined as never);
                setValue(localidadField, undefined as never);
            } else if (name === municipioField) {
                setValue(localidadField, undefined as never);
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, setValue, paisField, estadoField, municipioField, localidadField]);

    const paisOptions = useMemo(
        () =>
            desdeStore
                ? aOpciones(itemsDe(paisesStore))
                : paises.map(({ descripcion, id }) => ({ label: descripcion, value: id })),
        [desdeStore, paisesStore, paises],
    );

    const estadoOptions = useMemo(() => {
        if (desdeStore) {
            return aOpciones(itemsDe(estadosStore).filter((e) => Number(e.fk) === Number(paisFk)));
        }
        const estados = estadosByContext[context]?.data.results ?? [];
        return estados.map(({ nombre, estadoId }) => ({ label: nombre, value: estadoId }));
    }, [desdeStore, estadosStore, estadosByContext, context, paisFk]);

    const municipioOptions = useMemo(() => {
        if (desdeStore) {
            return aOpciones(
                itemsDe(municipiosStore).filter((m) => Number(m.fk) === Number(estadoFk)),
            );
        }
        const municipios = municipiosByContext[context]?.data.results ?? [];
        return municipios.map(({ nombre, municipioId }) => ({ label: nombre, value: municipioId }));
    }, [desdeStore, municipiosStore, municipiosByContext, context, estadoFk]);

    const localidadOptions = useMemo(() => {
        const localidades = localidadesByContext[context]?.data.results ?? [];
        return localidades.map(({ nombre, localidadId }) => ({
            label: nombre,
            value: localidadId,
        }));
    }, [localidadesByContext, context]);

    return (
        <>
            {title && (
                <Text custom className="col-span-3 text-base-700 font-medium text-sm mt-4">
                    {title}
                </Text>
            )}
            <Field
                component={SelectConBusqueda}
                name={paisField}
                label="País"
                placeholder="Selecciona un país"
                options={paisOptions}
                required={isRequired('pais')}
                errorDisplay={errorDisplay}
            />
            <Field
                component={SelectConBusqueda}
                name={estadoField}
                label="Estado"
                placeholder="Selecciona un estado"
                options={estadoOptions}
                disabled={!paisFk}
                required={isRequired('estado')}
                errorDisplay={errorDisplay}
            />
            <Field
                component={SelectConBusqueda}
                name={municipioField}
                label="Municipio"
                placeholder="Selecciona un municipio"
                options={municipioOptions}
                disabled={!estadoFk}
                required={isRequired('municipio')}
                errorDisplay={errorDisplay}
            />
            <Field
                component={SelectConBusqueda}
                name={localidadField}
                label="Localidad"
                placeholder="Selecciona una localidad"
                options={localidadOptions}
                disabled={!municipioFk}
                required={isRequired('localidad')}
                errorDisplay={errorDisplay}
            />
        </>
    );
};

export const SchemaUbicacionInputs = <T extends FieldValues>(props: _UbicacionInputsProps<T>) => {
    const presentation = useSchemaFieldPresentation();
    const fields = [props.paisField, props.estadoField, props.municipioField, props.localidadField];
    if (!fields.some((name) => presentation?.(name).visible)) return null;

    return <UbicacionInputs<T> {...props} fieldComponent={SchemaFormField} />;
};

export default UbicacionInputs;
