import { useMemo } from 'react';
import { useFormContext } from 'react-hook-form';
import { useSelector } from 'react-redux';

import type { RootState } from 'store/index';
import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Input } from 'components/Input';
import type { _SchemaMunicipio } from './schemaMunicipio';

export const CamposMunicipio = () => {
    const { watch } = useFormContext<_SchemaMunicipio>();

    const { estadoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estadoReducer,
    );

    const { paisCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.paisReducer,
    );

    const paisIdSelect = watch('paisFk');

    const estadosPorPais = useMemo(() => {
        return estadoCombo && estadoCombo.data.filter((item) => item.fk === paisIdSelect);
    }, [estadoCombo?.data, paisIdSelect]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-auto gap-2 mt-0">
            <FormField
                component={Input}
                name="clave"
                label="Clave"
                placeholder="Clave municipio"
                required
            />
            <FormField
                component={Input}
                name="nombre"
                label="Nombre"
                placeholder="Nombre"
                required
            />
            <FormField
                component={SelectConBusqueda}
                name="paisFk"
                label="País"
                placeholder="País"
                options={
                    paisCombo
                        ? paisCombo.data.map(({ descripcion, id }) => ({
                              label: descripcion,
                              value: id,
                          }))
                        : []
                }
            />
            <FormField
                component={SelectConBusqueda}
                name="estadoFk"
                label="Estado"
                placeholder="Estado"
                options={
                    estadosPorPais
                        ? estadosPorPais.map(({ descripcion, id }) => ({
                              label: descripcion,
                              value: id,
                          }))
                        : []
                }
                required
            />
        </div>
    );
};
