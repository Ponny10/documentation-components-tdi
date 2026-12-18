import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';

import { actions } from 'store/slices';
import { egresoExternoSchema, type _EgresoExternoSchema } from './schema';
import { egresosExternosBolsaColumns } from './EgresosExternosBolsaColumns';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { ModalBuscarBolsasEgresoExterno } from './ModalBuscarBolsasEgresoExterno';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { TextArea } from 'components/TextArea';
import { useDispatch, useSelector } from 'react-redux';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import Form from 'components/Form';
import type { _EgresoExternoRequest } from 'models/bancoDeSangre/egresosExternos';
import type { RootState } from 'store/index';

interface FormEgresoExternoProps {
    onCancel: () => void;
}

const FormEgresoExterno = ({ onCancel }: FormEgresoExternoProps) => {
    const [showBolsaModal, setShowBolsaModal] = useState(false);
    const dispatch = useDispatch();
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );
    const { tipoEnvioCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoEnvioReducer,
    );
    const { tipoTransporteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoTransporteReducer,
    );
    const { unidadMedica } = useSelector((state: RootState) => state.auth.log);
    const createSuccess = useSelector(
        (state: RootState) => state.bancoDeSangre.egresosExternos.createSuccess,
    );
    const { selectedBags } = useSelector(
        (state: RootState) => state.bancoDeSangre.egresosExternos.bolsas,
    );
    const canSave =
        selectedBags.length > 0 &&
        selectedBags.every(
            ({ temperatura }) =>
                typeof temperatura === 'number' && Number.isFinite(temperatura) && temperatura >= 0,
        );
    const methods = useForm<_EgresoExternoSchema>({
        defaultValues: {
            bolsa: '',
            unidadMedicaDestinoFk: 0,
            tipoEnvioFk: 0,
            tipoTransporteFk: 0,
            transporteNombre: '',
            motivo: '',
            transporteComentario: '',
            publico: false,
        },
        resolver: zodResolver(egresoExternoSchema),
    });
    const bolsaColumns = egresosExternosBolsaColumns({
        onTemperatureChange: (id, temperatura) =>
            dispatch(
                actions.bancoDeSangre.egresosExternos.updateSelectedBagTemperature({
                    id,
                    temperatura,
                }),
            ),
        onRemove: (id) => {
            dispatch(actions.bancoDeSangre.egresosExternos.removeSelectedBag(id));
            methods.setValue(
                'bolsa',
                selectedBags
                    .filter((bag) => (bag.fragmentacionId ?? bag.referenciaId) !== id)
                    .map((bag) => bag.bolsaClave ?? bag.clave ?? '')
                    .filter(Boolean)
                    .join(', '),
                { shouldValidate: true },
            );
        },
    });

    useEffect(() => {
        if (!createSuccess) return;
        dispatch(actions.bancoDeSangre.egresosExternos.setCreateSuccess(false));
        dispatch(actions.bancoDeSangre.egresosExternos.clearSelectedBags());
        onCancel();
    }, [createSuccess, dispatch, onCancel]);

    useEffect(() => {
        return () => {
            dispatch(actions.bancoDeSangre.egresosExternos.clearSelectedBags());
        };
    }, [dispatch]);

    const submit = (values: _EgresoExternoSchema) => {
        const unidadMedicaOrigenFk =
            unidadMedicaCombo?.data.find(({ descripcion }) =>
                descripcion.startsWith(unidadMedica.clave),
            )?.id ?? 0;
        const detalles = selectedBags.flatMap((bag) => {
            const fragmentacionFk = bag.fragmentacionId ?? bag.referenciaId;
            if (!fragmentacionFk || bag.temperatura === '') return [];
            return [{ fragmentacionFk, temperatura: bag.temperatura }];
        });

        if (!unidadMedicaOrigenFk || selectedBags.length !== detalles.length) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: !unidadMedicaOrigenFk
                        ? 'No fue posible identificar la unidad médica origen.'
                        : 'Seleccione bolsas y capture la temperatura de cada una.',
                    type: 'warning',
                }),
            );
            return;
        }

        const request: _EgresoExternoRequest = {
            unidadMedicaOrigenFk,
            unidadMedicaDestinoFk: values.unidadMedicaDestinoFk,
            tipoEnvioFk: values.tipoEnvioFk,
            tipoTransporteFk: values.tipoTransporteFk,
            pacienteFk: null,
            transporteComentario: values.transporteComentario ?? '',
            transporteNombre: values.transporteNombre.trim(),
            motivo: values.motivo.trim(),
            publico: values.publico,
            detalles,
        };

        dispatch(actions.bancoDeSangre.egresosExternos.createEgresoExterno(request));
    };

    return (
        <Form methods={methods} onSubmit={submit}>
            <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-row items-center gap-2">
                    <FormField className="flex-1" component={Input} label="Bolsa" name="bolsa" />
                    <Svg
                        className="text-base-700 cursor-pointer"
                        name="search"
                        tooltip="Buscar bolsa"
                        onClick={() => setShowBolsaModal(true)}
                    />
                </div>
                <FormField
                    component={SelectConBusqueda}
                    label="Unidad médica destino"
                    name="unidadMedicaDestinoFk"
                    options={
                        unidadMedicaCombo?.data.map(({ descripcion, id }) => ({
                            label: descripcion,
                            value: id,
                        })) ?? []
                    }
                />
                <FormField
                    component={SelectConBusqueda}
                    label="Tipo de envío"
                    name="tipoEnvioFk"
                    options={
                        tipoEnvioCombo?.data.map(({ descripcion, id }) => ({
                            label: descripcion,
                            value: id,
                        })) ?? []
                    }
                />
                <FormField
                    component={SelectConBusqueda}
                    label="Tipo de transporte"
                    name="tipoTransporteFk"
                    options={
                        tipoTransporteCombo?.data.map(({ descripcion, id }) => ({
                            label: descripcion,
                            value: id,
                        })) ?? []
                    }
                />
                <FormField component={Input} label="Nombre transportista" name="transporteNombre" />
                <FormField component={Input} label="Motivo" name="motivo" />
                <FormField component={Checkbox} label="Público" name="publico" />
                <FormField
                    className="col-span-3"
                    component={TextArea}
                    label="Comentario"
                    name="transporteComentario"
                    rows={3}
                />
                {selectedBags.length > 0 && (
                    <div className="col-span-3 rounded-sm border border-base-200">
                        <Table
                            columns={bolsaColumns}
                            data={selectedBags}
                            getRowKey={(bag) =>
                                bag.fragmentacionId ?? bag.referenciaId ?? bag.clave ?? ''
                            }
                        />
                    </div>
                )}
            </div>
            <ModalBuscarBolsasEgresoExterno
                isOpen={showBolsaModal}
                onClose={() => setShowBolsaModal(false)}
                onAdd={(bags) => {
                    dispatch(actions.bancoDeSangre.egresosExternos.setSelectedBags(bags));
                    methods.setValue(
                        'bolsa',
                        bags
                            .map((bag) => bag.bolsaClave ?? bag.clave ?? '')
                            .filter(Boolean)
                            .join(', '),
                        { shouldValidate: true },
                    );
                    setShowBolsaModal(false);
                }}
            />
            <div className="flex justify-end gap-2">
                <Button text="Cancelar" onClick={onCancel} typeButton="tertiary" />
                <Button disabled={!canSave} text="Guardar" type="submit" typeButton="primary" />
            </div>
        </Form>
    );
};

export default FormEgresoExterno;
