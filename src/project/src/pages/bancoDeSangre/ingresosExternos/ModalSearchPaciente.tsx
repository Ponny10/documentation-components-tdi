import { useCallback, useEffect, useMemo } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormSearchPaciente } from 'pages/dashboard/ingreso/form/FormSearchPaciente';
import { GetPacienteColumns } from 'pages/dashboard/ingreso/form/Columns';
import { pageSizeOptions } from 'utils/constants';
import { schemaBuscarPaciente } from 'pages/dashboard/ingreso/form/schemaBuscarPaciente';
import { useColumnManager } from 'utils/hooks/useColumnManager';
import { useDebounce } from 'utils/hooks/useDebounce';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import Modal from 'components/Modal';
import { Svg } from 'components/Svg';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente } from 'models/dashboard/ingreso/FormIngreso';
import type { AppDispatch, RootState } from 'store/index';

const contextId = 'ingresosExternos';

type _ModalSearchPacienteProps = {
    dispatch: AppDispatch;
    isOpen: boolean;
    onClose: () => void;
};

const emptyInfo = { count: 0, currentPage: 1, next: '', pages: 0, pageSize: 10, prev: '' };
const emptyOrderColumns: _OrderColumns[] = [];

export const ModalSearchPaciente = ({ dispatch, isOpen, onClose }: _ModalSearchPacienteProps) => {
    const context = useSelector((state: RootState) => state.searchPaciente[contextId]);
    const data = context?.data ?? { info: emptyInfo, results: [] };
    const orderColumns = context?.orderColumns ?? emptyOrderColumns;

    const methods = useForm({
        resolver: zodResolver(schemaBuscarPaciente),
        defaultValues: {
            tipoPaciente: 1,
            nss: '',
            agregadoMedico: '',
            idee: '',
            apellidoPaterno: '',
            apellidoMaterno: '',
            nombre: '',
        },
    });

    const values = useWatch({ control: methods.control });

    const handlerSearchPaciente = () => {
        dispatch(
            actions.searchPaciente.getSearchPaciente({
                contextId,
                ...values,
                page: data.info.currentPage,
                pageSize: data.info.pageSize,
            }),
        );
    };

    const search = useCallback(() => {
        if (isOpen) handlerSearchPaciente();
    }, [data.info.currentPage, data.info.pageSize, isOpen, values]);

    const { debounced } = useDebounce(search, 300);

    useEffect(() => {
        debounced();
    }, [debounced, values, data.info.currentPage, data.info.pageSize]);

    const columnsPaciente = useMemo(
        () =>
            GetPacienteColumns({
                orderColumns,
                selectPaciente: (paciente: _Paciente) => {
                    dispatch(
                        actions.bancoDeSangre.ingresosExternos.setPaciente({
                            pacienteFk: paciente.pacienteId ?? 0,
                            nombre: paciente.nombre ?? '',
                            primerApellido: paciente.apPaterno ?? '',
                            segundoApellido: paciente.apMaterno ?? '',
                        }),
                    );
                    dispatch(actions.searchPaciente.setPacienteSelected({ contextId, paciente }));
                    onClose();
                },
            }),
        [dispatch, onClose, orderColumns],
    );

    const { columnOrder, handleDrop, handleManagerDragOver, handleManagerDragStart } =
        useColumnManager(columnsPaciente);

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={900} sizeHeightModal={560}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text="Búsqueda de Paciente"
            />
            <Divider className="mt-3 mb-3" />
            <div className="flex flex-1 flex-col overflow-hidden">
                <Form methods={methods} onSubmit={() => {}}>
                    <FormSearchPaciente />
                </Form>
                {data.results.length > 0 && (
                    <div className="flex flex-col mt-2 overflow-auto">
                        <Table
                            data={data.results}
                            columns={columnsPaciente}
                            customOrder={columnOrder}
                            handleDrop={handleDrop}
                            handleManagerDragOver={handleManagerDragOver}
                            handleManagerDragStart={handleManagerDragStart}
                        />
                    </div>
                )}
            </div>
            {data.results.length > 0 && (
                <div className="min-h-7">
                    <div className="flex flex-wrap items-center gap-2">
                        <Pagination
                            currentPage={data.info.currentPage}
                            totalPages={data.info.pages}
                            itemsPerPage={data.info.pageSize}
                            totalItems={data.info.count}
                            onPageChange={(page) =>
                                dispatch(actions.searchPaciente.setCurrentPage({ contextId, page }))
                            }
                            onItemsPerPageChange={(size) => {
                                dispatch(actions.searchPaciente.setPageSize({ contextId, size }));
                                dispatch(actions.searchPaciente.setCurrentPage({ contextId, page: 1 }));
                            }}
                            itemsPerPageOptions={pageSizeOptions}
                        />
                        <Svg
                            className="text-base-700"
                            name="refresh"
                            tooltip="Refrescar"
                            onClick={() => {
                                dispatch(actions.searchPaciente.setCurrentPage({ contextId, page: 1 }));
                                handlerSearchPaciente();
                            }}
                        />
                    </div>
                </div>
            )}
        </Modal>
    );
};
