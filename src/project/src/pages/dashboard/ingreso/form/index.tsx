import { useEffect, useState, useRef } from 'react';

import {
    useForm,
    useWatch,
    type DefaultValues,
    type Resolver,
    type UseFormGetValues,
    type UseFormReset,
} from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { zodResolver } from '@hookform/resolvers/zod';
import { parseISO } from 'date-fns';

import { actions } from 'store/slices';
import { FormPaciente } from 'pages/dashboard/ingreso/form/FormPaciente';
import { FormPredonador } from 'pages/dashboard/ingreso/form/FormPredonador';
import { makeSchemaIngreso } from './schemaIngreso';
import { resolveEndpointVersion } from 'utils/apiEndpoints';
import { ModalPredonador } from 'pages/dashboard/ingreso/form/ModalPredonador';
import { useTabParams } from 'src/utils/hooks/useTabParams';
import Button from 'components/Button';
import Form from 'components/Form';
import { Steps } from 'components/Steps';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type {
    _DonadorResponseAPI,
    _IngresoRequest,
    _IngresoResponse,
    _SchemaIngreso,
} from 'models/dashboard/ingreso/FormIngreso';
import type { _HistoriaClinicaParams } from 'models/historiaClinica';
import type { _StepItem } from 'models/components/steps';
import type { AppDispatch, RootState } from 'store/index';
import { useSearchPaciente } from 'src/utils/hooks/useSearchPaciente';
import { ModalSearchPacienteGeneral } from 'src/shared/general/ModalSearchPacienteGeneral';

type _Params = {
    idIngreso: number;
};

const INITIAL_VALUES: DefaultValues<_SchemaIngreso> = {
    ingreso: {},
    donador: { tipoDerechoHabienteFk: 1 },
    paciente: undefined,
};

const toDate = (value?: string | Date | null) => {
    if (!value) return undefined;
    return value instanceof Date ? value : parseISO(value);
};

const useHydrateDonador = (
    donadorSelect: _DonadorResponseAPI,
    ingreso: _IngresoResponse,
    getValues: UseFormGetValues<_SchemaIngreso>,
    reset: UseFormReset<_SchemaIngreso>,
) => {
    useEffect(() => {
        if (!donadorSelect.donadorId) return;
        const currentValues = getValues();
        reset({
            ...currentValues,
            donador: {
                ...donadorSelect,
                fechaNacimiento: toDate(donadorSelect.fechaNacimiento),
            },
            ingreso: {
                ...currentValues.ingreso,
                ingresoId: ingreso.data.ingresoId,
                parentescoFk: ingreso.data.parentescoFk ?? null,
                tipoDonacionFk: ingreso.data.tipoDonacionFk,
                tipoExtraccionFk: ingreso.data.tipoExtraccionFk,
                tipoUsoTerapeuticoFk: ingreso.data.tipoUsoTerapeuticoFk,
            },
        });
    }, [donadorSelect, getValues, ingreso, reset]);
};

const CONTEXT_ID = 'ingreso';

export const FormIngreso = () => {
    const params = useTabParams<_Params>('inicio/editarIngreso');

    const {
        donadorSelect,
        showModalSearchPredonante,
        ingreso: ingresoState,
    } = useSelector((state: RootState) => state.dashboard.ingreso.formIngreso);
    const [currentStep, setCurrentStep] = useState(1);
    const [completedSteps, setCompletedSteps] = useState<number[]>([]);
    const isSubmittingRef = useRef(false);

    const dispatch = useDispatch<AppDispatch>();

    const firmasState = useSelector((state: RootState) => state.firmas);
    const loadingSubmit = useSelector(
        (state: RootState) => state.dashboard.ingreso.formIngreso.loadingSubmit,
    );
    const { tipoDonacionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDonacionReducer,
    );

    const {
        showModal: showModalSearchPaciente,
        pacienteSelected,
        setShowModal: setShowModalSearchPaciente,
        setPacienteSelected,
        reset: resetSearchPaciente,
    } = useSearchPaciente(CONTEXT_ID);

    useEffect(() => {
        if (!pacienteSelected) return;
        dispatch(actions.dashboard.ingreso.formIngreso.setPaciente(pacienteSelected));
        setPacienteSelected(null);
    }, [pacienteSelected, dispatch, setPacienteSelected]);

    useEffect(() => {
        return () => {
            dispatch(actions.dashboard.ingreso.formIngreso.resetDonadorSelect());
            dispatch(actions.dashboard.ingreso.formIngreso.resetPacienteSelect());
            dispatch(actions.dashboard.ingreso.formIngreso.setShowModalSearchPredonante(false));
            dispatch(actions.searchPaciente.resetContext({ contextId: CONTEXT_ID }));
            dispatch(actions.firmas.resetFirmas());
        };
    }, [dispatch]);

    useEffect(() => {
        dispatch(actions.firmas.resetFirmas());

        if (params?.idIngreso) {
            dispatch(actions.dashboard.ingreso.formIngreso.getIngresoById(params.idIngreso));
        }
        return () => {
            dispatch(actions.dashboard.ingreso.formIngreso.resetIngreso());
        };
    }, [params?.idIngreso, dispatch]);

    useEffect(() => {
        if (isSubmittingRef.current) return;

        if ((params?.idIngreso || donadorSelect?.nombre !== '') && currentStep !== 3) {
            dispatch(actions.dashboard.ingreso.formIngreso.setShowModalSearchPredonante(false));
        } else {
            if (currentStep === 1) {
                dispatch(actions.dashboard.ingreso.formIngreso.setShowModalSearchPredonante(true));
            }
        }
    }, [params?.idIngreso, donadorSelect?.nombre, currentStep, dispatch]);

    const isEditing = Boolean(params?.idIngreso);
    const version = resolveEndpointVersion('ingresoCreation', isEditing ? 'update' : 'create');
    const mostrarAfiliacion = version === undefined;
    const schemaIngreso = makeSchemaIngreso(tipoDonacionCombo?.data ?? [], isEditing, version);

    const methods = useForm<_SchemaIngreso, unknown, _IngresoRequest>({
        // El formulario usa valores tipados y Zod devuelve el payload de la versión activa.
        resolver: zodResolver(schemaIngreso) as unknown as Resolver<
            _SchemaIngreso,
            unknown,
            _IngresoRequest
        >,
        mode: 'onChange',
        reValidateMode: 'onChange',
        defaultValues: INITIAL_VALUES,
    });
    const {
        trigger,
        control,
        getValues,
        reset,
        setValue,
        clearErrors,
        formState: { errors },
    } = methods;

    useEffect(() => {
        reset(INITIAL_VALUES);
    }, [params?.idIngreso, reset]);

    useHydrateDonador(donadorSelect, ingresoState, getValues, reset);

    const tipoDonacion = useWatch({ control, name: 'ingreso.tipoDonacionFk' });

    useEffect(() => {
        if (tipoDonacion === 1 || tipoDonacion === 4) {
            setValue('paciente', undefined);
            clearErrors('paciente');
        }
    }, [tipoDonacion, setValue, clearErrors]);

    const selectedDonacion = tipoDonacionCombo?.data.find((t) => t.id === tipoDonacion);
    const valueDonacion = selectedDonacion?.descripcion.toLowerCase();

    const requiereDosPasos = tipoDonacion === 2 || tipoDonacion === 3;
    const finalizaEnUnPaso = tipoDonacion === 1 || tipoDonacion === 4;

    const mostrarAtras = currentStep === 2;
    const mostrarSiguiente = currentStep === 1 && requiereDosPasos;
    const mostrarFinalizar = currentStep === 2 || (currentStep === 1 && finalizaEnUnPaso);

    const stepItems: _StepItem[] = [
        {
            number: 1,
            label: 'Pre donante',
            completed: currentStep > 1,
            current: currentStep === 1,
            iconName: 'donador',
        },
    ];

    if (valueDonacion && ['dirigida', 'familiar'].includes(valueDonacion)) {
        stepItems.push({
            number: 2,
            label: 'Paciente',
            completed: currentStep > 2,
            current: currentStep === 2,
            iconName: 'person',
        });
    }

    const validateStep = async (step: number) => {
        if (step === 1) {
            return await trigger(
                ['donador', 'ingreso.tipoExtraccionFk', 'ingreso.tipoDonacionFk'],
                { shouldFocus: true },
            );
        }

        if (step === 2) {
            return await trigger('paciente');
        }
    };

    const nextStep = async () => {
        const valido = await validateStep(currentStep);
        if (valido) {
            if (!completedSteps.includes(currentStep)) {
                setCompletedSteps([...completedSteps, currentStep]);
            }
            setCurrentStep((currentStep) => currentStep + 1);
        }
    };

    const goToStep = (step: number) =>
        (completedSteps.includes(step) || step < currentStep) && setCurrentStep(step);

    const onSubmit = (data: _IngresoRequest) => {
        isSubmittingRef.current = true;

        dispatch(
            actions.dashboard.ingreso.formIngreso.setIngreso({
                ...data,
                ingreso: {
                    ...data.ingreso,
                    ingresoId: params?.idIngreso ?? data.ingreso.ingresoId,
                    parentescoFk: data.ingreso.parentescoFk ?? null,
                },
            }),
        );

        if (params?.idIngreso) {
            dispatch(
                actions.firmas.guardarFirmas({
                    firmasState,
                    ingresoFk: params.idIngreso,
                    tipo: 'ingreso',
                }),
            );
        }
    };

    const handlerHistoriaCliica = () => {
        const historiaParams: _HistoriaClinicaParams = {
            codigoPostal: donadorSelect.codigoPostal,
            domicilio: `${donadorSelect.calle}${donadorSelect.calle ? ', ' : ''}${donadorSelect.municipio}${donadorSelect.municipio ? ', ' : ''}${donadorSelect.estado}`,
            ingresoId: params!.idIngreso,
            escolaridad: donadorSelect.escolaridad ?? null,
            estadoCivil: donadorSelect.estadoCivil,
            fecha: donadorSelect.fechaCreo,
            fechaNacimiento: donadorSelect.fechaNacimiento,
            fullNamePredonador: `${donadorSelect.nombre} ${donadorSelect.apPaterno} ${donadorSelect.apMaterno}`,
            hora:
                donadorSelect.fechaCreo?.toLocaleTimeString('es-MX', {
                    hour: '2-digit',
                    minute: '2-digit',
                }) || '',
            ocupacion: donadorSelect.ocupacion,
        };

        dispatch(
            actions.dashboard.tabs.addTab({
                label: 'Historia clínica',
                path: 'inicio/historiaClinica',
                params: historiaParams,
            }),
        );
    };

    const modificationDate = ingresoState.fechaModifico ?? ingresoState.data.fechaModifico;
    const formattedModificationDate = modificationDate
        ? new Date(modificationDate).toLocaleString('es-MX')
        : 'Sin registro';

    return (
        <div className="relative flex h-full min-h-0 bg-white">
            <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex flex-row justify-between items-center">
                    <Steps steps={stepItems} nextStep={goToStep} />
                    {params?.idIngreso && (
                        <div
                            className="flex flex-row items-center gap-2 hover:bg-base-100 hover:rounded-full p-3"
                            onClick={handlerHistoriaCliica}>
                            <Svg
                                className="text-base-700 cursor-pointer hover:text-base-500"
                                name="archive"
                                size={20}
                            />
                            <Text
                                className="text-sm text-base-700 cursor-pointer"
                                custom
                                text="Historia clínica"
                            />
                        </div>
                    )}
                </div>
                <div className="flex justify-end px-2 pb-1">
                    <p className="text-xs font-medium text-base-700">
                        Los campos marcados con <span className="text-error">*</span> son
                        obligatorios.
                    </p>
                </div>
                <div className="min-h-0 flex-1 overflow-x-auto overflow-y-auto p-1 pb-6">
                    <Form methods={methods} onSubmit={onSubmit}>
                        {currentStep === 1 && (
                            <FormPredonador
                                mostrarAfiliacion={mostrarAfiliacion}
                                dispatch={dispatch}
                                onSubmit={onSubmit}
                                showModalPredonador={() =>
                                    dispatch(
                                        actions.dashboard.ingreso.formIngreso.setShowModalSearchPredonante(
                                            true,
                                        ),
                                    )
                                }
                                id={params?.idIngreso}
                                donationType={valueDonacion}
                            />
                        )}
                        {currentStep === 2 && (
                            <FormPaciente
                                mostrarAfiliacion={mostrarAfiliacion}
                                onSubmit={onSubmit}
                                showModalPaciente={() => setShowModalSearchPaciente(true)}
                                dispatch={dispatch}
                            />
                        )}
                        {params?.idIngreso && currentStep === 1 && (
                            <section className="mt-3 rounded-md border border-base-200 bg-white p-3">
                                <h3 className="mb-2 text-base font-semibold text-base-700">
                                    Auditor&iacute;a de modificaci&oacute;n
                                </h3>
                                {ingresoState.data.motivoModificacion && (
                                    <div className="mb-3 grid gap-2 md:grid-cols-3">
                                        <div>
                                            <strong>&Uacute;ltimo motivo:</strong>{' '}
                                            {ingresoState.data.motivoModificacion}
                                        </div>
                                        <div>
                                            <strong>Usuario:</strong>{' '}
                                            {ingresoState.usuarioModifico ??
                                                ingresoState.data.usuarioModifico ??
                                                'Sin registro'}
                                        </div>
                                        <div>
                                            <strong>Fecha:</strong> {formattedModificationDate}
                                        </div>
                                    </div>
                                )}
                                <label
                                    htmlFor="motivoCambio"
                                    className="mb-1 block font-medium text-base-700">
                                    Motivo del cambio <span className="text-error">*</span>
                                </label>
                                <textarea
                                    id="motivoCambio"
                                    rows={3}
                                    maxLength={512}
                                    {...methods.register('ingreso.motivoCambio')}
                                    className={`w-full rounded-md border bg-white p-2 outline-none ${
                                        errors.ingreso?.motivoCambio
                                            ? 'border-error'
                                            : 'border-base-300'
                                    }`}
                                />
                                {errors.ingreso?.motivoCambio && (
                                    <p className="mt-1 text-sm text-error">
                                        {errors.ingreso.motivoCambio.message}
                                    </p>
                                )}
                            </section>
                        )}
                        <div className="flex flex-row justify-between mt-3 mb-3">
                            {mostrarAtras && (
                                <Button
                                    text="Atrás"
                                    onClick={() => setCurrentStep(1)}
                                    className="min-w-28"
                                    typeButton="tertiary"
                                />
                            )}
                            {mostrarSiguiente && (
                                <Button
                                    text="Siguiente"
                                    onClick={nextStep}
                                    className="min-w-28"
                                    typeButton="secondary"
                                />
                            )}
                            {mostrarFinalizar && (
                                <Button
                                    text="Finalizar"
                                    type="submit"
                                    loading={loadingSubmit}
                                    className="min-w-28"
                                    typeButton="primary"
                                />
                            )}
                        </div>
                    </Form>
                </div>
                {showModalSearchPredonante && (
                    <ModalPredonador
                        dispatch={dispatch}
                        isOpen={showModalSearchPredonante}
                        onClose={() => {
                            dispatch(
                                actions.dashboard.ingreso.formIngreso.setShowModalSearchPredonante(
                                    false,
                                ),
                            );
                            dispatch(
                                actions.dashboard.ingreso.formIngreso.setPacienteSimilar(false),
                            );
                            dispatch(actions.dashboard.ingreso.formIngreso.resetDonador());
                        }}
                    />
                )}
                {showModalSearchPaciente && (
                    <ModalSearchPacienteGeneral
                        contextId={CONTEXT_ID}
                        isOpen={showModalSearchPaciente}
                        onClose={() => {
                            setShowModalSearchPaciente(false);
                            resetSearchPaciente();
                        }}
                    />
                )}
            </div>
        </div>
    );
};
