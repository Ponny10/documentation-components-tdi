import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { FormField } from 'components/Form/FormField';
import { getColumnsTransfusiones } from './ColumnsTransfusiones';
import { ModalBuscarBolsa } from './ModalBuscarBolsa';
import { TipoSangre, type _TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import ModalConfirmAction from 'src/shared/general/ModalConfirmAction';
import type { _TransfusionesRequest } from 'models/dashboard/solicitud';
import type { AppDispatch, RootState } from 'store/index';
import { getColumnsTransfusionesLocales } from './ColumnsTransfusionesLocales';

const schema = z.object({
    clave: z.string().trim(),
    paciente: z.string().trim(),
    transportista: z.string({ error: 'Campo requerido' }).trim().min(1, 'Campo requerido'),
});

type _FormValues = z.infer<typeof schema>;

type _Props = Pick<_TipoSangre, 'grupoSanguineoFk' | 'grupoRHFk'> & {
    clave?: string;
    isOpen: boolean;
    onClose: () => void;
    onSubmit?: (values: _FormValues) => void;
    paciente?: string;
    readOnly?: boolean;
    solicitudId: number;
    transportista?: string;
    modo?: 'consulta' | 'captura';
};

export const ModalTransfusion = ({
    clave = '',
    grupoRHFk,
    grupoSanguineoFk,
    isOpen,
    onClose,
    onSubmit,
    paciente = '',
    readOnly = false,
    solicitudId,
    transportista = '',
    modo,
}: _Props) => {
    const dispatch = useDispatch<AppDispatch>();
    const transfusiones = useSelector(
        (state: RootState) => state.dashboard.solicitud.transfusiones,
    );
    const [showBuscarBolsa, setShowBuscarBolsa] = useState(false);
    const [showConfirmGuardar, setShowConfirmGuardar] = useState(false);
    const [pendingValues, setPendingValues] = useState<_FormValues | null>(null);
    const methods = useForm<_FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            clave,
            paciente,
            transportista,
        },
    });
    const esCaptura = modo === 'captura';
    const transfusionesLocales = useSelector(
        (state: RootState) => state.dashboard.solicitud.transfusionesLocales,
    );

    const columnsBD = getColumnsTransfusiones((transfusionId) => {
        dispatch(actions.dashboard.solicitud.removeTransfusion(transfusionId));
    }, readOnly);

    const columnsLocales = getColumnsTransfusionesLocales((localId) => {
        dispatch(actions.dashboard.solicitud.removeTransfusionLocal(localId));
    });

    useEffect(() => {
        if (!isOpen) {
            if (esCaptura) dispatch(actions.dashboard.solicitud.clearTransfusionesLocales());
            return;
        }
        if (!esCaptura) dispatch(actions.dashboard.solicitud.getTransfusiones(solicitudId));
    }, [dispatch, esCaptura, isOpen, solicitudId]);

    const handleSubmitGuardar = (values: _FormValues) => {
        setPendingValues(values);
        setShowConfirmGuardar(true);
    };

    const handleGuardarTransfusion = () => {
        if (!pendingValues) return;

        const fuente = esCaptura ? transfusionesLocales : transfusiones;

        const payload: _TransfusionesRequest = {
            solicitudFk: solicitudId,
            transportista: pendingValues.transportista.trim(),
            detalles: fuente
                .filter(
                    (t): t is typeof t & { fragmentacionFk: number } => t.fragmentacionFk !== null,
                )
                .map((t) => ({
                    fragmentacionFk: t.fragmentacionFk,
                    temperatura: t.temperatura ?? 0,
                })),
        };

        dispatch(actions.dashboard.solicitud.guardarTransfusion(payload));

        if (esCaptura) {
            dispatch(actions.dashboard.solicitud.clearTransfusionesLocales());
        }

        onSubmit?.(pendingValues);
        setPendingValues(null);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={920}>
            <Text
                text="Transfusión"
                custom
                className="text-2xl text-base-700 font-semibold text-center"
            />
            <Divider className="mt-2 mb-2" />
            <Form methods={methods} onSubmit={handleSubmitGuardar}>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_2fr_auto] sm:grid-rows-2">
                    <FormField disabled name="clave" component={Input} label="Clave" />
                    <FormField disabled name="paciente" component={Input} label="Paciente" />
                    <FormField
                        disabled={readOnly}
                        name="transportista"
                        component={Input}
                        label="Transportista"
                        className="sm:col-span-2 sm:row-start-2"
                    />
                    <div className="flex items-center justify-center sm:col-start-3 sm:row-start-1 sm:row-span-2">
                        <TipoSangre
                            grupoSanguineoFk={grupoSanguineoFk}
                            grupoRHFk={grupoRHFk}
                            size={112}
                            fontSize={32}
                            borderRadius={4}
                        />
                    </div>
                </div>
                <div className="mt-2 min-h-60 max-h-120 overflow-auto">
                    {esCaptura ? (
                        <Table
                            data={transfusionesLocales}
                            columns={columnsLocales}
                            defaultWidth="140px"
                            maxHeight="16rem"
                        />
                    ) : (
                        <Table
                            data={transfusiones}
                            columns={columnsBD}
                            defaultWidth="140px"
                            maxHeight="16rem"
                        />
                    )}
                </div>
                <div className={`mt-2 flex justify-end gap-2`}>
                    <Button
                        className="text-base-700"
                        text="Cerrar"
                        onClick={onClose}
                        typeButton="tertiary"
                    />
                    {!readOnly && (
                        <>
                            <Button
                                className="text-base-700"
                                text="Agregar"
                                onClick={() => setShowBuscarBolsa(true)}
                                typeButton="secondary"
                            />
                            <Button
                                className="text-base-700"
                                text="Guardar"
                                type="submit"
                                typeButton="primary"
                            />
                        </>
                    )}
                </div>
            </Form>
            <ModalBuscarBolsa
                isOpen={showBuscarBolsa}
                onAgregar={() => setShowBuscarBolsa(false)}
                onClose={() => setShowBuscarBolsa(false)}
                solicitudId={solicitudId}
            />
            <ModalConfirmAction
                isOpen={showConfirmGuardar}
                onClose={() => {
                    setShowConfirmGuardar(false);
                    setPendingValues(null);
                }}
                onConfirm={handleGuardarTransfusion}
                title="Confirmar guardado"
                description="¿Desea guardar la fragmentación de la transfusión?"
                confirmText="Guardar"
                cancelText="Cancelar"
            />
        </Modal>
    );
};
