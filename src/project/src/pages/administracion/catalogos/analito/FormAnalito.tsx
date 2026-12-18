import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { GetReglasInterpretacionesForAnalitoColumns } from '../reglasInterpretaciones/ReglasInterpretacionesForAnalitoColumns';
import { schemaAnalito, type _SchemaAnalito } from './schemaAnalito';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import Form from 'components/Form';
import { Input } from 'components/Input';
import { Table } from 'components/Table';
import type { _FormAnalitoProps } from 'models/administracion/catalogos/analito';
import type { _ReglaInterpretacionRow } from 'models/administracion/catalogos/reglasInterpretaciones';
import type { RootState } from 'store/index';

export const FormAnalito = ({
    onClose,
    catalog,
    showReglasInterpretacionesTable = false,
}: _FormAnalitoProps) => {
    const dispatch = useDispatch();

    const { estudiosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
    );
    const { tipoDatoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDatoReducer,
    );
    const { tipoProcesamientoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoProcesamientoReducer,
    );
    const { unidadMedidas } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedidaReducer,
    );
    const { tipoMetodoInterpretacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoMetodoInterpretacionReducer,
    );
    const { sexoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );
    const { tipoEdadMedidaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoEdadMedidaReducer,
    );
    const { grupoResultadoReferenciasCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoResultadoReferanciasReducer,
    );
    const { response: grupoResultadoReferenciasResponse } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoResultadoReferanciasReducer,
    );
    const { selectedAnalito, analitosOfSelectedEstudio } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
    );

    const reglas = selectedAnalito?.reglas ?? [];

    useEffect(() => {
        if (showReglasInterpretacionesTable && typeof selectedAnalito?.analitosId === 'number') {
            if (selectedAnalito.reglas === undefined) {
                dispatch(
                    actions.administracion.catalogos.estudioActions.getSelectedAnalitoReglas(
                        +selectedAnalito.analitosId,
                    ),
                );
            }
        }
    }, []);

    useEffect(() => {
        if (
            !grupoResultadoReferenciasCombo &&
            grupoResultadoReferenciasResponse.data.results.length === 0
        ) {
            dispatch(
                actions.administracion.catalogos.grupoResultadoReferenciasActions.getSearchGrupoResultadoReferencias(
                    {
                        busqueda: '',
                        page: 1,
                        pageSize: 100,
                    },
                ),
            );
        }
    }, [
        dispatch,
        grupoResultadoReferenciasCombo,
        grupoResultadoReferenciasResponse.data.results.length,
    ]);

    const handleRowChange = (
        rowId: number | string,
        accessor: keyof _ReglaInterpretacionRow,
        value: any,
    ) => {
        dispatch(
            actions.administracion.catalogos.estudioActions.updateReglaInSelectedAnalito({
                reglaId: rowId,
                field: accessor,
                value,
            }),
        );
    };

    const reglasColumns = GetReglasInterpretacionesForAnalitoColumns({
        tipoMetodoOptions:
            tipoMetodoInterpretacionCombo?.data.map(({ descripcion, id }) => ({
                label: descripcion,
                value: id,
            })) ?? [],
        tipoEdadMedidaOptions:
            tipoEdadMedidaCombo?.data.map(({ descripcion, id }) => ({
                label: descripcion,
                value: id,
            })) ?? [],
        sexoOptions:
            sexoCombo?.data.map(({ descripcion, id }) => ({
                label: descripcion,
                value: id,
            })) ?? [],
        onRowChange: handleRowChange,
        onRowAction: (row) => {
            dispatch(
                actions.administracion.catalogos.estudioActions.removeReglaFromSelectedAnalito({
                    id: row.id,
                    reglaInterpretacionesId: row.reglaInterpretacionesId,
                }),
            );
        },
    });

    const methods = useForm({
        resolver: zodResolver(schemaAnalito),
        defaultValues: {
            activo: catalog?.activo ?? false,
            cantidadDecimal: catalog?.cantidadDecimal ?? selectedAnalito?.cantidadDecimal ?? 0,
            clave: catalog?.clave ?? selectedAnalito?.clave ?? '',
            claveCPIM: catalog?.claveCPIM ?? selectedAnalito?.claveCPIM ?? '',
            claveLOINC: catalog?.claveLOINC ?? selectedAnalito?.claveLOINC ?? '',
            descripcion: catalog?.descripcion ?? selectedAnalito?.descripcion ?? '',
            estudioFk: catalog?.estudioFk ?? selectedAnalito?.estudioFk ?? undefined,
            grupoResultadoReferenciasFk:
                catalog?.grupoResultadoReferenciasFk ??
                selectedAnalito?.grupoResultadoReferenciasFk ??
                undefined,
            noVersion: catalog?.noVersion ?? selectedAnalito?.noVersion ?? undefined,
            tipoDatoFk: catalog?.tipoDatoFk ?? selectedAnalito?.tipoDatoFk ?? undefined,
            tipoProcesamientoFk:
                catalog?.tipoProcesamientoFk ?? selectedAnalito?.tipoProcesamientoFk ?? undefined,
            unidadMedidaFk: catalog?.unidadMedidaFk ?? selectedAnalito?.unidadMedidaFk ?? undefined,
        },
    });

    const onSubmit = (data: _SchemaAnalito) => {
        if (showReglasInterpretacionesTable) {
            const isNewAnalito = typeof selectedAnalito?.analitosId === 'string'; // Si el ID es string, es un nuevo analito que aún no tiene un ID numérico asignado por el backend

            if (
                isNewAnalito &&
                !analitosOfSelectedEstudio.some((a) => a.analitosId === selectedAnalito?.analitosId)
            ) {
                dispatch(
                    actions.administracion.catalogos.estudioActions.addEstudioAnalito({
                        ...data,
                        estudioFk: selectedAnalito?.estudioFk,
                        reglas,
                        analitosId: selectedAnalito.analitosId,
                        cantidadDecimal: selectedAnalito.cantidadDecimal ?? 0,
                        grupoResultadoReferenciasFk:
                            selectedAnalito.grupoResultadoReferenciasFk ?? 0,
                        noVersion: selectedAnalito.noVersion ?? 0,
                    }),
                );
            } else {
                dispatch(
                    actions.administracion.catalogos.estudioActions.updateEstudioAnalito({
                        ...data,
                        estudioFk: selectedAnalito?.estudioFk,
                        reglas,
                        analitosId: selectedAnalito?.analitosId,
                    }),
                );
            }
            onClose();
            dispatch(actions.administracion.catalogos.estudioActions.selectAnalito(null));
            return;
        }

        if (catalog) {
            dispatch(
                actions.administracion.catalogos.analitoActions.updateAnalito({
                    catalogItemId: catalog.analitosId,
                    ...data,
                }),
            );
            onClose();
        } else {
            dispatch(actions.administracion.catalogos.analitoActions.addAnalito(data));
            onClose();
        }
    };

    return (
        <Form
            methods={methods}
            onSubmit={(data: _SchemaAnalito) => onSubmit(data)}
            className="w-full h-full overflow-x-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-2 mt-0">
                <FormField
                    component={Input}
                    name="clave"
                    label="Clave"
                    placeholder="Clave analito"
                />
                <FormField
                    component={Input}
                    name="claveCPIM"
                    label="ClaveCPIM"
                    placeholder="Clave CPIM"
                />
                <FormField
                    component={Input}
                    name="claveLOINC"
                    label="Clave LOINC"
                    placeholder="Clave LOINC"
                />
                <FormField
                    component={SelectConBusqueda}
                    name="tipoDatoFk"
                    label="Tipo dato"
                    options={
                        tipoDatoCombo
                            ? tipoDatoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />
                <FormField
                    className="col-span-2"
                    component={Input}
                    name="descripcion"
                    label="Descripción"
                    placeholder="Descripción"
                />
                <FormField
                    component={Input}
                    name="cantidadDecimal"
                    label="Cantidad decimal"
                    placeholder="Cantidad decimal"
                    type="number"
                />
                <FormField
                    component={SelectConBusqueda}
                    name="tipoProcesamientoFk"
                    label="Tipo procesamiento"
                    options={
                        tipoProcesamientoCombo
                            ? tipoProcesamientoCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />
                <FormField
                    component={SelectConBusqueda}
                    name="unidadMedidaFk"
                    label="Unidad de medida"
                    options={
                        unidadMedidas
                            ? unidadMedidas.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : []
                    }
                />
                {!showReglasInterpretacionesTable && (
                    <FormField
                        className="col-span-2"
                        component={SelectConBusqueda}
                        name="estudioFk"
                        label="Estudio"
                        options={
                            estudiosCombo
                                ? estudiosCombo.data.map(({ descripcion, id }) => ({
                                      label: descripcion,
                                      value: id,
                                  }))
                                : []
                        }
                    />
                )}

                <FormField
                    component={SelectConBusqueda}
                    name="grupoResultadoReferenciasFk"
                    label="Grupo resultado referencia"
                    options={
                        grupoResultadoReferenciasCombo
                            ? grupoResultadoReferenciasCombo.data.map(({ descripcion, id }) => ({
                                  label: descripcion,
                                  value: id,
                              }))
                            : grupoResultadoReferenciasResponse
                              ? grupoResultadoReferenciasResponse.data.results.map(
                                    ({ descripcion, grupoResultadoReferenciasId }) => ({
                                        label: descripcion ?? '',
                                        value: grupoResultadoReferenciasId,
                                    }),
                                )
                              : []
                    }
                />
                <div className="flex gap-6">
                    <FormField component={Checkbox} name="activo" label="Activo" />
                </div>
            </div>
            {showReglasInterpretacionesTable && (
                <Table
                    columns={reglasColumns}
                    customOrder={reglasColumns.map((_, i) => i)}
                    data={reglas}
                    handleDrop={function (): void {}}
                    handleManagerDragOver={() => {}}
                    handleManagerDragStart={() => {}}
                    onAddRow={() =>
                        dispatch(
                            actions.administracion.catalogos.estudioActions.addReglaLocalToSelectedAnalito(),
                        )
                    }
                />
            )}

            <div className="flex justify-end self-end">
                <Button
                    text={showReglasInterpretacionesTable ? 'Guardar' : 'Guardar'}
                    type="submit"
                    className="min-w-28"
                />
            </div>
        </Form>
    );
};
