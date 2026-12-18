import { useId } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import {
    fragmentacionesColumns,
    biometriaColumns,
    componentesColumns,
    transfusionesColumns,
    solicitudesCompatibilidadColumns,
    reservacionesColumns,
    movimientosColumns,
} from './Columns';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import { TRAZABILIDAD_TABS } from 'models/bancoDeSangre/trazabilidadBolsas';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import type { RootState } from 'store/index';
import type { _Column } from 'models/components/table';

const tabs = TRAZABILIDAD_TABS;

const createTabContent = <T extends object>(
    state: { response: _ResponseApiData<T> | null; loading: boolean },
    columns: _Column<T>[],
) => ({
    ...state,
    table: (
        <Table
            columns={columns}
            data={state.response?.data.results ?? []}
            loading={state.loading}
        />
    ),
});

export const TrazabilidadBolsasTabs = () => {
    const dispatch = useDispatch();
    const id = useId();
    const {
        searchBolsaProps,
        fragmentaciones,
        biometria,
        biologiaMolecular,
        serologia,
        grupoABO,
        pruebasCruzadasEritrocitos,
        componentes,
        transfusiones,
        solicitudesCompatibilidad,
        reservaciones,
        movimientos,
        tabActivo,
    } = useSelector((state: RootState) => state.bancoDeSangre.trazabilidadBolsas);
    const tabContent = {
        Fragmentaciones: createTabContent(fragmentaciones, fragmentacionesColumns),
        Biometría: createTabContent(biometria, biometriaColumns),
        'Biología molecular': createTabContent(biologiaMolecular, biometriaColumns),
        Serología: createTabContent(serologia, biometriaColumns),
        'Grupo ABO directa inversa RH': createTabContent(grupoABO, biometriaColumns),
        'Pruebas cruzadas eritrocitos': createTabContent(
            pruebasCruzadasEritrocitos,
            biometriaColumns,
        ),
        Componentes: createTabContent(componentes, componentesColumns),
        Transfusiones: createTabContent(transfusiones, transfusionesColumns),
        'Solicitudes compatibilidad': createTabContent(
            solicitudesCompatibilidad,
            solicitudesCompatibilidadColumns,
        ),
        Reservaciones: createTabContent(reservaciones, reservacionesColumns),
        Movimientos: createTabContent(movimientos, movimientosColumns),
    };
    const { response, loading, table } = tabContent[tabActivo];

    const search = (page: number, pageSize: number) => {
        if (searchBolsaProps !== null) {
            dispatch(
                actions.bancoDeSangre.trazabilidadBolsas.buscarTab({
                    ...searchBolsaProps,
                    page,
                    pageSize,
                }),
            );
        }
    };
    const selectTab = (index: number) => {
        const label = tabs[index];
        if (!label) return;
        dispatch(actions.bancoDeSangre.trazabilidadBolsas.setTabActivo(label));
        search(1, 100);
        document.getElementById(`${id}-tab-${index}`)?.focus();
    };
    const hasSearch = Object.values(tabContent).some(
        ({ response, loading }) => response !== null || loading,
    );
    if (!hasSearch)
        return (
            <Text
                className="text-base-700 text-sm text-center"
                custom
                text="No hay datos con la búsqueda realizada."
            />
        );
    const info = response?.data.info;
    const hasResults = Boolean(response?.data.results.length);

    return (
        <div className="flex min-h-0 flex-1 flex-col gap-2">
            <div
                role="tablist"
                aria-label="Trazabilidad de la bolsa"
                className="flex shrink-0 gap-1 overflow-x-auto border-b border-base-200 pb-2">
                {tabs.map((label, index) => (
                    <Button
                        key={label}
                        id={`${id}-tab-${index}`}
                        role="tab"
                        aria-selected={tabActivo === label}
                        aria-controls={`${id}-panel`}
                        tabIndex={tabActivo === label ? 0 : -1}
                        typeButton={tabActivo === label ? 'secondary' : 'outline'}
                        className="shrink-0 whitespace-nowrap"
                        text={label}
                        onClick={() => selectTab(index)}
                        onKeyDown={(event) => {
                            const navigation: Record<string, number> = {
                                ArrowRight: (index + 1) % tabs.length,
                                ArrowLeft: (index + tabs.length - 1) % tabs.length,
                                Home: 0,
                                End: tabs.length - 1,
                            };
                            const next = navigation[event.key];
                            if (next === undefined) return;
                            event.preventDefault();
                            selectTab(next);
                        }}
                    />
                ))}
            </div>
            <div
                id={`${id}-panel`}
                role="tabpanel"
                aria-labelledby={`${id}-tab-${tabs.indexOf(tabActivo)}`}
                tabIndex={0}
                className="flex min-h-0 flex-1 flex-col gap-2">
                {hasResults ? (
                    table
                ) : (
                    <Text
                        className="text-base-700 text-sm text-center"
                        custom
                        text={
                            loading
                                ? 'Realizando búsqueda...'
                                : 'No hay datos con la búsqueda realizada.'
                        }
                    />
                )}
                {hasResults && info && (
                    <div className="flex flex-wrap items-center gap-2">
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
                    </div>
                )}
            </div>
        </div>
    );
};
