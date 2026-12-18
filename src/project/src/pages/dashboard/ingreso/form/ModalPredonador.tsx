import { useCallback, useEffect, useMemo } from 'react';
import type { z } from 'zod';

import { useForm, useWatch } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { zodResolver } from '@hookform/resolvers/zod';

import { actions } from 'store/slices';
import { FormBuscarPredonador } from 'pages/dashboard/ingreso/form/FormSearchPredonador';
import { GetDonadorColumns } from './Columns';
import { ModalError } from './ModalError';
import { pageSizeOptions } from 'src/utils/constants';
import { getSchemaBuscarPredonador, schemaBuscarPredonador } from './schemaBuscarPredonador';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import { useDebounce } from 'src/utils/hooks/useDebounce';
import { calculateAge } from 'src/utils/personData';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import Modal from 'components/Modal';
import { Svg } from 'components/Svg';
import { Pagination } from 'components/Pagination';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import type { _Donador, _SchemaBuscarPredonador } from 'models/dashboard/ingreso/FormIngreso';
import type { AppDispatch, RootState } from 'store/index';

type _ModalPredonanteProps = {
    dispatch: AppDispatch;
    isOpen: boolean;
    onClose: () => void;
};

export const ModalPredonador = ({ isOpen, onClose, dispatch }: _ModalPredonanteProps) => {
    const { modalError } = useSelector((state: RootState) => state.dashboard.ingreso.formIngreso);
    const {
        donador: { data },
        orderColumnsDonador,
    } = useSelector((state: RootState) => state.dashboard.ingreso.formIngreso);

    useEffect(() => {
        return () => {
            dispatch(actions.dashboard.ingreso.formIngreso.resetDonador());
            dispatch(
                actions.dashboard.ingreso.formIngreso.setModalError({
                    showModalError: false,
                    messageError: null,
                }),
            );
        };
    }, [dispatch]);

    const schema = getSchemaBuscarPredonador();
    const usaFiltrosAfiliacion = schema === schemaBuscarPredonador;
    const methods = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
        resolver: zodResolver(schema),
        mode: 'onChange',
        defaultValues: {
            idCita: '',
            ...(usaFiltrosAfiliacion && {
                tipoDerechoHabiente: 2,
                nss: '',
                agregadoMedico: '',
                idee: '',
            }),
            apellidoPaterno: '',
            apellidoMaterno: '',
            nombre: '',
        },
    });

    const values = useWatch({
        control: methods.control,
    });

    const handleSearchDonador = useCallback(() => {
        const parsed = schema.safeParse(values);
        if (!parsed.success || parsed.data.idCita) return;

        const filtros: _SchemaBuscarPredonador = parsed.data;
        dispatch(
            actions.dashboard.ingreso.formIngreso.getSearchDonador({
                ...filtros,
                ...(usaFiltrosAfiliacion && {
                    tipoDerechoHabiente: filtros.tipoDerechoHabiente ?? 1,
                }),
                page: data.info.currentPage,
                pageSize: data.info.pageSize,
            }),
        );
    }, [schema, values, usaFiltrosAfiliacion, dispatch, data.info.currentPage, data.info.pageSize]);

    const { debounced } = useDebounce(handleSearchDonador, 300);

    useEffect(() => {
        debounced();
    }, [debounced]);

    const handlePageChange = (newPage: number) =>
        dispatch(actions.dashboard.ingreso.formIngreso.setCurrentPage(newPage));

    const handleItemsPerPageChange = (newSize: number) => {
        dispatch(actions.dashboard.ingreso.formIngreso.setPageSize(newSize));
        dispatch(actions.dashboard.ingreso.formIngreso.setCurrentPage(1));
    };

    const requestValidDonador = useCallback(
        (donador: _Donador) => {
            const calculatedAge = calculateAge(donador.fechaNacimiento);
            const age = calculatedAge === '' ? null : Number(calculatedAge);

            if (age === null || !Number.isInteger(age) || age < 18 || age > 65) {
                const messageError =
                    age === null || !Number.isInteger(age)
                        ? 'No fue posible validar la edad del predonador seleccionado.'
                        : `El predonador seleccionado no puede donar porque tiene ${age} a\u00f1os. El rango permitido es de 18 a 65 a\u00f1os.`;

                dispatch(
                    actions.dashboard.ingreso.formIngreso.setModalError({
                        showModalError: true,
                        messageError,
                    }),
                );
                return;
            }

            dispatch(actions.dashboard.ingreso.formIngreso.getValidateDonador(donador));
        },
        [dispatch],
    );

    const columnsDonador = useMemo(
        () =>
            GetDonadorColumns({
                orderColumns: orderColumnsDonador,
                requestValidDonador,
                dispatch,
            }),
        [dispatch, orderColumnsDonador, requestValidDonador],
    );

    const { columnOrder, handleDrop, handleManagerDragOver, handleManagerDragStart } =
        useColumnManager(columnsDonador);

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            sizeWidthModal={900}
            sizeHeightModal={720}
            styleContainer={{ paddingTop: '3.5rem', paddingBottom: '4.5rem' }}
            styleModal={{
                height: 'min(720px, calc(100dvh - 8rem))',
                maxHeight: 'calc(100dvh - 8rem)',
                overflow: 'hidden',
            }}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text="Búsqueda de PreDonador"
            />
            <Divider className="mt-3 mb-3" />
            <div className="flex flex-1 flex-col overflow-hidden">
                <Form methods={methods} onSubmit={() => handleSearchDonador()}>
                    <FormBuscarPredonador schema={schema} />
                </Form>
                {data.results && data.results.length > 0 ? (
                    <div className="flex flex-col mt-2 overflow-auto">
                        <Table
                            data={data.results}
                            columns={columnsDonador}
                            customOrder={columnOrder}
                            handleDrop={handleDrop}
                            handleManagerDragOver={handleManagerDragOver}
                            handleManagerDragStart={handleManagerDragStart}
                        />
                    </div>
                ) : (
                    <Text
                        className="text-center text-base-700 text-sm mt-60"
                        custom
                        text="Sin resultados"
                        textAlign="center"
                    />
                )}
            </div>
            {data.results && data.results.length > 0 && (
                <div className="min-h-7 mt-2">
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
                            onClick={() => {
                                dispatch(actions.dashboard.ingreso.formIngreso.setCurrentPage(1));
                                handleSearchDonador();
                            }}
                        />
                    </div>
                </div>
            )}
            {modalError.showModalError && (
                <ModalError
                    modalError={modalError}
                    onCloseModal={() =>
                        dispatch(
                            actions.dashboard.ingreso.formIngreso.setModalError({
                                showModalError: false,
                                messageError: null,
                            }),
                        )
                    }
                    titleModal="Donador no disponible"
                />
            )}
        </Modal>
    );
};
