import { useCallback, useEffect, useMemo } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { resolveEndpointVersion } from 'utils/apiEndpoints';
import { GetPacienteColumns } from './PacienteColumns';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import { Divider } from 'components/Divider';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _Column } from 'models/components/table';
import type { _PacienteSelect } from 'models/laboratorio/orden';
import type { RootState } from 'store/index';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { Table } from 'components/Table';
import { Svg } from 'components/Svg';
import { Pagination } from 'components/Pagination';
import ColumnManager from 'components/ColumnManager';
import { toColumnPreferences } from 'utils/mappers/baseCatalogs';
import { pageSizeOptions } from 'src/utils/constants';

type _ModalPacienteProps = {
    isModalPacienteOpen: boolean;
    onCloseModal: () => void;
    onSelectPaciente: (paciente: any) => void;
};

export const ModalPaciente = ({
    isModalPacienteOpen,
    onCloseModal,
    onSelectPaciente,
}: _ModalPacienteProps) => {
    const mostrarFiltrosAfiliacion = resolveEndpointVersion('paciente', 'create') === undefined;
    const {
        filterPaciente,
        orderColumnsPacientes,
        paciente: { data },
    } = useSelector((state: RootState) => state.laboratorio.orden);
    const { sexoList } = useSelector(
        (state: RootState) => state.administracion.catalogos.sexoReducer,
    );

    const { info, results } = data;

    const dispatch = useDispatch();

    useEffect(() => {
        if (sexoList.length > 0) return;
        dispatch(actions.administracion.catalogos.sexoActions.getSexoList());
    }, []);

    const _search = useCallback(() => {
        dispatch(
            actions.laboratorio.orden.getPacienteSearch({
                ...filterPaciente,
                page: info.currentPage || 1,
                pageSize: info.pageSize || 10,
            }),
        );
    }, [dispatch, info.currentPage, info.pageSize, filterPaciente]);

    const { debounced } = useDebounce(_search, 300);

    useEffect(() => {
        debounced();
    }, [debounced, info.currentPage, info.pageSize, filterPaciente]);

    const handlePageChange = (newPage: number) =>
        dispatch(actions.laboratorio.orden.setCurrentPagePaciente(newPage));

    const handleRefresh = () => {
        if (info.currentPage === 1) {
            debounced();
        } else {
            handlePageChange(1);
        }
    };

    const handleItemsPerPageChange = (newSize: number) => {
        dispatch(actions.laboratorio.orden.setPageSizePaciente(newSize));
        dispatch(actions.laboratorio.orden.setCurrentPagePaciente(1));
    };

    const columns: _Column<_PacienteSelect>[] = useMemo(
        () =>
            GetPacienteColumns({
                orderColumns: mostrarFiltrosAfiliacion
                    ? orderColumnsPacientes
                    : orderColumnsPacientes?.filter(
                          ({ nombre }) => !['nss', 'idee'].includes(nombre.toLowerCase()),
                      ),
                setPacienteSelect: onSelectPaciente,
            }),
        [orderColumnsPacientes, onSelectPaciente, mostrarFiltrosAfiliacion],
    );

    const {
        columnOrder,
        setColumnOrder,
        handleDrop,
        handleManagerDragOver,
        handleManagerDragStart,
    } = useColumnManager(columns);

    return (
        <Modal
            isOpen={isModalPacienteOpen}
            onClose={onCloseModal}
            styleContainer={{ zIndex: 4 }}
            sizeWidthModal={1200}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text="Seleccionar paciente"
            />
            <Divider className="mt-3 mb-3" />
            <div
                className={`grid auto-rows-auto gap-2 ${mostrarFiltrosAfiliacion ? 'grid-cols-6' : 'grid-cols-4'}`}>
                <Input
                    label="Nombre"
                    name="nombre"
                    maskType="nombrePersona"
                    placeholder="Nombre del paciente"
                    value={filterPaciente.nombre}
                    onChange={(e) =>
                        dispatch(actions.laboratorio.orden.setFilters({ nombre: e.target.value }))
                    }
                />
                {mostrarFiltrosAfiliacion && (
                    <Input
                        label="NSS"
                        name="nss"
                        placeholder="NSS"
                        value={filterPaciente.nss}
                        onChange={(e) =>
                            dispatch(actions.laboratorio.orden.setFilters({ nss: e.target.value }))
                        }
                    />
                )}
                <Input
                    label="Clave"
                    name="clave"
                    placeholder="Clave"
                    value={filterPaciente.clave}
                    onChange={(e) =>
                        dispatch(actions.laboratorio.orden.setFilters({ clave: e.target.value }))
                    }
                />
                <Input
                    label="Curp"
                    name="curp"
                    placeholder="Curp"
                    value={filterPaciente.curp}
                    onChange={(e) =>
                        dispatch(actions.laboratorio.orden.setFilters({ curp: e.target.value }))
                    }
                />
                {mostrarFiltrosAfiliacion && (
                    <Input
                        label="IDEE"
                        name="idee"
                        placeholder="IDEE"
                        value={filterPaciente.idee}
                        onChange={(e) =>
                            dispatch(actions.laboratorio.orden.setFilters({ idee: e.target.value }))
                        }
                    />
                )}
                <SelectConBusqueda
                    label="Sexo"
                    name="idSexo"
                    options={
                        sexoList
                            ? sexoList.map(({ descripcion, id }) => ({
                                  value: id,
                                  label: descripcion,
                              }))
                            : []
                    }
                    value={filterPaciente.idSexo}
                    onChange={(e) =>
                        dispatch(actions.laboratorio.orden.setFilters({ idSexo: Number(e) }))
                    }
                    placeholder="Seleccionar tipo orden"
                />
            </div>
            <div className="my-2 overflow-auto h-140">
                <Table
                    columns={columns}
                    customOrder={columnOrder}
                    data={results.map((pac): _PacienteSelect => ({
                        apMaterno: pac.apMaterno ?? '',
                        apPaterno: pac.apPaterno ?? '',
                        clave: pac.clave ?? '',
                        fechaNacimiento: pac.fechaNacimiento ?? '',
                        idee: pac.idee ?? '',
                        nombre: pac.nombre ?? '',
                        nss: pac.nss ?? '',
                        pacienteId: pac.pacienteId ?? 0,
                        sexo: pac.sexo,
                        sexoFk: pac.sexoFk ?? 0,
                    }))}
                    handleDrop={handleDrop}
                    handleManagerDragOver={handleManagerDragOver}
                    handleManagerDragStart={handleManagerDragStart}
                />
            </div>
            {results && results.length > 0 && (
                <div className="flex flex-row min-h-7 gap-2">
                    <Pagination
                        currentPage={info.currentPage}
                        totalPages={info.pages}
                        itemsPerPage={info.pageSize}
                        totalItems={info.count}
                        onPageChange={handlePageChange}
                        onItemsPerPageChange={handleItemsPerPageChange}
                        itemsPerPageOptions={pageSizeOptions}
                    />
                    <Svg
                        className="text-base-700"
                        name="refresh"
                        tooltip="Refrescar"
                        onClick={handleRefresh}
                    />
                    <ColumnManager
                        columns={columns}
                        columnOrder={columnOrder}
                        onReorder={setColumnOrder}
                        onSaveColumns={(updatedColumns) => {
                            const preferences = toColumnPreferences(updatedColumns);
                            if (preferences.length > 0) {
                                dispatch(
                                    actions.laboratorio.orden.setUpdatetOrderColumnsPaciente(
                                        preferences,
                                    ),
                                );
                            }
                        }}
                        onToggleColumn={(column, visible) => {
                            const id = column.vistaColumnaId;
                            if (typeof id === 'number' && Number.isInteger(id)) {
                                dispatch(
                                    actions.laboratorio.orden.updateOrderColumnsVisibilityPaciente({
                                        id,
                                        visible,
                                    }),
                                );
                            }
                        }}
                    />
                </div>
            )}
        </Modal>
    );
};
