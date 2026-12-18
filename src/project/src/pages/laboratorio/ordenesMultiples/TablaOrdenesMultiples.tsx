import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { Divider } from 'components/Divider';
import { formatDateTime } from 'utils/formatDates';
import { getTipoOrdenStyle } from './tipoOrdenStyle';
import { Input } from 'components/Input';
import { ModalAuthenticateConfirmAction } from './ModalAuthenticateConfirmAction';
import { pageSizeOptions } from 'src/utils/constants';
import { Pagination } from 'components/Pagination';
import { SimbologiaItem } from './SimbologiaItem';
import { Skeleton } from 'components/Skeleton';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import { TreeView } from 'components/TreeView';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { useShortcut } from 'src/utils/hooks/useShorcut';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import ColumnManager from 'components/ColumnManager';
import Modal from 'components/Modal';
import OrdenesSkeleton from './OrdenesSkeleton';
import useCloseOnFinish from 'src/utils/hooks/useCloseOnFinish';
import type { RootState } from 'store/index';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Column } from 'models/components/table';
import type {
    _Analito,
    _ConfirmActionItem,
    _OrdenesMultiples,
    _OrdenesMultiplesSliceActions,
    _TablaOrdenesMultiplesState,
    _UmbralCasillaResultadoItem,
    _UpdateOrdenesMultiplesOrden,
} from 'models/laboratorio/ordenesMultiples';

export type _TablaOrdenesMultiplesProps = {
    columns: _Column<_Analito & { ordenId: number; estudioId: number; isValidFromUI: boolean }>[];
    orderColumns: _OrderColumns[];
    info: _PaginationInfo;
    onRefresh: () => void;
    onItemsPerPageChange: (pageSize: number) => void;
    onPageChange: (page: number) => void;
    showCommentModal: boolean;
    onCloseCommentModal: () => void;
    readOnly?: boolean;
    showChildren?: boolean;
    externalFocusNav?: {
        register: (key: string, el: HTMLElement | null, group?: string) => void;
        handleKeyDown: (e: React.KeyboardEvent, key: string) => void;
    };
    showFooterControls?: boolean;
    responseData?: _ResponseApiData<_OrdenesMultiples>;
    sliceSelector: (
        state: RootState,
    ) => _TablaOrdenesMultiplesState<_ConfirmActionItem | { id: number }>;
    sliceActions: _OrdenesMultiplesSliceActions;
};

type _StudyResultStatus = {
    color: string;
    text: string;
};

const normalizeResultText = (value: string) =>
    value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();

const getResultStatus = (
    analitos: _Analito[],
    symbols?: _UmbralCasillaResultadoItem[],
): _StudyResultStatus | null => {
    if (!symbols?.length || !analitos.length) {
        return null;
    }

    const statuses = analitos.map((analito) => {
        const symbol = symbols.find(
            (item) => item.colorHex.toLowerCase() === analito.colorHex.toLowerCase(),
        );
        const description = normalizeResultText(symbol?.descripcion ?? '');
        const isNonReactive = /\bNO\s+REACTIV[OA]S?\b/.test(description);

        return {
            symbol,
            isAlert:
                description.includes('FUERA') ||
                (/\bREACTIV[OA]S?\b/.test(description) && !isNonReactive),
            isGray: description.includes('GRIS'),
            isNormal: description.includes('DENTRO') || isNonReactive,
        };
    });

    const alertStatus = statuses.find((status) => status.isAlert && status.symbol);
    if (alertStatus?.symbol) {
        return { color: alertStatus.symbol.colorHex, text: 'Fuera de rango / Reactivo' };
    }

    const grayStatus = statuses.find((status) => status.isGray && status.symbol);
    if (grayStatus?.symbol) {
        return { color: grayStatus.symbol.colorHex, text: 'Zona gris' };
    }

    const normalStatus = statuses.find((status) => status.isNormal && status.symbol);
    if (normalStatus?.symbol) {
        return { color: normalStatus.symbol.colorHex, text: 'Dentro de rango / No reactivo' };
    }

    return null;
};

export const TablaOrdenesMultiples = ({
    columns,
    info,
    onRefresh,
    onPageChange,
    onItemsPerPageChange,
    showCommentModal,
    onCloseCommentModal,
    readOnly = true,
    showChildren = true,
    showFooterControls = true,
    responseData,
    sliceSelector,
    sliceActions,
    externalFocusNav,
}: _TablaOrdenesMultiplesProps) => {
    const dispatch = useDispatch();
    const selector = useSelector(sliceSelector);
    const loading = selector.loading;

    const [showModalAuthenticate, setShowModalAuthenticate] = useState(false);
    const [showDevalidateModalAuthenticate, setShowDevalidateModalAuthenticate] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [showAssistModal, setShowAssistModal] = useState(false);
    const [commentText, setCommentText] = useState(selector.selectedAnalito?.comentario || '');
    const [commentAnalito, setCommentAnalito] = useState(selector.selectedAnalito);
    const [folioTextFromAssistModal, setFolioTextFromAssistModal] = useState('');
    const [selectedOrdenId, setSelectedOrdenId] = useState<number | null>(null);

    useCloseOnFinish(loading?.guardar, () => setShowModalAuthenticate(false));
    useCloseOnFinish(loading?.desvalidar, () => setShowDevalidateModalAuthenticate(false));
    useCloseOnFinish(loading?.cancelar, () => setShowCancelModal(false));
    useCloseOnFinish(loading?.asistir, () => {
        setShowAssistModal(false);
        setFolioTextFromAssistModal('');
    });

    const {
        columnOrder,
        setColumnOrder,
        handleDrop,
        handleManagerDragOver,
        handleManagerDragStart,
    } = useColumnManager(columns);

    const effectiveResponse = responseData ?? selector.response;

    if (commentAnalito !== selector.selectedAnalito) {
        setCommentAnalito(selector.selectedAnalito);
        setCommentText(selector.selectedAnalito?.comentario || '');
    }

    useShortcut({
        callback: () => setShowAssistModal(!showAssistModal),
        keys: ['alt', 'a'],
    });

    const handleToggleAll = (checked: boolean) => {
        dispatch(sliceActions.toggleAll({ checked }));
    };

    const handleToggleOrden = (ordenId: number) => {
        dispatch(sliceActions.toggleOrden({ ordenId }));
    };

    const handleToggleEstudio = (ordenId: number, estudioId: number) => {
        if (!sliceActions.toggleEstudio) return;
        dispatch(sliceActions.toggleEstudio({ ordenId, estudioId }));
    };

    const handleSetComment = () => {
        if (!selector.selectedAnalito) return;
        const { ordenId, estudioId, analitoId } = selector.selectedAnalito;

        if (!sliceActions.setComment) return;

        dispatch(
            sliceActions.setComment({
                ordenId,
                estudioId,
                analitoId,
                comentario: commentText,
            }),
        );
        onCloseCommentModal();
    };

    const handleGuardar = (password: string) => {
        if (sliceActions.updateOrdenesMultiples) {
            dispatch(
                sliceActions.updateOrdenesMultiples({
                    password,
                    Ordenes: groupUpdatedOrdenesMultiples(
                        selector.updatedOrdenesMultiples.filter(
                            (item): item is _ConfirmActionItem => 'resultadoId' in item,
                        ),
                    ),
                }),
            );
        }
    };

    const handleDesvalidar = (password: string) => {
        if (sliceActions.devalidateOrdenesMultiples) {
            dispatch(
                sliceActions.devalidateOrdenesMultiples({
                    password,
                    data: selector.updatedOrdenesMultiples
                        .filter((item): item is _ConfirmActionItem => 'resultadoId' in item)
                        .map((item) => ({
                            id: item.resultadoId,
                        })),
                }),
            );
        }
    };

    const groupUpdatedOrdenesMultiples = (
        items: _ConfirmActionItem[],
    ): _UpdateOrdenesMultiplesOrden[] => {
        const grouped = new Map<number, _ConfirmActionItem[]>();

        items.forEach((item) => {
            if (item.ordenFk === undefined) return;
            grouped.set(item.ordenFk, [...(grouped.get(item.ordenFk) ?? []), item]);
        });

        return Array.from(grouped, ([ordenId, itemsDeOrden]) => ({
            OrdenId: ordenId,
            OrdenesEstudios: itemsDeOrden.map((item) => ({
                ResultadoId: item.resultadoId,
                estudioClave: item.estudioClave,
                dto: item.dto ?? { resultado: '', validado: false, comentario: null },
            })),
        }));
    };

    const toggleAllChecked =
        effectiveResponse.data.results.length > 0 &&
        effectiveResponse.data.results.every((orden) =>
            orden.estudios.every((estudio) => estudio.analito.every((a) => a.checked)),
        );

    const todosValidados = effectiveResponse.data.results.every((orden) =>
        orden.estudios.every((estudio) =>
            estudio.analito.every(
                (analito) =>
                    analito.isValid ||
                    (analito.isValidFromUI ?? false) ||
                    analito.value.trim() === '',
            ),
        ),
    );

    return (
        <>
            <div className="flex-1 max-h-full overflow-auto">
                {!readOnly && (
                    <div className="w-full flex items-center gap-2">
                        {loading?.buscar ? (
                            <>
                                <Skeleton className="h-5 w-5 shrink-0" />
                                <Skeleton className="h-4 w-56" />
                            </>
                        ) : (
                            <>
                                <Checkbox
                                    name="selectAll"
                                    onChange={(value) => handleToggleAll(value)}
                                    checked={toggleAllChecked}
                                />
                                <Text
                                    className="font-medium text-sm text-base-700"
                                    custom
                                    text={`Seleccionar todo (${effectiveResponse.data.info.count} resultados)`}
                                />
                            </>
                        )}
                    </div>
                )}
                {loading?.buscar ? (
                    <OrdenesSkeleton showCheckbox={!readOnly} />
                ) : (
                    <TreeView<_OrdenesMultiples>
                        autoFocus
                        data={effectiveResponse.data.results}
                        getId={(orden) => orden.ordenId.toString()}
                        externalFocusNav={externalFocusNav}
                        renderContent={(node, info) => {
                            const totalAnalitos = node.estudios.reduce(
                                (acc, estudio) => acc + estudio.analito.length,
                                0,
                            );
                            const analitosChecked = node.estudios.reduce(
                                (acc, estudio) =>
                                    acc + estudio.analito.filter((a) => a.checked).length,
                                0,
                            );
                            const isCheckedOrden =
                                analitosChecked === totalAnalitos || node.checked;
                            const isIndeterminateOrden =
                                analitosChecked > 0 && analitosChecked < totalAnalitos;
                            const orderResultStatus = getResultStatus(
                                node.estudios.flatMap((estudio) => estudio.analito),
                                selector.umbralCasillaResultados,
                            );

                            const tipoStyle = getTipoOrdenStyle(node.tipoOrden.tipoOrdenId);

                            return (
                                <div className="flex flex-1 overflow-auto py-2 px-1">
                                    {!readOnly && (
                                        <div className="flex items-center mr-2">
                                            <Checkbox
                                                name="solicitudId"
                                                onChange={() => handleToggleOrden(node.ordenId)}
                                                checked={isCheckedOrden}
                                                indeterminate={isIndeterminateOrden}
                                            />
                                        </div>
                                    )}
                                    <div
                                        className={`relative basis-full flex-1 flex items-center gap-2 text-base-700 rounded-md px-2 py-5 border-l-4 ${tipoStyle.border} ${tipoStyle.background} focus:outline-none focus:ring-0`}>
                                        {node.fechaCreo && (
                                            <Text
                                                className="absolute top-0.5 right-3 text-xs leading-none text-base-500 italic"
                                                custom
                                                text={`Creada: ${formatDateTime(node.fechaCreo)}`}
                                            />
                                        )}
                                        {showChildren && (
                                            <Svg
                                                name="caret_right_fill"
                                                size={20}
                                                className={
                                                    info.isExpanded
                                                        ? 'rotate-90 transition-all duration-300'
                                                        : 'transition-all duration-300'
                                                }
                                            />
                                        )}
                                        <div className="flex flex-wrap items-center gap-x-2 text-sm">
                                            <Text
                                                className="font-semibold text-base-700"
                                                custom
                                                text="Folio:"
                                            />
                                            <Text
                                                className="font-medium text-base-700 border-r-2 pr-2 border-r-base-700"
                                                custom
                                                text={node.folio.toString()}
                                            />

                                            <Text
                                                className="font-semibold text-base-700"
                                                custom
                                                text="Estatus:"
                                            />
                                            <Text
                                                className={`italic border-r-2 pr-2 border-r-base-700 ${node.tipoEstatusOrdenes.descripcion === 'CANCELADA' ? 'text-error' : 'text-base-700'}`}
                                                custom
                                                text={node.tipoEstatusOrdenes.descripcion}
                                            />
                                            <Text
                                                className="font-semibold text-base-700"
                                                custom
                                                text="Unidad Médica:"
                                            />
                                            <Text
                                                className="text-base-700 border-r-2 pr-2 border-r-base-700"
                                                custom
                                                text={node.unidadMedica.descripcion ?? ''}
                                            />
                                            {node.estudios.length > 0 && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700"
                                                        custom
                                                        text="Estudio:"
                                                    />
                                                    <Text
                                                        className="text-base-700 border-r-2 pr-2 border-r-base-700"
                                                        custom
                                                        text={node.estudios
                                                            .map(
                                                                (estudio) =>
                                                                    `${estudio.estudioClave} - ${estudio.descripcion}`,
                                                            )
                                                            .join(', ')}
                                                    />
                                                </>
                                            )}
                                            <Text
                                                className="font-semibold text-base-700"
                                                custom
                                                text="Tipo:"
                                            />
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${tipoStyle.badge} ${node.paciente ? 'mr-2' : ''}`}>
                                                {node.tipoOrden.descripcion}
                                            </span>
                                            {node.ingresoClave && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700 border-l-2 pl-2 border-l-base-700"
                                                        custom
                                                        text="Ingreso:"
                                                    />
                                                    <Text
                                                        className="font-medium text-base-700 border-r-2 pr-2 border-r-base-700"
                                                        custom
                                                        text={node.ingresoClave.toString()}
                                                    />
                                                </>
                                            )}
                                            {node.solicitudClave && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700 border-l-2 pl-2 border-l-base-700"
                                                        custom
                                                        text="Solicitud:"
                                                    />
                                                    <Text
                                                        className="font-medium text-base-700 border-r-2 pr-2 border-r-base-700"
                                                        custom
                                                        text={node.solicitudClave.toString()}
                                                    />
                                                </>
                                            )}
                                            {node.donador && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700"
                                                        custom
                                                        text="Donador:"
                                                    />
                                                    <Text
                                                        className="text-base-700"
                                                        custom
                                                        text={`${node.donador.nombre} ${node.donador.apellidoPaterno} ${node.donador.apellidoMaterno}`}
                                                    />
                                                </>
                                            )}
                                            {node.paciente && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700"
                                                        custom
                                                        text="Paciente:"
                                                    />
                                                    <Text
                                                        className="text-base-700"
                                                        custom
                                                        text={`${node.paciente.nombre} ${node.paciente.apellidoPaterno} ${node.paciente.apellidoMaterno}`}
                                                    />
                                                </>
                                            )}
                                            {node.esExterno && (
                                                <>
                                                    <Text
                                                        className={`font-semibold text-base-700 ${node.enviada ? 'border-r-2 pr-2 border-r-base-700' : ''}`}
                                                        custom
                                                        text="EXTERNO"
                                                    />
                                                </>
                                            )}
                                            {node.enviada && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700"
                                                        custom
                                                        text="ENVIADO"
                                                    />
                                                </>
                                            )}
                                            {node.bolsaClave && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700 border-l-2 pl-2 border-l-base-700"
                                                        custom
                                                        text="Bolsa clave:"
                                                    />
                                                    <Text
                                                        className={`text-base-700 ${node.paciente ? 'border-r-2 pr-2 border-r-base-700' : ''}`}
                                                        custom
                                                        text={node.bolsaClave}
                                                    />
                                                </>
                                            )}
                                            {orderResultStatus && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700 border-l-2 pl-2 border-l-base-700"
                                                        custom
                                                        text="Estatus: "
                                                    />
                                                    <SimbologiaItem
                                                        color={orderResultStatus.color}
                                                        text={orderResultStatus.text}
                                                    />
                                                </>
                                            )}
                                            {node.fragmentaciones?.length > 0 && (
                                                <>
                                                    <Text
                                                        className="font-semibold text-base-700 border-l-2 pl-2 border-l-base-700"
                                                        custom
                                                        text="Fragmentación:"
                                                    />
                                                    <Text
                                                        className="text-base-700"
                                                        custom
                                                        text={node.fragmentaciones
                                                            .map((f) => f.fragmentacionClave)
                                                            .join(', ')}
                                                    />
                                                    <Text
                                                        className="font-semibold text-base-700 border-l-2 pl-2 border-l-base-700"
                                                        custom
                                                        text="Componente:"
                                                    />
                                                    <Text
                                                        className="text-base-700"
                                                        custom
                                                        text={node.fragmentaciones
                                                            .map((f) => f.componenteClave)
                                                            .join(', ')}
                                                    />
                                                </>
                                            )}
                                        </div>
                                        {!readOnly &&
                                            showFooterControls &&
                                            sliceActions.cancelarOrden && (
                                                <div className="flex items-center ml-auto">
                                                    <Svg
                                                        name="ban"
                                                        size={20}
                                                        hoverFill="#FF0000"
                                                        className="cursor-pointer"
                                                        onClick={() => {
                                                            setShowCancelModal(true);
                                                            setSelectedOrdenId(node.ordenId);
                                                        }}
                                                    />
                                                </div>
                                            )}
                                    </div>
                                </div>
                            );
                        }}
                        renderChildren={
                            showChildren && effectiveResponse.data.results.length > 0
                                ? (orden) => {
                                      const tipoStyle = getTipoOrdenStyle(
                                          orden.tipoOrden.tipoOrdenId,
                                      );

                                      return (
                                          <div className="transition-all w-full">
                                              {orden.estudios.map((estudio) => {
                                                  const totalAnalitosEstudio =
                                                      estudio.analito.length;
                                                  const analitosCheckedEstudio =
                                                      estudio.analito.filter(
                                                          (a) => a.checked,
                                                      ).length;
                                                  const isCheckedEstudio =
                                                      analitosCheckedEstudio ===
                                                          totalAnalitosEstudio || estudio.checked;
                                                  const isIndeterminateEstudio =
                                                      analitosCheckedEstudio > 0 &&
                                                      analitosCheckedEstudio < totalAnalitosEstudio;
                                                  const analitosValidadosEstudio =
                                                      estudio.analito.filter(
                                                          (analito) =>
                                                              analito.isValidFromUI ??
                                                              analito.isValid,
                                                      ).length;
                                                  const validCheckedEstudio =
                                                      totalAnalitosEstudio > 0 &&
                                                      analitosValidadosEstudio ===
                                                          totalAnalitosEstudio;
                                                  const validIndeterminateEstudio =
                                                      analitosValidadosEstudio > 0 &&
                                                      analitosValidadosEstudio <
                                                          totalAnalitosEstudio;
                                                  const columnsEstudio = columns.map((column) =>
                                                      column.nombre === 'isValid' &&
                                                      sliceActions.toggleAllValidado
                                                          ? {
                                                                ...column,
                                                                renderHeader: (
                                                                    <Checkbox
                                                                        checked={
                                                                            validCheckedEstudio
                                                                        }
                                                                        disabled={estudio.analito.every(
                                                                            (analito) =>
                                                                                analito.isValid,
                                                                        )}
                                                                        indeterminate={
                                                                            validIndeterminateEstudio
                                                                        }
                                                                        label={column.header}
                                                                        labelClassName="text-inherit"
                                                                        name={`toggleAllValidado-${orden.ordenId}-${estudio.estudioId}`}
                                                                        onChange={(checked) =>
                                                                            dispatch(
                                                                                sliceActions.toggleAllValidado!(
                                                                                    {
                                                                                        ordenId:
                                                                                            orden.ordenId,
                                                                                        estudioId:
                                                                                            estudio.estudioId,
                                                                                        checked,
                                                                                    },
                                                                                ),
                                                                            )
                                                                        }
                                                                    />
                                                                ),
                                                            }
                                                          : column,
                                                  );

                                                  return (
                                                      <div
                                                          key={estudio.estudioId}
                                                          className="w-full ml-6 mb-8">
                                                          <div className="flex items-center gap-3 ml-4">
                                                              {!readOnly && (
                                                                  <Checkbox
                                                                      name="estudioId"
                                                                      checked={isCheckedEstudio}
                                                                      ref={(el) => {
                                                                          externalFocusNav?.register(
                                                                              `estudio-${orden.ordenId}-${estudio.estudioId}`,
                                                                              el,
                                                                              orden.ordenId.toString(),
                                                                          );
                                                                      }}
                                                                      onKeyDown={(e) => {
                                                                          externalFocusNav?.handleKeyDown(
                                                                              e,
                                                                              `estudio-${orden.ordenId}-${estudio.estudioId}`,
                                                                          );
                                                                          if (e.key === 'Enter') {
                                                                              e.preventDefault();
                                                                              handleToggleEstudio(
                                                                                  orden.ordenId,
                                                                                  estudio.estudioId,
                                                                              );
                                                                          }
                                                                      }}
                                                                      indeterminate={
                                                                          isIndeterminateEstudio
                                                                      }
                                                                      onChange={() =>
                                                                          handleToggleEstudio(
                                                                              orden.ordenId,
                                                                              estudio.estudioId,
                                                                          )
                                                                      }
                                                                  />
                                                              )}
                                                              <Text
                                                                  className="font-medium text-xs text-base-700"
                                                                  custom
                                                                  text="Número de versión:"
                                                              />
                                                              <Text
                                                                  className="font-normal text-xs text-base-700"
                                                                  custom
                                                                  text={estudio.noVersion.toString()}
                                                              />
                                                              <Text
                                                                  className="font-medium text-xs text-base-700"
                                                                  custom
                                                                  text="Estudio:"
                                                              />
                                                              <Text
                                                                  className="font-normal text-xs text-base-700"
                                                                  custom
                                                                  text={estudio.descripcion.toString()}
                                                              />
                                                          </div>
                                                          <div className="ml-8">
                                                              <Table
                                                                  columns={columnsEstudio}
                                                                  customOrder={columnOrder}
                                                                  data={estudio.analito.map(
                                                                      (analito) => ({
                                                                          ...analito,
                                                                          ordenId: orden.ordenId,
                                                                          estudioId:
                                                                              estudio.estudioId,
                                                                          isValidFromUI:
                                                                              analito.isValidFromUI ??
                                                                              analito.isValid,
                                                                          checked: analito.checked,
                                                                      }),
                                                                  )}
                                                                  headerClassName={tipoStyle.badge}
                                                                  handleDrop={handleDrop}
                                                                  handleManagerDragOver={
                                                                      handleManagerDragOver
                                                                  }
                                                                  handleManagerDragStart={
                                                                      handleManagerDragStart
                                                                  }
                                                              />
                                                          </div>
                                                      </div>
                                                  );
                                              })}
                                          </div>
                                      );
                                  }
                                : undefined
                        }
                    />
                )}
            </div>
            {effectiveResponse.data.results.length > 0 && !readOnly && showFooterControls && (
                <div className="flex flex-row items-center justify-between min-h-9">
                    <ModalAuthenticateConfirmAction
                        onClose={() => setShowModalAuthenticate(false)}
                        onConfirm={handleGuardar}
                        title="Guardar cambios"
                        description="Ingresa tu contraseña para confirmar la acción"
                        isOpen={showModalAuthenticate}
                        loading={loading?.guardar}
                    />
                    <ModalAuthenticateConfirmAction
                        onClose={() => setShowDevalidateModalAuthenticate(false)}
                        onConfirm={handleDesvalidar}
                        title="Desvalidar resultados"
                        description="Ingresa tu contraseña para confirmar la acción"
                        isOpen={showDevalidateModalAuthenticate}
                        loading={loading?.desvalidar}
                    />
                    <Modal
                        onClose={onCloseCommentModal}
                        isOpen={showCommentModal}
                        sizeWidthModal={400}>
                        <Text
                            className="text-center text-base-700 font-medium text-xl"
                            custom
                            text={`${selector.selectedAnalito?.comentario ? 'Editar' : 'Agregar'} comentario`}
                        />
                        <Divider className="mt-2 mb-2" />
                        <textarea
                            className="w-full h-32 border border-base-200 rounded-md p-2 focus:outline-none focus:ring-0"
                            placeholder="Escribe tu comentario aquí..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                        />
                        <div className="flex justify-end mt-4">
                            <Button
                                text="Aceptar"
                                onClick={handleSetComment}
                                className="text-base-700 hover:bg-base-500 hover:text-base-300"
                                loading={false}
                            />
                        </div>
                    </Modal>
                    <ModalAuthenticateConfirmAction
                        onClose={() => setShowCancelModal(false)}
                        onConfirm={(password, reason) => {
                            dispatch(
                                sliceActions.cancelarOrden!({
                                    id: selectedOrdenId!,
                                    data: {
                                        password,
                                        data: { motivoCancelacion: reason || null },
                                    },
                                }),
                            );
                        }}
                        title="Cancelar orden"
                        description="Ingresa tu contraseña para confirmar la acción"
                        isOpen={showCancelModal}
                        loading={loading?.cancelar}
                        isReasonVisible
                    />
                    <Modal
                        onClose={() => setShowAssistModal(false)}
                        isOpen={showAssistModal}
                        sizeWidthModal={400}>
                        <Text
                            className="text-center text-base-700 font-medium text-xl mb-5"
                            custom
                            text="Asistió orden"
                        />
                        <Text
                            className="text-base-700 font-medium text-sm mt-2"
                            custom
                            text="Folio orden"
                        />
                        <Input
                            className="w-full mt-2"
                            placeholder="Escribe el folio aquí..."
                            value={folioTextFromAssistModal}
                            onChange={(e) => setFolioTextFromAssistModal(e.target.value)}
                            name="folioAssist"
                        />
                        <div className="flex justify-end mt-4">
                            <Button
                                text="Guardar"
                                loading={loading?.asistir}
                                onClick={() =>
                                    dispatch(sliceActions.asistirOrden!(folioTextFromAssistModal))
                                }
                                className="text-base-700 hover:bg-base-500 hover:text-base-300"
                            />
                        </div>
                    </Modal>
                    {!readOnly && showFooterControls && (
                        <>
                            <div className="flex items-center gap-2">
                                <Pagination
                                    currentPage={info.currentPage}
                                    totalPages={info.pages}
                                    itemsPerPage={info.pageSize}
                                    totalItems={info.count}
                                    onPageChange={onPageChange}
                                    onItemsPerPageChange={onItemsPerPageChange}
                                    itemsPerPageOptions={pageSizeOptions}
                                />
                                <Svg
                                    className="block translate-y-px text-base-700"
                                    name="refresh"
                                    tooltip="Refrescar"
                                    onClick={() => onRefresh()}
                                />
                                {sliceActions.setUpdatetOrderColumns &&
                                    sliceActions.updateOrderColumnsVisibility && (
                                        <ColumnManager
                                            columns={columns}
                                            columnOrder={columnOrder}
                                            onReorder={setColumnOrder}
                                            onSaveColumns={(updatedColumns) => {
                                                const preferences =
                                                    toColumnPreferences(updatedColumns);
                                                if (
                                                    preferences.length > 0 &&
                                                    sliceActions.setUpdatetOrderColumns
                                                ) {
                                                    dispatch(
                                                        sliceActions.setUpdatetOrderColumns(
                                                            preferences,
                                                        ),
                                                    );
                                                }
                                            }}
                                            onToggleColumn={(column, visible) => {
                                                const id = column.vistaColumnaId;
                                                if (
                                                    typeof id === 'number' &&
                                                    Number.isInteger(id) &&
                                                    sliceActions.updateOrderColumnsVisibility
                                                ) {
                                                    dispatch(
                                                        sliceActions.updateOrderColumnsVisibility({
                                                            id,
                                                            visible,
                                                        }),
                                                    );
                                                }
                                            }}
                                        />
                                    )}
                            </div>
                            <div className="flex items-center gap-3 mr-4">
                                {sliceActions.devalidateOrdenesMultiples && (
                                    <Button
                                        onClick={() => setShowDevalidateModalAuthenticate(true)}
                                        text="Desvalidar"
                                        typeButton="tertiary"
                                        disabled={selector.updatedOrdenesMultiples.length === 0}
                                        loading={loading?.desvalidar}
                                    />
                                )}
                                {sliceActions.validateAll && (
                                    <Button
                                        onClick={() => dispatch(sliceActions.validateAll!())}
                                        text="Seleccionar con resultados"
                                        typeButton="secondary"
                                        disabled={todosValidados}
                                    />
                                )}
                                {sliceActions.updateOrdenesMultiples && (
                                    <Button
                                        onClick={() => setShowModalAuthenticate(true)}
                                        text="Guardar"
                                        typeButton="primary"
                                        disabled={selector.updatedOrdenesMultiples.length === 0}
                                        loading={loading?.guardar}
                                    />
                                )}
                            </div>
                        </>
                    )}
                </div>
            )}
        </>
    );
};
