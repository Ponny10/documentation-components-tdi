import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { FormField } from 'components/Form/FormField';
import { schemaEstudio, type _SchemaEstudio } from './schemaEstudio';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import Form from 'components/Form';
import { Input } from 'components/Input';
import type { _FormEstudioProps } from 'models/administracion/catalogos/estudio';

export const FormEstudio = ({
    onClose,
    catalog,
    openAddModal,
    openShowModal,
}: _FormEstudioProps) => {
    const dispatch = useDispatch();

    const { claveIntegradorCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.claveIntegradorReducer,
    );
    const { indicacionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.indicacionReducer,
    );
    const { seccionesCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.seccionReducer,
    );

    const methods = useForm({
        resolver: zodResolver(schemaEstudio),
        defaultValues: {
            clave: catalog?.clave ?? '',
            descripcion: catalog?.descripcion ?? '',
            seccionFk: catalog?.seccionFk ?? undefined,
            indicacionFk: catalog?.indicacionFk ?? undefined,
            claveIntegradorFk: catalog?.claveIntegradorFk ?? undefined,
            noVersion: catalog?.noVersion ?? undefined,
            claveCpim: catalog?.claveCpim ?? '',
            claveLoinc: catalog?.claveLoinc ?? '',
        },
    });

    const onSubmit = (data: _SchemaEstudio) => {
        dispatch(
            actions.administracion.catalogos.estudioActions.createCompleteEstudio({
                ...data,
                estudioId: catalog?.estudioId,
            }),
        );

        onClose();
    };

    return (
        <Form methods={methods} onSubmit={(data: _SchemaEstudio) => onSubmit(data)}>
            <div className="grid grid-cols-4 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave estudio"
                    required
                />
                <FormField
                    component={Input}
                    name="claveCpim"
                    label="Clave CPIM"
                    placeholder="Clave CPIM"
                />
                <FormField
                    component={Input}
                    name="claveLoinc"
                    label="Clave LOINC"
                    placeholder="Clave LOINC"
                />
                <FormField
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                    required
                />
            </div>
            <div className="grid grid-cols-4 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={SelectConBusqueda}
                    name="seccionFk"
                    label="Sección"
                    placeholder="Sección"
                    options={
                        seccionesCombo
                            ? seccionesCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
                <FormField
                    component={SelectConBusqueda}
                    name="indicacionFk"
                    label="Indicación"
                    placeholder="Indicación"
                    options={
                        indicacionesCombo
                            ? indicacionesCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
                <FormField
                    component={SelectConBusqueda}
                    name="claveIntegradorFk"
                    label="Clave Integrador"
                    placeholder="Clave Integrador"
                    options={
                        claveIntegradorCombo
                            ? claveIntegradorCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                    required
                />
            </div>
            <div className="flex justify-end gap-3">
                <Button
                    text={'Ver analitos'}
                    type="button"
                    className="min-w-28"
                    onClick={openShowModal}
                />
                <Button
                    text={'Agregar analito'}
                    type="button"
                    className="min-w-28"
                    onClick={openAddModal}
                />
                <Button text={'Guardar'} type="submit" className="min-w-28" />
            </div>
        </Form>
    );
};
