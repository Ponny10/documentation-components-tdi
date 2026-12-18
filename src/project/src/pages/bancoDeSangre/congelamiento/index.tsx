import { useEffect, useMemo, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { congelamientosMock } from 'mocks/bancoDeSangre/congelamientos';
import { GetCongelamientoColumns } from './Columns';
import { ModalCongelamiento } from './ModalCongelamiento';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import type { _Congelamiento } from 'models/bancoDeSangre/congelamiento';
import type { _Option } from 'models/components/select';
import type { _SchemaCongelamiento } from './schemaCongelamiento';
import type { RootState } from 'store/index';
import usePagination from 'utils/hooks/pagination';

const toOptions = <T extends { id: number; label: string }>(items: T[]): _Option[] =>
    items.map(({ id, label }) => ({ label, value: id }));

export default function CongelamientoPage() {
    const dispatch = useDispatch();
    const [items, setItems] = useState<_Congelamiento[]>(() => [...congelamientosMock]);
    const [selected, setSelected] = useState<_Congelamiento>();
    const [bolsa, setBolsa] = useState('');
    const [isDelete, setIsDelete] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const componentesCatalog = useSelector(
        (state: RootState) =>
            state.administracion.catalogos.componenteReducer.response.data.results,
    );
    const tanquesCatalog = useSelector(
        (state: RootState) => state.administracion.catalogos.tanquesReducer.response.data.results,
    );
    const cajonesCatalog = useSelector(
        (state: RootState) => state.administracion.catalogos.cajonesReducer.response.data.results,
    );
    const racksCatalog = useSelector(
        (state: RootState) => state.administracion.catalogos.racksReducer.response.data.results,
    );
    const posicionesCatalog = useSelector(
        (state: RootState) =>
            state.administracion.catalogos.posicionesReducer.response.data.results,
    );
    const pagination = usePagination(items, { initialItemsPerPage: 10 });

    useEffect(() => {
        const params = { busqueda: '', page: 1, pageSize: 1000 };

        dispatch(actions.administracion.catalogos.componenteActions.getSearchComponente(params));
        dispatch(actions.administracion.catalogos.tanquesActions.getSearchTanque(params));
        dispatch(actions.administracion.catalogos.cajonesActions.getSearchCajon(params));
        dispatch(actions.administracion.catalogos.racksActions.getSearchRack(params));
        dispatch(actions.administracion.catalogos.posicionesActions.getSearchPosicion(params));
    }, [dispatch]);

    const componentes = useMemo(
        () =>
            toOptions(
                componentesCatalog.map((item) => ({
                    id: item.componenteId,
                    label: `${item.clave ? `${item.clave} - ` : ''}${item.descripcion ?? ''}`,
                })),
            ),
        [componentesCatalog],
    );
    const tanques = useMemo(
        () =>
            toOptions(
                tanquesCatalog.map((item) => ({
                    id: item.tanqueId,
                    label: item.descripcion || item.clave || String(item.tanqueId),
                })),
            ),
        [tanquesCatalog],
    );
    const cajones = useMemo(
        () =>
            toOptions(
                cajonesCatalog.map((item) => ({
                    id: item.tanqueCajonId,
                    label: item.descripcion || item.clave || String(item.tanqueCajonId),
                })),
            ),
        [cajonesCatalog],
    );
    const racks = useMemo(
        () =>
            toOptions(
                racksCatalog.map((item) => ({
                    id: item.rackId,
                    label: item.clave || String(item.rackId),
                })),
            ),
        [racksCatalog],
    );
    const posiciones = useMemo(
        () =>
            toOptions(
                posicionesCatalog.map((item) => ({
                    id: item.rackPosicionId,
                    label: item.descripcion || item.clave || String(item.rackPosicionId),
                })),
            ),
        [posicionesCatalog],
    );

    const openAdd = () => {
        setIsDelete(false);
        setSelected(undefined);
        setBolsa(`BOL-${String(Date.now()).slice(-8)}`);
        setShowModal(true);
    };

    const openDetails = (row: _Congelamiento) => {
        setIsDelete(false);
        setSelected(row);
        setBolsa(row.bolsa);
        setShowModal(true);
    };

    const openDelete = (row: _Congelamiento) => {
        setIsDelete(true);
        setSelected(row);
        setBolsa(row.bolsa);
        setShowModal(true);
    };

    const deleteSelected = () => {
        if (!selected) return;
        setItems((current) =>
            current.filter((item) => item.congelamientoId !== selected.congelamientoId),
        );
        setShowModal(false);
    };

    const save = (data: _SchemaCongelamiento) => {
        const existingId = selected?.congelamientoId;
        const congelamientoId =
            existingId ?? Math.max(0, ...items.map((item) => item.congelamientoId)) + 1;
        const getLabel = (options: _Option[], id: number, fallback = '') =>
            options.find((option) => Number(option.value) === id)?.label ?? fallback;
        const componente = componentesCatalog.find(
            (item) => item.componenteId === data.componenteFk,
        );
        const next: _Congelamiento = {
            ...data,
            congelamientoId,
            folio: selected?.folio ?? `CONG-${String(congelamientoId).padStart(4, '0')}`,
            componente:
                componente?.clave ??
                componente?.descripcion ??
                selected?.componente ??
                String(data.componenteFk),
            tanque: getLabel(tanques, data.tanqueFk, selected?.tanque),
            cajon: getLabel(cajones, data.cajonFk, selected?.cajon),
            rack: getLabel(racks, data.rackFk, selected?.rack),
            posicion: getLabel(posiciones, data.posicionFk, selected?.posicion),
        };

        setItems((current) =>
            existingId
                ? current.map((item) => (item.congelamientoId === existingId ? next : item))
                : [next, ...current],
        );
        setShowModal(false);
    };

    const columns = useMemo(
        () =>
            GetCongelamientoColumns({
                onDelete: openDelete,
                onDetails: openDetails,
            }),
        [],
    );

    return (
        <div className="flex h-full flex-col gap-2">
            <div className="flex gap-2 p-2">
                <Button onClick={openAdd} svgName="add" text="Agregar detalles" />
            </div>
            <div className="flex min-h-0 flex-1 flex-col">
                <div className="min-h-0 flex-1">
                    <Table columns={columns} data={pagination.paginatedData} />
                </div>
            </div>
            <div className="rounded-sm bg-white px-2 py-2 shadow">
                <div className="flex flex-wrap items-center gap-2">
                    <Pagination
                        currentPage={pagination.currentPage}
                        itemsPerPage={pagination.itemsPerPage}
                        itemsPerPageOptions={pagination.itemsPerPageOptions}
                        onItemsPerPageChange={pagination.onItemsPerPageChange}
                        onPageChange={pagination.onPageChange}
                        totalItems={pagination.totalItems}
                        totalPages={pagination.totalPages}
                    />
                    <Svg
                        className="text-base-700"
                        name="refresh"
                        tooltip="Refrescar"
                        onClick={() => setItems([...congelamientosMock])}
                    />
                </div>
            </div>
            <ModalCongelamiento
                bolsa={bolsa}
                cajones={cajones}
                catalog={selected}
                componentes={componentes}
                isDelete={isDelete}
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                onDelete={deleteSelected}
                onSave={save}
                posiciones={posiciones}
                racks={racks}
                tanques={tanques}
            />
        </div>
    );
}
