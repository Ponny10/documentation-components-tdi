import { useState } from 'react';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { FormEquipo } from './FormEquipo';
import { FormMantenimientosEquipoLIS } from './FormMantenimientosEquipoLIS';
import { Text } from 'components/Text';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _EquipoLIS, _ModalEquipo } from 'models/administracion/catalogos/equipoLIS';

const opciones = ['Detalles', 'Mantenimientos'] as const;

const PestañasEquipoLIS = ({
    abrirEnMantenimientos,
    catalog,
    onClose,
}: {
    abrirEnMantenimientos: boolean;
    catalog: _EquipoLIS;
    onClose: () => void;
}) => {
    const [activa, setActiva] = useState<(typeof opciones)[number]>(
        abrirEnMantenimientos ? 'Mantenimientos' : 'Detalles',
    );

    return (
        <>
            <div className="mb-3 grid grid-cols-2 gap-2 rounded-lg bg-base-50 p-1">
                {opciones.map((opcion) => (
                    <Button
                        key={opcion}
                        text={opcion}
                        typeButton="custom"
                        aria-pressed={activa === opcion}
                        className={
                            activa === opcion
                                ? 'bg-white text-base-700 shadow-sm'
                                : 'text-base-500 hover:bg-white/70'
                        }
                        onClick={() => setActiva(opcion)}
                    />
                ))}
            </div>
            <div hidden={activa !== 'Detalles'}>
                <FormEquipo onClose={onClose} catalog={catalog} />
            </div>
            {activa === 'Mantenimientos' && (
                <FormMantenimientosEquipoLIS
                    equipoLISFk={catalog.equipoLISId}
                    consultarAlMontar={!abrirEnMantenimientos}
                />
            )}
        </>
    );
};

export const ModalEquipo = ({
    abrirEnMantenimientos = false,
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalEquipo) => {
    const dispatch = useDispatch();

    const handleDeleteEquipo = (equipoId: number | undefined) => {
        if (equipoId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.equipoActions.deleteEquipo(equipoId));
        onClosedModal();
        onDelete();
    };

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => {
                onClosedModal();
                onDelete();
            }}
            sizeWidthModal={isDelete ? 560 : 960}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={
                    isDelete
                        ? 'Eliminar equipo'
                        : catalog?.equipoLISId
                          ? `Editar equipo${abrirEnMantenimientos && catalog.clave ? ` ${catalog.clave}` : ''}`
                          : 'Agregar equipo'
                }
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar equipo{' '}
                        <span className="font-semibold text-base-700">{catalog?.descripcion}</span>
                    </Text>
                    <div className="flex justify-center flex-row flex-wrap mt-3">
                        <Button
                            text="Cancelar"
                            onClick={() => {
                                onClosedModal();
                                onDelete();
                            }}
                            className="mr-3 text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                        <Button
                            text="Eliminar"
                            onClick={() => handleDeleteEquipo(catalog?.equipoLISId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : catalog?.equipoLISId ? (
                isOpenModal && (
                    <PestañasEquipoLIS
                        key={catalog.equipoLISId}
                        abrirEnMantenimientos={abrirEnMantenimientos}
                        onClose={onClosedModal}
                        catalog={catalog}
                    />
                )
            ) : (
                <FormEquipo onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
