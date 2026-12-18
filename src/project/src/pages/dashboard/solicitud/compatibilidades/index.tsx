import { useEffect, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';

import { useForm } from 'react-hook-form';

import { defaultFormValues, defaultOrderColumnsCompatibilidades } from './constants';
import { GetCrearCompatibilidadesColumns } from './GetCompatibilidadesColumns';
import { useCompatibilidadesSolicitud } from './hooks/useCompatibilidadesSolicitud';
import { useFragmentacionForm } from './hooks/useFragmentacionForm';
import { usePacienteSolicitud } from './hooks/usePacienteSolicitud'; // ajusta si tu firma es distinta
import Button from 'components/Button';
import CheckBadge from 'pages/bancoDeSangre/reservaciones/CheckBadge';
import DatosFragmentacion from './components/DatosFragmentacion';
import DatosPaciente from './components/DatosPaciente';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import Modal from 'components/Modal';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _SolicitudRow, CompatibilidadFormValues } from 'models/dashboard/solicitud';
import { SkeletonTable } from 'components/Skeleton';

type ModalCompatibilidadesProps = {
    isOpen: boolean;
    onClose: () => void;
    solicitud: _SolicitudRow | null;
};

const ModalCompatibilidades = ({ isOpen, onClose, solicitud }: ModalCompatibilidadesProps) => {
    const dispatch = useDispatch();
    const impresionesEnProceso = useSelector(
        (state: RootState) => state.dashboard.solicitud.impresionesEnProceso,
    );
    const componenteRef = useRef<HTMLInputElement>(null);
    const folioRef = useRef<HTMLInputElement>(null);

    const methods = useForm<CompatibilidadFormValues>({
        mode: 'onChange',
        defaultValues: defaultFormValues,
    });
    const { reset, formState } = methods;

    const paciente = usePacienteSolicitud(isOpen, solicitud?.pacienteId, methods);
    const {
        componentes,
        validacion,
        sangre,
        folioConsultado,
        componenteFk,
        validacionRespondida,
        validacionError,
        handleFolioKeyDown,
        limpiar,
    } = useFragmentacionForm(methods, solicitud?.solicitudId, componenteRef);
    const {
        compatibilidades,
        compatibilidadesBD,
        hayNuevas,
        cargando,
        agregando,
        guardando,
        agregar,
        guardar,
    } = useCompatibilidadesSolicitud(isOpen, solicitud?.solicitudId);

    useEffect(() => {
        if (!isOpen) {
            reset();
            limpiar();
        }
    }, [isOpen, reset, limpiar]);

    useEffect(() => {
        if (!isOpen) return;
        const timeout = setTimeout(() => folioRef.current?.focus(), 100);
        return () => clearTimeout(timeout);
    }, [isOpen]);

    const columns = useMemo(
        () =>
            GetCrearCompatibilidadesColumns({
                orderColumns: defaultOrderColumnsCompatibilidades,
                compatibilidadesBD,
                imprimirCompatibilidad: (id) =>
                    dispatch(actions.dashboard.solicitud.imprimirEtiquetasCompatibilidad(id)),
                imprimirCruzada: (id) =>
                    dispatch(actions.dashboard.solicitud.imprimirEtiquetasCruzada(id)),
                impresionesEnProceso,
            }),
        [dispatch, impresionesEnProceso, compatibilidadesBD],
    );

    const skeletonColumnWidths = useMemo(() => columns.map((column) => column.width), [columns]);

    const handleAceptarClick = async () => {
        if (!validacion || !folioConsultado || !componenteFk) return;

        const agregada = await agregar(
            folioConsultado,
            componenteFk,
            validacion.bolsa.fragmentacionFk,
        );

        if (agregada) {
            limpiar();
            folioRef.current?.focus();
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={guardando ? () => undefined : onClose}
            sizeWidthModal={1200}
            sizeHeightModal={600}>
            <Text className="text-center text-base-700 font-medium text-xl" custom>
                Compatibilidades
            </Text>
            <Divider className="mt-3 mb-3" />

            <div className="flex-1 flex flex-col min-h-0">
                <div className="overflow-y-auto shrink-0">
                    <Form<CompatibilidadFormValues> methods={methods} onSubmit={() => {}}>
                        <div className="relative flex items-stretch gap-x-5">
                            <DatosPaciente paciente={paciente} />

                            <div className="w-px self-stretch bg-base-200" />

                            <DatosFragmentacion
                                componentes={componentes}
                                sangre={sangre}
                                onFolioKeyDown={handleFolioKeyDown}
                                componenteRef={componenteRef}
                                folioRef={folioRef}
                            />
                        </div>
                    </Form>

                    <div className="flex flex-col items-center gap-2 my-2">
                        {validacionRespondida && (
                            <div className="flex flex-col items-center gap-1">
                                <CheckBadge isValid={validacion?.bolsa.esCompatible ?? false} />
                                {validacionError && (
                                    <Text custom className="text-center text-xs text-red-600 w-90">
                                        {validacionError}
                                    </Text>
                                )}
                            </div>
                        )}
                        <Button
                            type="button"
                            text="Aceptar"
                            size="md"
                            disabled={
                                guardando || !formState.isValid || !validacion?.bolsa.esCompatible
                            }
                            loading={agregando}
                            onClick={handleAceptarClick}
                            typeButton="secondary"
                        />
                    </div>
                </div>

                <div className="flex-1 min-h-0 overflow-auto">
                    {cargando ? (
                        <SkeletonTable
                            rows={3}
                            columnWidths={skeletonColumnWidths}
                            defaultWidth="170px"
                        />
                    ) : (
                        <Table columns={columns} data={compatibilidades} />
                    )}
                </div>

                <div className="flex justify-end pt-2 shrink-0">
                    <Button
                        text="Guardar"
                        size="md"
                        disabled={!hayNuevas || agregando}
                        loading={guardando}
                        onClick={guardar}
                        typeButton="primary"
                    />
                </div>
            </div>
        </Modal>
    );
};

export default ModalCompatibilidades;
