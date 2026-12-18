// BolsaRow.tsx
import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Checkbox from 'components/CheckBox';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _BolsaFraccionamiento } from 'models/bancoDeSangre/fragmentaciones';

import {
    makeSelectIsFolioSelected,
    makeSelectIsPasarAAlmacenLoading,
    makeSelectIsRevertirBolsaLoading,
} from 'store/slices/bancoDeSangre/fragmentaciones';
import { actions } from 'store/slices';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import ModalConfirmAction from 'src/shared/general/ModalConfirmAction';
import { Disponibilidad } from 'src/utils/constants';

type BolsaRowProps = {
    node: _BolsaFraccionamiento;
    isExpanded: boolean;
    hasChildren: boolean;
};

const COMPONENTE_SANGRE_TOTAL = 'ST';

const BolsaRow = ({ node, isExpanded, hasChildren }: BolsaRowProps) => {
    const dispatch = useDispatch();
    const [showRevertirModal, setShowRevertirModal] = useState(false);
    const [showEnviarAAlmacenModal, setShowEnviarAAlmacenModal] = useState(false);
    const folio = Number(node.bolsaClave);

    const selectIsChecked = useMemo(() => makeSelectIsFolioSelected(folio), [folio]);

    const selectRevertirLoading = useMemo(() => makeSelectIsRevertirBolsaLoading(folio), [folio]);
    const selectAlmacenLoading = useMemo(() => makeSelectIsPasarAAlmacenLoading(folio), [folio]);
    const revertirLoading = useSelector(selectRevertirLoading);
    const almacenLoading = useSelector(selectAlmacenLoading);

    const isChecked = useSelector(selectIsChecked);
    const accionEnCurso = revertirLoading || almacenLoading;

    const handleToggle = () => {
        dispatch(actions.bancoDeSangre.fragmentaciones.toggleFolioBolsaChecked(folio));
    };

    const handleOpenRevertirModal = (e: React.MouseEvent) => {
        e.stopPropagation(); // evita expandir/colapsar la fila del árbol
        setShowRevertirModal(true);
    };

    const handleEnviarAAlmacen = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowEnviarAAlmacenModal(true);
    };

    const handleConfirmRevertir = () => {
        dispatch(actions.bancoDeSangre.fragmentaciones.revertirBolsa(node.bolsaClave));
    };

    const handleConfirmEnviarAAlmacen = () => {
        dispatch(actions.bancoDeSangre.fragmentaciones.pasarBolsaAAlmacen(node.bolsaClave));
    };

    const soloSangreTotal =
        node.componente.length === 1 &&
        node.componente[0].componenteClave === COMPONENTE_SANGRE_TOTAL;

    const ocultarRevertir = node.fragmentada || soloSangreTotal;
    const ocultarEnviarAAlmacen = node.disponibilidadId === Disponibilidad.EN_ALMACEN;

    return (
        <>
            <div className="flex flex-1 overflow-auto py-2 px-1">
                <div className="flex items-center mr-4" onClick={(e) => e.stopPropagation()}>
                    <Checkbox name="bolsaId" checked={isChecked} onChange={handleToggle} />
                </div>
                <div className="basis-full flex-1 flex items-center gap-2 bg-base-100 text-base-700 rounded-md p-2 focus:outline-none focus:ring-0">
                    {hasChildren && node.componente.length > 0 && (
                        <Svg
                            name="caret_right_fill"
                            size={20}
                            className={
                                isExpanded
                                    ? 'rotate-90 transition-all duration-300'
                                    : 'transition-all duration-300'
                            }
                        />
                    )}
                    <div className="flex flex-wrap items-center gap-x-2 text-sm">
                        <Text className="font-semibold text-base-700" custom text="Bolsa clave:" />
                        <Text
                            className=" text-base-700 border-r-2 pr-2 border-r-base-700"
                            custom
                            text={node.bolsaClave}
                        />
                        <Text
                            className="font-semibold text-base-700"
                            custom
                            text="Fecha Extracción:"
                        />
                        <Text
                            className="text-base-700 border-r-2 pr-2 border-r-base-700"
                            custom
                            text={formatDateDdMmYyyy(node.fechaExt)}
                        />
                        <Text className="font-semibold text-base-700" custom text="Donador:" />
                        <Text
                            className="text-base-700 border-r-2 pr-2 border-r-base-700"
                            custom
                            text={node.donador}
                        />
                        <Text
                            className="font-semibold text-base-700"
                            custom
                            text="Disponibilidad:"
                        />
                        <Text className="text-base-700" custom text={node.disponibilidad} />
                    </div>
                    <div className="flex items-center gap-2 ml-auto">
                        {!ocultarEnviarAAlmacen && (
                            <Svg
                                name="send"
                                size={20}
                                tooltip="Enviar a Almacén"
                                loading={almacenLoading}
                                clickable={!accionEnCurso}
                                onClick={handleEnviarAAlmacen}
                            />
                        )}

                        {!ocultarEnviarAAlmacen && !ocultarRevertir && (
                            <Svg
                                name="loading"
                                size={20}
                                tooltip="Revertir"
                                loading={revertirLoading}
                                clickable={!accionEnCurso}
                                onClick={handleOpenRevertirModal}
                            />
                        )}
                    </div>
                    {ocultarEnviarAAlmacen && (
                        <div className="flex items-center gap-2 ml-auto">
                            <Svg
                                name="package_search"
                                size={20}
                                className="cursor-pointer"
                                onClick={() =>
                                    dispatch(
                                        actions.dashboard.tabs.addTab({
                                            label: 'Almacén de bolsas',
                                            path: 'bancodesangre/almacendebolsas',
                                            params: {
                                                claveBolsa: node.bolsaClave,
                                            },
                                        }),
                                    )
                                }
                            />
                        </div>
                    )}
                </div>
            </div>
            <ModalConfirmAction
                isOpen={showRevertirModal}
                onClose={() => setShowRevertirModal(false)}
                onConfirm={handleConfirmRevertir}
                title="Revertir bolsa"
                description={`¿Estás seguro de que deseas revertir los componentes de la bolsa ${node.bolsaClave}? Esta acción no se puede deshacer.`}
                confirmText="Revertir"
            />
            <ModalConfirmAction
                isOpen={showEnviarAAlmacenModal}
                onClose={() => setShowEnviarAAlmacenModal(false)}
                onConfirm={handleConfirmEnviarAAlmacen}
                title="Enviar a Almacén"
                description={`¿Estás seguro de que deseas enviar la bolsa ${node.bolsaClave} al almacén?`}
                confirmText="Enviar"
            />
        </>
    );
};

export default BolsaRow;
