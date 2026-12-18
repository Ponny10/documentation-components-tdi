import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Button from 'components/Button';
import { Svg } from 'components/Svg';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type {
    _EgresoExternoPuestoSangrado,
    _EgresoExternoPuestoSangradoForm,
} from 'models/bancoDeSangre/egresosExternosPuestoSangrado';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { pageSizeOptions } from 'utils/constants';
import { GetEgresosExternosPuestoSangradoColumns } from './Columns';
import { ModalEgresoPuestoSangrado } from './ModalEgresoPuestoSangrado';
import { mapEgresoPuestoSangradoToForm } from './helpers';
import type { _EgresoExternoPuestoSangradoSchema } from './schema';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import ColumnManager from 'components/ColumnManager';

const optionFromCatalog = (items: _ItemCatalog[]) =>
    items.map((item) => ({
        label: item.descripcion,
        value: item.id,
    }));

export default function EgresosExternosPuestoSangradoPage() {
    const dispatch = useDispatch();
    const { user, unidadMedica } = useSelector((state: RootState) => state.auth.log);
    const { combos, response, savedAt, savedEgresoId, scannedUnit, scannedUnitAt, selected } =
        useSelector((state: RootState) => state.bancoDeSangre.egresosExternosPuestoSangrado);
    const {
        data: { info, results },
    } = response;
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [showPrintModal, setShowPrintModal] = useState(false);
    const [readOnly, setReadOnly] = useState(false);
    const [form, setForm] = useState<_EgresoExternoPuestoSangradoForm | null>(null);

    const userName = useMemo(
        () =>
            `${user.usuario.nombre} ${user.usuario.apPaterno} ${user.usuario.apMaterno}`
                .replace(/\s+/g, ' ')
                .trim(),
        [user],
    );

    const emptyForm = useCallback(
        (): _EgresoExternoPuestoSangradoForm => ({
            envia: userName || user.clave,
            unidadMedicaOrigenLabel: `${unidadMedica.clave} - ${unidadMedica.descripcion}`.trim(),
            unidadMedicaDestinoFk: '',
            observaciones: '',
            detalles: [],
        }),
        [unidadMedica, user.clave, userName],
    );

    const loadItems = useCallback(
        (page = 1, pageSize = info.pageSize) => {
            dispatch(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.getSearch({
                    busqueda: search,
                    page,
                    pageSize,
                }),
            );
        },
        [dispatch, info.pageSize, search],
    );

    useEffect(() => {
        dispatch(actions.bancoDeSangre.egresosExternosPuestoSangrado.getCombos());
        dispatch(actions.bancoDeSangre.egresosExternosPuestoSangrado.getMotivosSalida());
    }, [dispatch]);

    useEffect(() => {
        dispatch(
            actions.bancoDeSangre.egresosExternosPuestoSangrado.getSearch({
                busqueda: search,
                page: 1,
                pageSize: info.pageSize,
            }),
        );
    }, [dispatch, info.pageSize, search]);

    useEffect(() => {
        if (!selected || !readOnly) return;
        setForm(mapEgresoPuestoSangradoToForm(selected));
        setShowModal(true);
    }, [readOnly, selected]);

    useEffect(() => {
        if (!savedAt) return;
        setShowModal(false);
        setForm(emptyForm());
        loadItems(1, info.pageSize);
        if (savedEgresoId) setShowPrintModal(true);
    }, [emptyForm, info.pageSize, loadItems, savedAt, savedEgresoId]);

    const closePrintModal = () => {
        setShowPrintModal(false);
        dispatch(actions.bancoDeSangre.egresosExternosPuestoSangrado.clearSavedEgresoId());
    };

    const printComprobante = () => {
        if (savedEgresoId) {
            dispatch(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.printComprobante(savedEgresoId),
            );
        }
        closePrintModal();
    };

    const openCreate = () => {
        setReadOnly(false);
        dispatch(actions.bancoDeSangre.egresosExternosPuestoSangrado.setSelected(null));
        dispatch(actions.bancoDeSangre.egresosExternosPuestoSangrado.getCombos());
        dispatch(actions.bancoDeSangre.egresosExternosPuestoSangrado.getMotivosSalida());
        setForm(emptyForm());
        setShowModal(true);
    };

    const openView = useCallback(
        (row: _EgresoExternoPuestoSangrado) => {
            setReadOnly(true);
            dispatch(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.getById(
                    row.egresoExternoPuestoSangradoId,
                ),
            );
        },
        [dispatch],
    );

    const printRowComprobante = useCallback(
        (row: _EgresoExternoPuestoSangrado) => {
            dispatch(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.printComprobante(
                    row.egresoExternoPuestoSangradoId,
                ),
            );
        },
        [dispatch],
    );

    const viewRowComprobante = useCallback(
        (row: _EgresoExternoPuestoSangrado) => {
            dispatch(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.viewComprobante(
                    row.egresoExternoPuestoSangradoId,
                ),
            );
        },
        [dispatch],
    );

    const scanAvailableUnit = useCallback(
        (bolsa: string) => {
            dispatch(actions.bancoDeSangre.egresosExternosPuestoSangrado.scanAvailableUnit(bolsa));
        },
        [dispatch],
    );

    const submit = (values: _EgresoExternoPuestoSangradoSchema) => {
        const unidadMedicaOrigenFk =
            combos.unidadMedica.find((item) => item.descripcion.startsWith(unidadMedica.clave))
                ?.id ?? 0;

        if (!unidadMedicaOrigenFk) {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'No fue posible obtener la unidad médica origen.',
                    type: 'error',
                }),
            );
            return;
        }

        dispatch(
            actions.bancoDeSangre.egresosExternosPuestoSangrado.create({
                envia: values.envia,
                unidadMedicaOrigenFk,
                unidadMedicaDestinoFk: Number(values.unidadMedicaDestinoFk),
                observaciones: values.observaciones || null,
                detalles: values.detalles.map((detalle) => ({
                    bolsaFk: detalle.bolsaFk,
                    fragmentacionFk: detalle.fragmentacionFk ?? null,
                    motivoSalidaFk: Number(detalle.motivoSalidaFk),
                    temperatura: detalle.temperatura ? Number(detalle.temperatura) : null,
                })),
            }),
        );
    };

    const columns = useMemo(
        () =>
            GetEgresosExternosPuestoSangradoColumns({
                onPrint: printRowComprobante,
                onView: openView,
                onViewPrint: viewRowComprobante,
            }),
        [openView, printRowComprobante, viewRowComprobante],
    );

    const {
        columnOrder,
        setColumnOrder,
    } = useColumnManager(columns);

    return (
        <div className="flex flex-col h-full p-4 gap-4">
            <div className="flex flex-col gap-3 bg-white rounded-sm shadow p-4">
                <div className="flex items-center justify-between">
                    <Text
                        className="text-2xl text-base-700 font-semibold"
                        custom
                        text="Egresos Externos Puesto de Sangrado"
                        type="h2"
                    />
                    <Button
                        onClick={openCreate}
                        svgName="add"
                        text="Agregar egreso externo puesto de sangrado"
                    />
                </div>
                <Divider />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <Input
                        label="Buscar"
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Egreso, envía, destino..."
                        value={search}
                        name={''}
                    />
                </div>
            </div>

            <div className="flex-1 min-h-0 bg-white rounded-sm shadow">
                <Table data={results} columns={columns} />
            </div>

            <div className="bg-white px-3 py-2 flex gap-2">
                <Pagination
                    currentPage={info.currentPage}
                    itemsPerPage={info.pageSize}
                    itemsPerPageOptions={pageSizeOptions}
                    onItemsPerPageChange={(pageSize) => {
                        dispatch(
                            actions.bancoDeSangre.egresosExternosPuestoSangrado.setPageSize(
                                pageSize,
                            ),
                        );
                        loadItems(1, pageSize);
                    }}
                    onPageChange={(page) => {
                        dispatch(
                            actions.bancoDeSangre.egresosExternosPuestoSangrado.setCurrentPage(
                                page,
                            ),
                        );
                        loadItems(page, info.pageSize);
                    }}
                    totalItems={info.count}
                    totalPages={info.pages}
                />
                <Svg
                    className="text-base-700"
                    name="refresh"
                    tooltip="Refrescar"
                    onClick={() => loadItems(info.currentPage, info.pageSize)}
                />
                <ColumnManager
                    columns={columns}
                    columnOrder={columnOrder}
                    onReorder={setColumnOrder}
                />
            </div>

            {form && (
                <ModalEgresoPuestoSangrado
                    defaultValues={form}
                    isOpen={showModal}
                    motivoSalidaOptions={optionFromCatalog(combos.motivoSalida)}
                    onClose={() => setShowModal(false)}
                    onScanUnidad={scanAvailableUnit}
                    onSubmit={submit}
                    readOnly={readOnly}
                    scannedUnit={scannedUnit}
                    scannedUnitAt={scannedUnitAt}
                    unidadMedicaOptions={optionFromCatalog(combos.unidadMedica)}
                />
            )}

            <Modal isOpen={showPrintModal} onClose={closePrintModal} sizeWidthModal={520}>
                <div className="flex flex-col gap-4 p-2">
                    <Text
                        className="text-xl font-semibold text-base-700"
                        custom
                        text="Imprimir comprobante"
                        type="h2"
                    />
                    <Divider />
                    <Text
                        className="text-base-700"
                        custom
                        text="¿Desea imprimir el comprobante de ENVÍO DE COMPONENTES DEL CENTRO DE COLECTA AL BANCO DE SANGRE?"
                    />
                    <div className="flex justify-end gap-3 pt-2">
                        <Button onClick={closePrintModal} text="No" typeButton="outline" />
                        <Button onClick={printComprobante} text="Sí" />
                    </div>
                </div>
            </Modal>
        </div>
    );
}
