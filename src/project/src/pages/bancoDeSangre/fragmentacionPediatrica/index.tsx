import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { ArbolFragmentacionPediatrica } from 'src/shared/bancoDeSangre/ArbolFragmentacionPediatrica';
import { EstatusContentRender } from 'src/shared/bancoDeSangre/EstatusContentRender';
import { SearchUnidad } from './SearchUnidad';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Section } from 'components/Section';
import TablaAlicuotas from 'src/shared/bancoDeSangre/TablaAlicuotas';
import { Text } from 'components/Text';
import type {
    _FragmentacionPediatricaTree,
    _Fragmentos,
} from 'models/bancoDeSangre/fragmentacionPediatrica';
import type { RootState } from 'store/index';
import { ArbolFragmentacionPediatricaSkeleton } from './ArbolFragmentacionPediatricaSkeleton';
import TablaAlicuotasSkeleton from 'src/shared/bancoDeSangre/TablaAlicuotasSkeleton';

const findSelectedFragmentacion = (
    node: _FragmentacionPediatricaTree,
    selectedId: string | null,
): _FragmentacionPediatricaTree | null => {
    if (node.id === selectedId) return node;
    for (const child of node.children) {
        const selected = findSelectedFragmentacion(child, selectedId);
        if (selected) return selected;
    }
    return null;
};

export default function FragmentacionPediatrica() {
    const dispatch = useDispatch();
    const [numeroDivisiones, setNumeroDivisiones] = useState<number | ''>(2);
    const [showPendingChangesModal, setShowPendingChangesModal] = useState(false);
    const [showRevertirModal, setShowRevertirModal] = useState(false);
    const {
        data,
        loading,
        loadingTree,
        pendingDivision,
        selectedComponenteFk,
        selectedFragmentacion,
        selectedFragmentacionId,
    } = useSelector((state: RootState) => state.bancoDeSangre.fragmentacionPediatrica);
    const busy = loading || loadingTree;

    const selectedNode = data
        ? findSelectedFragmentacion(data.fragmentacion.tree, selectedFragmentacionId)
        : null;
    const selectedFragmentacionActive = selectedNode?.estatus === 1;
    const canRevertSelectedFragmentacion =
        !!selectedNode?.children.length &&
        selectedNode.children.every((child) => child.estatus === 1 && child.children.length === 0);

    useEffect(() => {
        return () => {
            dispatch(actions.bancoDeSangre.fragmentacionPediatrica.clearFragmentacionPediatrica());
        };
    }, [dispatch]);

    const handleConfirmRevertir = () => {
        if (selectedComponenteFk && selectedFragmentacion && canRevertSelectedFragmentacion) {
            dispatch(
                actions.bancoDeSangre.fragmentacionPediatrica.revertirFragmentacionPediatrica({
                    componenteFk: selectedComponenteFk,
                    fragmentacionPadreFolio: selectedFragmentacion.fragmentacionPadre.folio,
                }),
            );
        }
        setShowRevertirModal(false);
    };

    return (
        <div className="flex flex-col h-full min-h-0 bg-white">
            <div className="flex flex-row flex-wrap h-full min-h-0 gap-2 p-2">
                <div className="flex flex-1 flex-col h-full min-h-0 min-w-0 relative">
                    <Section text="Datos de la bolsa" className="mb-2" />
                    <div className="grid grid-cols-5 grid-rows-2 gap-2">
                        <SearchUnidad />
                    </div>
                    <div className="mt-4 min-h-0 flex-1 overflow-y-auto mb-20 border border-base-200">
                        {loadingTree ? (
                            <ArbolFragmentacionPediatricaSkeleton />
                        ) : data?.fragmentacion.tree ? (
                            <ArbolFragmentacionPediatrica
                                onSelect={(fragmentacion) => {
                                    if (busy) return;
                                    if (
                                        pendingDivision &&
                                        fragmentacion.id !== selectedFragmentacionId
                                    ) {
                                        setShowPendingChangesModal(true);
                                        return;
                                    }
                                    dispatch(
                                        actions.bancoDeSangre.fragmentacionPediatrica.setSelectedFragmentacionPediatrica(
                                            {
                                                ...fragmentacion,
                                                children: fragmentacion.children ?? [],
                                            },
                                        ),
                                    );
                                }}
                                selectedId={selectedFragmentacionId ?? undefined}
                                tree={data.fragmentacion.tree}
                            />
                        ) : (
                            <Text
                                className="text-base-700 text-sm"
                                custom
                                text="Seleccione un componente"
                            />
                        )}
                    </div>
                    {data?.fragmentacion.tree && (
                        <div className="absolute left-0 right-0 bottom-6 flex justify-between items-center gap-2 border-base-200 bg-white p-2 shadow-sm">
                            <EstatusContentRender color={1}>Activo</EstatusContentRender>
                            <EstatusContentRender color={2}>No disponible</EstatusContentRender>
                            <EstatusContentRender color={3}>
                                Transfundido / Egresado
                            </EstatusContentRender>
                        </div>
                    )}
                </div>
                <div className="flex flex-col gap-2 relative h-full min-h-0 w-120">
                    <Section text="Acciones" />
                    <div className="flex flex-wrap justify-between">
                        <Button
                            disabled={
                                !canRevertSelectedFragmentacion ||
                                !selectedFragmentacion?.fragmentos.length ||
                                pendingDivision ||
                                loading
                            }
                            text="Revertir"
                            onClick={() => setShowRevertirModal(true)}
                        />
                        <div className="flex flex-wrap items-center gap-2">
                            <Input
                                disabled={!data?.fragmentacion.tree}
                                name="dividir"
                                onChange={(event) => {
                                    const value = event.target.value;
                                    if (value === '') {
                                        setNumeroDivisiones('');
                                        return;
                                    }

                                    const nextValue = Number(value);
                                    if (Number.isInteger(nextValue) && nextValue >= 0) {
                                        setNumeroDivisiones(nextValue);
                                    }
                                }}
                                placeholder="Número de veces a dividir"
                                type="number"
                                min={0}
                                value={numeroDivisiones}
                                width={180}
                            />
                            <Button
                                disabled={
                                    !selectedFragmentacionActive ||
                                    pendingDivision ||
                                    loading ||
                                    typeof numeroDivisiones !== 'number' ||
                                    !Number.isInteger(numeroDivisiones) ||
                                    numeroDivisiones < 2 ||
                                    (selectedFragmentacion?.fragmentos.length ?? 0) +
                                        (typeof numeroDivisiones === 'number'
                                            ? numeroDivisiones
                                            : 0) >
                                        26
                                }
                                text="Dividir"
                                onClick={() => {
                                    if (typeof numeroDivisiones !== 'number') return;
                                    dispatch(
                                        actions.bancoDeSangre.fragmentacionPediatrica.dividirFragmentacionPediatrica(
                                            numeroDivisiones,
                                        ),
                                    );
                                }}
                                typeButton="secondary"
                            />
                        </div>
                    </div>
                    {data && selectedFragmentacion?.fragmentos.length !== 0 && (
                        <div className="min-h-0 flex-1 overflow-y-auto pb-20">
                            {loadingTree ? (
                                <div className="min-h-0 flex-1 overflow-y-auto pb-20">
                                    <TablaAlicuotasSkeleton />
                                </div>
                            ) : (
                                data &&
                                selectedFragmentacion?.fragmentos.length !== 0 && (
                                    <div className="min-h-0 flex-1 overflow-y-auto pb-20">
                                        <TablaAlicuotas
                                            alicuotas={selectedFragmentacion?.fragmentos ?? []}
                                            volumenTotalInicial={
                                                selectedFragmentacion?.fragmentacionPadre
                                                    .volumenTotal ?? 0
                                            }
                                            onVolumenChange={({
                                                fragmentacionClave,
                                                volumen,
                                            }: _Fragmentos) =>
                                                dispatch(
                                                    actions.bancoDeSangre.fragmentacionPediatrica.setVolumenAlicuotaFragmentacionPediatrica(
                                                        {
                                                            fragmentacionClave,
                                                            volumen,
                                                        },
                                                    ),
                                                )
                                            }
                                        />
                                    </div>
                                )
                            )}
                        </div>
                    )}
                    {!loadingTree && selectedFragmentacion?.fragmentacionPadre && (
                        <div className="absolute left-0 right-0 bottom-6 flex justify-between items-center gap-2 border-base-200 bg-white p-2 shadow-sm">
                            <div className="flex flex-row gap-2 items-center">
                                <Text
                                    text="Total"
                                    custom
                                    className="text-base-700 text-sm font-medium"
                                />
                                <Text
                                    className="text-sm text-base-700 border border-base-200 p-2 rounded-sm"
                                    custom
                                    text={String(data?.volumenTotal)}
                                />
                            </div>
                            <Button
                                disabled={
                                    !data || !selectedComponenteFk || !pendingDivision || loading
                                }
                                text="Guardar"
                                onClick={() =>
                                    dispatch(
                                        actions.bancoDeSangre.fragmentacionPediatrica.guardarFragmentacionPediatrica(),
                                    )
                                }
                                typeButton="primary"
                            />
                        </div>
                    )}
                </div>
            </div>
            <Modal
                isOpen={showPendingChangesModal}
                onClose={() => setShowPendingChangesModal(false)}
                sizeWidthModal={560}>
                <Text
                    className="text-center text-base-700 font-medium text-xl"
                    custom
                    text="Cambios pendientes"
                />
                <Divider className="mt-2 mb-2" />
                <Text className="text-base-700 text-sm mb-4" custom>
                    Hay cambios pendientes en la fragmentación. Aplique o revierta los cambios antes
                    de seleccionar otra fragmentación.
                </Text>
                <div className="flex justify-center flex-row flex-wrap gap-3 mt-3">
                    <Button text="Cerrar" onClick={() => setShowPendingChangesModal(false)} />
                    <Button
                        text="Revertir cambios"
                        onClick={() => {
                            dispatch(
                                actions.bancoDeSangre.fragmentacionPediatrica.revertirCambiosTemporales(),
                            );
                            setShowPendingChangesModal(false);
                        }}
                        typeButton="secondary"
                    />
                    <Button
                        text="Aplicar cambios"
                        onClick={() => {
                            dispatch(
                                actions.bancoDeSangre.fragmentacionPediatrica.guardarFragmentacionPediatrica(),
                            );
                            setShowPendingChangesModal(false);
                        }}
                        typeButton="primary"
                    />
                </div>
            </Modal>
            <Modal
                isOpen={showRevertirModal}
                onClose={() => setShowRevertirModal(false)}
                sizeWidthModal={560}>
                <Text
                    className="text-center text-base-700 font-medium text-xl"
                    custom
                    text="Revertir fragmentación"
                />
                <Divider className="mt-3 mb-3" />
                <Text className="text-base-700 text-sm mb-4" custom>
                    ¿Está seguro de que desea revertir la fragmentación seleccionada? Esta acción no
                    se puede deshacer.
                </Text>
                <div className="flex justify-center flex-row flex-wrap gap-3 mt-3">
                    <Button
                        text="Cancelar"
                        onClick={() => setShowRevertirModal(false)}
                        typeButton="tertiary"
                    />
                    <Button
                        text="Revertir"
                        onClick={handleConfirmRevertir}
                        typeButton="secondary"
                    />
                </div>
            </Modal>
        </div>
    );
}
