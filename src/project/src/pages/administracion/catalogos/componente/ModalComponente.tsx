import { useEffect, useState } from 'react';

import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormComponente } from './FormComponente';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalComponente } from 'models/administracion/catalogos/componente';
import { FormCompatibilidades } from './FormCompatibilidades';

type _OpcionComponente = 'detalles' | 'compatibilidades';

const optionComponent: Record<_OpcionComponente, string> = {
    detalles: 'Detalles',
    compatibilidades: 'Compatibilidades',
};

export const ModalComponente = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalComponente) => {
    const dispatch = useDispatch();
    const [tipoActivo, setTipoActivo] = useState<_OpcionComponente>('detalles');

    const handleDeleteComponente = (componenteId: number | undefined) => {
        if (componenteId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.componenteActions.deleteComponente(componenteId));
        onClosedModal();
        onDelete();
    };

    useEffect(() => {
        setTipoActivo('detalles');
    }, [isOpenModal]);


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
                text={`${isDelete ? 'Eliminar componente' : catalog?.componenteId ? 'Editar componente' : 'Agregar componente'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar componente{' '}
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
                            onClick={() => handleDeleteComponente(catalog?.componenteId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <>
                    {
                        catalog?.componenteId && (
                            <div className="grid grid-cols-2 gap-2 rounded-lg bg-base-50 p-1 mb-3">
                                {(Object.keys(optionComponent) as _OpcionComponente[]).map((tipo) => (
                                    <Button
                                        key={tipo}
                                        typeButton="custom"
                                        className={`gap-2 ${tipoActivo === tipo
                                            ? 'bg-white text-base-700 shadow-sm'
                                            : 'text-base-500 hover:bg-white/70'
                                            }`}
                                        onClick={() => setTipoActivo(tipo)}>
                                        <span>{optionComponent[tipo]}</span>
                                    </Button>
                                ))}
                            </div>
                        )
                    }
                    {tipoActivo === 'detalles' ? (
                        <FormComponente onClose={onClosedModal} catalog={catalog} />
                    ) : (
                        catalog?.componenteId ?
                            <FormCompatibilidades componenteFk={catalog!.componenteId} /> : <></>
                    )}
                </>
            )}
        </Modal>
    );
};
