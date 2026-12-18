import { useEffect, useRef, useState } from 'react';

import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import { Skeleton } from 'components/Skeleton';
import { Text } from 'components/Text';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import { type AgregarBolsaFormValues, agregarBolsaSchema } from './agregarBolsaSchema';
import { useCompatibilidadBolsa } from 'src/utils/hooks/bancoDeSangre/useCompatibilidadBolsa';
import { useLoading } from 'src/utils/hooks/useLoading';
import Button from 'components/Button';
import CheckBadge from './CheckBadge';
import Form from 'components/Form';
import Modal from 'components/Modal';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';

type ModalAgregarBolsaProps = {
    showModal: boolean;
    onClosedModal: () => void;
    onAceptar: (fragmentacionId: number) => Promise<boolean>;
    paciente: {
        pacienteFk: number;
        grupoSanguineoFk: GrupoSanguineo | undefined;
        grupoRHFk: GrupoRH | undefined;
    };
};

const FOLIOS_INICIALES = { folioBolsa: '', folioProducto: '', intento: 0 };

const ModalAgregarBolsa = ({
    showModal,
    onClosedModal,
    onAceptar,
    paciente,
}: ModalAgregarBolsaProps) => {
    const dispatch = useDispatch();

    const methods = useForm<AgregarBolsaFormValues>({
        resolver: zodResolver(agregarBolsaSchema),
        mode: 'onChange',
        defaultValues: {
            folioBolsa: '',
            folioProducto: '',
            fechaCaducidad: '',
        },
    });

    const { getValues, setValue, formState, reset } = methods;

    const [folios, setFolios] = useState(FOLIOS_INICIALES);

    const {
        data: compatibilidad,
        loading,
        error,
    } = useCompatibilidadBolsa(folios.folioBolsa, folios.folioProducto, paciente, folios.intento);

    const folioBolsaRef = useRef<HTMLInputElement>(null);

    const [aceptando, runAceptar] = useLoading();

    useEffect(() => {
        if (compatibilidad?.bolsaAnalizada?.fechaCaducidad) {
            setValue(
                'fechaCaducidad',
                formatDateDdMmYyyy(compatibilidad.bolsaAnalizada.fechaCaducidad),
                {
                    shouldValidate: true,
                    shouldDirty: true,
                },
            );
        }
    }, [compatibilidad?.bolsaAnalizada?.fechaCaducidad, setValue]);

    useEffect(() => {
        if (error) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: error,
                    type: 'error',
                }),
            );
        }
    }, [error, dispatch]);

    useEffect(() => {
        if (!showModal) return;
        const timeout = setTimeout(() => folioBolsaRef.current?.focus(), 100);
        return () => clearTimeout(timeout);
    }, [showModal]);

    const buscar = () => {
        const [folioBolsa, folioProducto] = getValues(['folioBolsa', 'folioProducto']);
        setFolios((prev) => ({ folioBolsa, folioProducto, intento: prev.intento + 1 }));
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            buscar();
        } else if (e.key === 'Tab') {
            // sin preventDefault, el foco avanza normal
            buscar();
        }
    };

    const handleAceptarClick = async () => {
        if (!compatibilidad?.bolsaAnalizada) return;
        const { fragmentacionFk } = compatibilidad.bolsaAnalizada;

        const agregada = await runAceptar(() => onAceptar(fragmentacionFk));
        if (!agregada) return;

        reset();
        setFolios(FOLIOS_INICIALES);
        onClosedModal();
    };
    return (
        <Modal isOpen={showModal} onClose={onClosedModal} sizeWidthModal={460}>
            <Text custom className="text-center text-base-700 font-medium text-2xl">
                Agregar Bolsa
            </Text>
            <Divider className="mt-2 mb-2" />

            <Form<AgregarBolsaFormValues> methods={methods} onSubmit={() => {}}>
                <div className="gap-2" onKeyDown={handleKeyDown}>
                    <FormField
                        component={Input}
                        ref={folioBolsaRef}
                        name="folioBolsa"
                        label="Folio de la bolsa"
                        placeholder="20202020202"
                    />
                    <FormField
                        component={Input}
                        name="folioProducto"
                        label="Producto"
                        placeholder="Bolsa de sangre"
                    />
                    <FormField
                        component={Input}
                        name="fechaCaducidad"
                        label="Fecha caducidad"
                        type="date"
                        disabled
                    />
                </div>
                <div className="w-full flex items-center justify-center gap-2">
                    {loading ? (
                        <div
                            role="status"
                            aria-busy="true"
                            aria-label="Validando bolsa"
                            className="flex items-center gap-2">
                            <Skeleton className="h-28 w-28" />
                            <Skeleton variant="circle" className="h-8 w-8" />
                        </div>
                    ) : (
                        <>
                            <TipoSangre
                                grupoRHFk={compatibilidad?.bolsaAnalizada?.grupoRHFk ?? undefined}
                                grupoSanguineoFk={
                                    compatibilidad?.bolsaAnalizada?.grupoSanguineoFk ?? undefined
                                }
                                padding={50}
                                fontSize={36}
                                borderRadius={6}
                            />
                            <CheckBadge isValid={!!compatibilidad?.estaDisponible} />
                        </>
                    )}
                </div>
                <div className="w-full flex items-center justify-center gap-2">
                    <Button
                        className="text-base-700 text-sm"
                        type="submit"
                        text="Aceptar"
                        loading={aceptando}
                        disabled={!formState.isValid || loading || !compatibilidad?.estaDisponible}
                        onClick={handleAceptarClick}
                    />
                </div>
            </Form>
            <div className="flex justify-center "></div>
        </Modal>
    );
};

export default ModalAgregarBolsa;
