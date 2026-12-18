import { useEffect, useMemo, useState, type KeyboardEventHandler } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { defaultOrderColumnsAgregarBolsas } from './defaultOrderColumns';
import { devolucionMotivosRequest } from 'store/sagas/administracion/catalogos/devolucionesMotivo/devolucionMotivosRequest';
import { Divider } from 'components/Divider';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { fragmentacionesRequest } from 'store/sagas/bancoDeSangre/fragmentaciones/fragmentacionesRequest';
import { GetAgregarBolsasColumns } from './GetAgregarBolsasColumns';
import { Input } from 'components/Input';
import { SelectConBusqueda } from 'components/Select/SelectConBusqueda';
import { Table } from 'components/Table';
import { Text } from 'components/Text';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import { useColumnManager } from 'src/utils/hooks/useColumnManager';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _FragmentoBolsa } from 'models/bancoDeSangre/devolucionComponentes';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';

interface _ModalAgregarBolsasProps {
    isOpenModal: boolean;
    onClosedModal: () => void;
}

type _FormAgregarBolsas = {
    bolsaClave: string;
    motivoFk: number;
};

type _BolsaEncontrada = {
    donador: string;
    fechaExtraccion: string;
    grupoSanguineoFk?: GrupoSanguineo;
    grupoRHFk?: GrupoRH;
    bolsas: _FragmentoBolsa[];
};

export const ModalAgregarBolsas = ({ isOpenModal, onClosedModal }: _ModalAgregarBolsasProps) => {
    const dispatch = useDispatch();

    const [form, setForm] = useState<_FormAgregarBolsas>({ bolsaClave: '', motivoFk: 0 });
    const [bolsaEncontrada, setBolsaEncontrada] = useState<_BolsaEncontrada | null>(null);
    const [selectedRows, setSelectedRows] = useState<_FragmentoBolsa[]>([]);
    const [motivosCombo, setMotivosCombo] = useState<{ id: number; descripcion: string }[]>([]);

    const [claveBuscada, setClaveBuscada] = useState('');
    const [previousIsOpen, setPreviousIsOpen] = useState(isOpenModal);

    if (previousIsOpen !== isOpenModal) {
        setPreviousIsOpen(isOpenModal);
        if (!isOpenModal) {
            setSelectedRows([]);
            setBolsaEncontrada(null);
            setClaveBuscada('');
            setForm({ bolsaClave: '', motivoFk: 0 });
        }
    }

    const bolsaVisible = form.bolsaClave.trim() ? bolsaEncontrada : null;

    const handleChangeForm = <K extends keyof _FormAgregarBolsas>(
        field: K,
        value: _FormAgregarBolsas[K],
    ) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleBolsaKeyDown: KeyboardEventHandler<HTMLInputElement> = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            setClaveBuscada(form.bolsaClave.trim());
        } else if (e.key === 'Tab') {
            setClaveBuscada(form.bolsaClave.trim());
        }
    };

    const selectedIds = useMemo(() => selectedRows.map((r) => r.fragmentacionId), [selectedRows]);

    useEffect(() => {
        if (!isOpenModal) return;
        let cancelled = false;

        const cargarMotivos = async () => {
            const response = await devolucionMotivosRequest.combo();

            if (cancelled || !response.success) return;

            setMotivosCombo(response.data);
        };

        cargarMotivos();
        return () => {
            cancelled = true;
        };
    }, [isOpenModal]);

    useEffect(() => {
        if (!isOpenModal || !claveBuscada) return;

        let cancelado = false;

        const buscarBolsas = async () => {
            const response = await fragmentacionesRequest.devolucionesBuscarBolsas({
                bolsaClave: claveBuscada,
            });

            if (cancelado) return;

            if (!response.success) {
                setBolsaEncontrada(null);
                dispatch(
                    actions.general.setToast({
                        id: Date.now(),
                        type: 'error',
                        message: response.errors.map((error) => error.message).join('. '),
                    }),
                );
                return;
            }

            const { donador, extraccion, grupoSanguineoFk, grupoRh, fragmentacionesTransfundidas } =
                response.data;

            setBolsaEncontrada({
                donador,
                fechaExtraccion: formatDateDdMmYyyy(extraccion),
                grupoSanguineoFk,
                grupoRHFk: grupoRh,
                bolsas: fragmentacionesTransfundidas.map((f) => ({
                    fragmentacionId: f.fragmentacionId,
                    bolsaClave: f.bolsaClave,
                    componenteFk: f.componenteFk,
                    componente: f.componente,
                    fechaCaducidad: formatDateDdMmYyyy(f.fechaCaducidad),
                    volumen: f.volumen,
                })),
            });
        };

        buscarBolsas();

        return () => {
            cancelado = true;
        };
    }, [isOpenModal, claveBuscada, dispatch]);

    const handleToggleRow = (row: _FragmentoBolsa) => {
        setSelectedRows((prev) =>
            prev.some((r) => r.fragmentacionId === row.fragmentacionId)
                ? prev.filter((r) => r.fragmentacionId !== row.fragmentacionId)
                : [...prev, row],
        );
    };

    const handleGuardar = () => {
        const motivo = motivosCombo.find((m) => m.id === form.motivoFk);

        dispatch(
            actions.bancoDeSangre.devolucionComponentes.agregarFragmentosSeleccionados(
                selectedRows.map((r) => ({
                    ...r,
                    devolucionMotivosFk: form.motivoFk,
                    devolucionMotivos: motivo?.descripcion ?? '',
                })),
            ),
        );

        onClosedModal();
    };

    const columns = useMemo(
        () =>
            GetAgregarBolsasColumns({
                orderColumns: defaultOrderColumnsAgregarBolsas,
                selectedIds,
                onToggleRow: handleToggleRow,
            }),
        [selectedIds],
    );

    const { columnOrder, handleDrop, handleManagerDragOver, handleManagerDragStart } =
        useColumnManager(columns);

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={onClosedModal}
            sizeWidthModal={960}
            sizeHeightModal={650}>
            <Text className="shrink-0 text-center text-base-700 font-medium text-xl" custom>
                Agregar Bolsas
            </Text>
            <Divider className="shrink-0 mt-3 mb-3" />

            <div className="flex-1 min-h-0 flex flex-col gap-3">
                <div className="shrink-0 flex justify-center items-center gap-8 p-4">
                    <div className="w-1/2 space-y-4">
                        <Input
                            label="Bolsa"
                            value={form.bolsaClave}
                            onChange={(e) => handleChangeForm('bolsaClave', e.target.value)}
                            onKeyDown={handleBolsaKeyDown}
                        />
                        <Input label="Donador" value={bolsaVisible?.donador ?? ''} disabled />
                        <Input
                            label="Fecha de extracción"
                            value={bolsaVisible?.fechaExtraccion ?? ''}
                            disabled
                        />
                    </div>
                    <TipoSangre
                        grupoRHFk={bolsaVisible?.grupoRHFk}
                        grupoSanguineoFk={bolsaVisible?.grupoSanguineoFk}
                        padding={50}
                        fontSize={36}
                        borderRadius={10}
                    />
                </div>

                <div className="flex-1 min-h-0 flex flex-col">
                    <Table
                        data={bolsaVisible?.bolsas ?? []}
                        columns={columns}
                        customOrder={columnOrder}
                        handleDrop={handleDrop}
                        handleManagerDragOver={handleManagerDragOver}
                        handleManagerDragStart={handleManagerDragStart}
                    />
                </div>

                <div className="shrink-0 flex justify-end items-center gap-x-4">
                    <SelectConBusqueda
                        className="col-span-2"
                        name="motivoFk"
                        label="Motivo"
                        value={form.motivoFk}
                        onChange={(value) => handleChangeForm('motivoFk', value as number)}
                        options={motivosCombo.map(({ descripcion, id }) => ({
                            label: descripcion,
                            value: id,
                        }))}
                    />
                    <Button
                        text="Guardar"
                        size="md"
                        onClick={handleGuardar}
                        disabled={selectedRows.length === 0 || !form.motivoFk}
                        typeButton="secondary"
                    />
                </div>
            </div>
        </Modal>
    );
};

export default ModalAgregarBolsas;
