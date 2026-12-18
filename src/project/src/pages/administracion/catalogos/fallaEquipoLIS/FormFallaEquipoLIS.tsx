import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import Button from 'components/Button';
import Form from 'components/Form';
import { FormField } from 'components/Form/FormField';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { TextArea } from 'components/TextArea';
import type { _FormCatalogProps } from 'models/administracion/catalogos/baseCatalog';
import type {
    _FallaEquipoLIS,
    _FallaEquipoLISRequest,
} from 'models/administracion/catalogos/fallaEquipoLIS';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { schemaFallaEquipoLIS } from './schemaFallaEquipoLIS';

export function FormFallaEquipoLIS({
    onClose,
    guardando,
    catalog,
}: _FormCatalogProps<_FallaEquipoLIS> & { guardando: boolean }) {
    const dispatch = useDispatch();
    const equipos = useSelector(
        (state: RootState) => state.administracion.catalogos.equipoReducer.equipoLISCombo,
    );
    const catalogo = actions.administracion.catalogos.fallaEquipoLISActions;
    const methods = useForm<z.input<typeof schemaFallaEquipoLIS>, unknown, _FallaEquipoLISRequest>({
        resolver: zodResolver(schemaFallaEquipoLIS),
        defaultValues: {
            equipoLISFk: catalog?.equipoLISFk ?? 0,
            descripcion: catalog?.descripcion ?? '',
        },
    });

    useEffect(() => {
        dispatch(catalogo.getEquipos());
    }, [catalogo, dispatch]);

    const opcionesEquipo =
        equipos?.data.map(({ id, descripcion }) => ({ value: id, label: descripcion })) ?? [];
    if (catalog && !opcionesEquipo.some(({ value }) => value === catalog.equipoLISFk)) {
        opcionesEquipo.unshift({ value: catalog.equipoLISFk, label: catalog.equipoLISClave });
    }

    const guardar = (data: _FallaEquipoLISRequest) => {
        if (catalog) {
            dispatch(
                catalogo.operarFalla({
                    tipo: 'editar',
                    id: catalog.fallaEquipoLISId,
                    data: { ...data, estatusFallaEquipoLISFk: catalog.estatusFallaEquipoLISFk },
                }),
            );
            return;
        }
        dispatch(catalogo.operarFalla({ tipo: 'registrar', data }));
    };

    return (
        <Form methods={methods} onSubmit={guardar}>
            <FormField
                component={SelectConBusqueda}
                name="equipoLISFk"
                label="Equipo LIS"
                placeholder="Selecciona un equipo"
                options={opcionesEquipo}
                disabled={guardando}
                required
            />
            <FormField
                component={TextArea}
                name="descripcion"
                label="Descripción"
                rows={4}
                disabled={guardando}
                required
            />
            <div className="flex justify-end gap-2 mt-2">
                <Button
                    text="Volver"
                    typeButton="secondary"
                    onClick={onClose}
                    disabled={guardando}
                />
                <Button
                    text={catalog ? 'Guardar cambios' : 'Registrar falla'}
                    typeButton="primary"
                    type="submit"
                    loading={guardando}
                />
            </div>
        </Form>
    );
}
