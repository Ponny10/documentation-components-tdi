import { useCallback, useEffect, useMemo, useState } from 'react';
import type { z } from 'zod';

import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { FormSearchPaciente } from 'pages/dashboard/ingreso/form/FormSearchPaciente';
import { pageSizeOptions } from 'src/utils/constants';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import { useSearchPaciente } from 'src/utils/hooks/useSearchPaciente';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import Modal from 'components/Modal';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import Button from 'components/Button';
import { Svg } from 'components/Svg';
import type { _Paciente } from 'models/dashboard/ingreso/FormIngreso';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { getSchemaBuscarPaciente } from 'pages/dashboard/ingreso/form/schemaBuscarPaciente';
import { GetPacienteColumns } from 'pages/dashboard/ingreso/form/Columns';
import { ModalPaciente } from 'pages/administracion/catalogos/paciente/ModalPaciente';

type _ModalSearchPacienteProps = {
    contextId: string;
    isOpen: boolean;
    onClose: () => void;
    allowAddPaciente?: boolean;
};

export const ModalSearchPacienteGeneral = ({
    contextId,
    isOpen,
    onClose,
    allowAddPaciente = true,
}: _ModalSearchPacienteProps) => {
    const [showAddPaciente, setShowAddPaciente] = useState(false);

    const {
        orderColumns: orderColumnsPaciente,
        data,
        setCurrentPage,
        setPageSize,
        setPacienteSelected,
        setShowModal,
        search,
    } = useSearchPaciente(contextId);

    const schema = getSchemaBuscarPaciente();
    const methods = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
        resolver: zodResolver(schema),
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

    const values = useWatch({
        control: methods.control,
    });

    const handlerSearchPaciente = () => {
        const parsed = schema.safeParse(values);
        if (!parsed.success) return;
        search({
            ...parsed.data,
            page: data.info.currentPage,
            pageSize: data.info.pageSize,
        });
    };

    const _search = useCallback(() => {
        handlerSearchPaciente();
    }, [schema, values, data.info.currentPage, data.info.pageSize]);

    const { debounced } = useDebounce(_search, 300);

    useEffect(() => {
        debounced();
    }, [values, data.info.currentPage, data.info.pageSize, debounced]);

    const handlePageChange = (newPage: number) => setCurrentPage(newPage);

    const handleRefresh = () => {
        if (data.info.currentPage === 1) {
            debounced();
        } else {
            handlePageChange(1);
        }
    };

    const handleItemsPerPageChange = (newSize: number) => {
        setPageSize(newSize);
        setCurrentPage(1);
    };

    const columnsPaciente = useMemo(
        () =>
            GetPacienteColumns({
                orderColumns: orderColumnsPaciente,
                selectPaciente: (paciente: _Paciente) => {
                    setPacienteSelected(paciente);
                    setShowModal(false);
                },
            }),
        [orderColumnsPaciente],
    );

    const { columnOrder, handleDrop, handleManagerDragOver, handleManagerDragStart } =
        useColumnManager(columnsPaciente);

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={900} sizeHeightModal={560}>
                <Text
                    className="text-center text-base-700 font-medium text-xl"
                    custom
                    text="Búsqueda de Paciente"
                />
                <Divider className="mt-3 mb-3" />
                <div className="flex flex-1 flex-col overflow-hidden">
                    <Form methods={methods} onSubmit={() => {}}>
                        <FormSearchPaciente schema={schema} />
                    </Form>
                    {allowAddPaciente && (
                        <div className="mt-2 flex justify-end">
                            <Button
                                text="Agregar paciente"
                                type="button"
                                typeButton="base"
                                svgName="add"
                                onClick={() => setShowAddPaciente(true)}
                            />
                        </div>
                    )}
                    {data.results && data.results.length > 0 && (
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
                {data.results && data.results.length > 0 && (
                    <div className="min-h-7">
                        <div className="flex flex-wrap items-center gap-2">
                            <Pagination
                                currentPage={data.info.currentPage}
                                totalPages={data.info.pages}
                                itemsPerPage={data.info.pageSize}
                                totalItems={data.info.count}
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
                        </div>
                    </div>
                )}
            </Modal>
            {allowAddPaciente && (
                <ModalPaciente
                    isDelete={false}
                    isOpenModal={showAddPaciente}
                    onClosedModal={() => setShowAddPaciente(false)}
                    onDelete={() => setShowAddPaciente(false)}
                />
            )}
        </>
    );
};
