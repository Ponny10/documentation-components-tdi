import { useCallback, useEffect, useMemo, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions, type RootState } from 'store/slices';
import { ALMACEN_BOLSA_COLUMN_DEFINITIONS } from 'pages/bancoDeSangre/almacenBolsas/AlmacenBolsasColumns';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import { formatDateTime } from 'src/utils/formatDates';
import { Pagination } from 'components/Pagination';
import { Svg } from 'components/Svg';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import Modal from 'components/Modal';
import type { _AlmacenBolsa } from 'models/bancoDeSangre/almacenBolsas';
import type { _Column } from 'models/components/table';

interface ModalBuscarBolsasEgresoExternoProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (bags: _AlmacenBolsa[]) => void;
}

const rowId = (bag: _AlmacenBolsa) => bag.fragmentacionId ?? bag.referenciaId;

export const ModalBuscarBolsasEgresoExterno = ({
    isOpen,
    onClose,
    onAdd,
}: ModalBuscarBolsasEgresoExternoProps) => {
    const dispatch = useDispatch();
    const { bolsas } = useSelector((state: RootState) => state.bancoDeSangre.egresosExternos);
    const info = bolsas.response.data.info;
    const [bolsaClave, setBolsaClave] = useState('');
    const [temporarySelection, setTemporarySelection] = useState<_AlmacenBolsa[]>([]);

    const search = useCallback(
        (page: number, pageSize: number, clave = bolsaClave) =>
            dispatch(
                actions.bancoDeSangre.egresosExternos.searchBolsas({
                    almacen: true,
                    page,
                    pageSize,
                    BolsaClave: clave.trim() || undefined,
                    IsCaducado: false,
                }),
            ),
        [bolsaClave, dispatch],
    );

    useEffect(() => {
        if (!isOpen) return;
        setTemporarySelection(bolsas.selectedBags);
        search(1, info.pageSize);
    }, [isOpen]);

    const toggleBag = (bag: _AlmacenBolsa) => {
        const id = rowId(bag);
        setTemporarySelection((current) =>
            current.some((selected) => rowId(selected) === id)
                ? current.filter((selected) => rowId(selected) !== id)
                : [...current, bag],
        );
    };

    const columns = useMemo<_Column<_AlmacenBolsa>[]>(
        () => [
            {
                accessor: 'seleccionar',
                header: 'Seleccionar',
                sortable: false,
                width: '90px',
                render: (bag) => (
                    <Checkbox
                        name={`bolsa-${rowId(bag) ?? bag.clave ?? ''}`}
                        checked={temporarySelection.some(
                            (selected) => rowId(selected) === rowId(bag),
                        )}
                        onChange={() => toggleBag(bag)}
                    />
                ),
            },
            ...ALMACEN_BOLSA_COLUMN_DEFINITIONS.filter(({ field }) => field !== 'estatus').map(
                ({ field, nombre }) => ({
                    accessor: field,
                    field: String(field),
                    header: nombre,
                    render: (bag: _AlmacenBolsa) => {
                        const value = bag[field];
                        if (value === null || value === undefined || value === '') return '—';
                        if (field === 'fechaCaducidad') {
                            formatDateTime(value.toString());
                        }
                        if (typeof value === 'boolean') return value ? 'Sí' : 'No';
                        return String(value);
                    },
                }),
            ),
        ],
        [dispatch, temporarySelection],
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={1400}>
            <div className="flex max-h-[75vh] min-h-0 flex-col gap-2">
                <Text
                    className="text-center text-2xl font-semibold text-base-700"
                    custom
                    text="Seleccionar bolsas disponibles"
                />
                <Divider />
                <div className="flex items-end gap-2">
                    <Input
                        label="Clave de bolsa"
                        name="bolsaClave"
                        onChange={(event) => setBolsaClave(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                event.preventDefault();
                                search(1, info.pageSize);
                            }
                        }}
                        value={bolsaClave}
                        width={280}
                    />
                    <Svg
                        className="text-base-700 bg-base-200 rounded-md p-1 hover:cursor-pointer"
                        name="search"
                        tooltip="Buscar bolsa"
                        onClick={() => search(1, info.pageSize)}
                        size={36}
                    />
                </div>
                <div className="min-h-0 flex-1 overflow-hidden rounded-sm border border-base-200">
                    <Table
                        columns={columns}
                        data={bolsas.response.data.results}
                        loading={bolsas.loading}
                        maxHeight="55vh"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Pagination
                        currentPage={info.currentPage}
                        totalPages={Math.max(info.pages, 1)}
                        itemsPerPage={info.pageSize}
                        totalItems={info.count}
                        onPageChange={(page) => search(page, info.pageSize)}
                        onItemsPerPageChange={(pageSize) => search(1, pageSize)}
                    />
                    <Svg
                        className="text-base-700"
                        name="refresh"
                        tooltip="Refrescar"
                        onClick={() => search(info.currentPage, info.pageSize)}
                    />
                    <div className="ml-auto flex gap-2">
                        <Button text="Cancelar" onClick={onClose} typeButton="tertiary" />
                        <Button
                            disabled={temporarySelection.length === 0}
                            onClick={() => onAdd(temporarySelection)}
                            text="Agregar"
                            typeButton="primary"
                        />
                    </div>
                </div>
            </div>
        </Modal>
    );
};
