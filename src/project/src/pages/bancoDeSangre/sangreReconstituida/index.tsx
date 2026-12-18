import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import Form from 'components/Form';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { Section } from 'components/Section';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _BolsaReconstitucion } from 'models/bancoDeSangre/sangreReconstituida';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { ModalBuscarBolsas } from './ModalBuscarBolsas';
import { getBolsaColumns } from './Columns';
import type z from 'zod';
import {
    schemaSangreReconstituida,
    type _SchemaBuscarBolsas,
    type _SchemaSangreReconstituida,
} from './schema';

const defaultValues: _SchemaSangreReconstituida = {
    sangreReconstituida: 'Se genera al guardar',
    baja: 'No',
    bolsaGenerada: 'Se genera al guardar',
    volumenPerdido: 0,
    usarFechaMinimaVencimiento: true,
    fechaExtraccion: '',
    fechaCaducidad: '',
    grupoSanguineoFk: 0,
    grupoRhFk: 0,
    madreGrupoSanguineoFk: 0,
    madreGrupoRhFk: 0,
};

export default function SangreReconstituidaPage() {
    const dispatch = useDispatch();
    const [showBagModal, setShowBagModal] = useState(false);
    const [bolsas, setBolsas] = useState<_BolsaReconstitucion[]>([]);
    const grupos = useSelector(
        (state: RootState) =>
            state.administracion.catalogos.grupoSanguineoReducer.response.data.results,
    );
    const gruposRh = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer.response.data.results,
    );
    const methods = useForm<z.input<typeof schemaSangreReconstituida>, unknown, _SchemaSangreReconstituida>({
        resolver: zodResolver(schemaSangreReconstituida),
        defaultValues,
    });
    const usarFechaMinima = methods.watch('usarFechaMinimaVencimiento');

    useEffect(() => {
        const params = { busqueda: '', page: 1, pageSize: 100 };
        dispatch(
            actions.administracion.catalogos.grupoSanguineoActions.getSearchGrupoSanguineo(params),
        );
        dispatch(actions.administracion.catalogos.grupoRHActions.getSearchGrupoRH(params));
    }, [dispatch]);

    const grupoOptions = useMemo(
        () =>
            grupos.map((item) => ({
                label: item.descripcion || item.clave || String(item.grupoSanguineoId),
                value: item.grupoSanguineoId,
            })),
        [grupos],
    );
    const rhOptions = useMemo(
        () =>
            gruposRh.map((item) => ({
                label: item.descripcion || item.clave || String(item.grupoRhId),
                value: item.grupoRhId,
            })),
        [gruposRh],
    );
    const bolsaColumns = useMemo(
        () => getBolsaColumns((id) => setBolsas((items) => items.filter((item) => item.id !== id))),
        [],
    );

    const save = (_data: _SchemaSangreReconstituida) => {
        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: 'Captura lista. Pendiente integración con API.',
                type: 'info',
            }),
        );
    };

    const searchBags = (_filters: _SchemaBuscarBolsas) => {
        dispatch(
            actions.general.setToast({
                id: Date.now(),
                message: 'Búsqueda lista. Pendiente integración con API.',
                type: 'info',
            }),
        );
    };

    return (
        <div className="flex h-full flex-col gap-2 bg-white">
            <Form
                className="flex flex-col gap-2 p-2"
                methods={methods}
                onSubmit={save}>
                <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
                    <FormField
                        component={Input}
                        disabled
                        label="Sangre reconstituida"
                        name="sangreReconstituida"
                    />
                    <FormField component={Input} disabled label="Baja" name="baja" />
                    <FormField
                        component={Input}
                        disabled
                        label="Bolsa generada"
                        name="bolsaGenerada"
                    />
                    <FormField
                        component={Input}
                        label="Volumen perdido"
                        name="volumenPerdido"
                        type="number"
                    />
                </div>

                <div className="grid grid-cols-1 items-end gap-2 md:grid-cols-3">
                    <FormField
                        component={Checkbox}
                        label="Usar fecha mínima en vencimiento"
                        name="usarFechaMinimaVencimiento"
                    />
                    <FormField
                        component={Input}
                        label="Fecha de extracción"
                        name="fechaExtraccion"
                        type="date"
                        required
                    />
                    <FormField
                        component={Input}
                        disabled={usarFechaMinima}
                        label="Fecha de caducidad"
                        name="fechaCaducidad"
                        type="date"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                    <fieldset className="rounded-sm border border-base-200 p-2">
                        <Section className="mb-2 h-8" text="Neonato" />
                        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                            <FormField
                                component={SelectConBusqueda}
                                label="Grupo sanguíneo"
                                name="grupoSanguineoFk"
                                options={grupoOptions}
                                required
                            />
                            <FormField
                                component={SelectConBusqueda}
                                label="Grupo RH"
                                name="grupoRhFk"
                                options={rhOptions}
                                required
                            />
                        </div>
                    </fieldset>
                    <fieldset className="rounded-sm border border-base-200 p-2">
                        <Section className="mb-2 h-8" text="Madre" />
                        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                            <FormField
                                component={SelectConBusqueda}
                                label="Grupo sanguíneo"
                                name="madreGrupoSanguineoFk"
                                options={grupoOptions}
                                required
                            />
                            <FormField
                                component={SelectConBusqueda}
                                label="Grupo RH"
                                name="madreGrupoRhFk"
                                options={rhOptions}
                                required
                            />
                        </div>
                    </fieldset>
                </div>

                <div>
                    <Button
                        onClick={() => setShowBagModal(true)}
                        svgName="add"
                        text="Agregar bolsa"
                        type="button"
                        typeButton="outline"
                    />
                </div>

                {
                    bolsas.length > 0 && (
                        <div className="min-h-48">
                            <Text
                                className="mb-2 text-lg font-semibold text-base-700"
                                custom
                                text="Bolsas agregadas"
                            />
                            <Table
                                columns={bolsaColumns}
                                data={bolsas}
                            />
                        </div>
                    )
                }

                <div className="mt-auto flex justify-end gap-3">
                    <Button
                        onClick={() => methods.reset(defaultValues)}
                        text="Cancelar"
                        typeButton="outline"
                    />
                    <Button text="Guardar" type="submit" />
                </div>
            </Form>
            <ModalBuscarBolsas
                isOpen={showBagModal}
                onClose={() => setShowBagModal(false)}
                onSearch={searchBags}
            />
        </div>
    );
}
