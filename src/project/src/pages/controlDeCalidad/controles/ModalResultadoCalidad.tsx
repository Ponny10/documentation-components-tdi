import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormResultadoCalidad } from './FormResultadoCalidad';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalResultadoCalidad } from 'models/administracion/catalogos/resultadoCalidad';

type ModalResultadoCalidadInternalProps = _ModalResultadoCalidad & {
    calidadResultadoFk: number;
};

export const ModalResultadoCalidad = ({
    calidadResultadoFk,
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: ModalResultadoCalidadInternalProps) => {
    const dispatch = useDispatch();

    const handleDelete = (resultadoCalidadId: number | undefined) => {
        if (resultadoCalidadId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }

        dispatch(
            actions.administracion.catalogos.resultadoCalidadActions.deleteResultadoCalidad(
                resultadoCalidadId,
            ),
        );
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
            sizeWidthModal={isDelete ? 560 : 900}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar resultado' : catalog?.resultadoCalidadId ? 'Editar resultado' : 'Agregar resultado'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar resultado seleccionado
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
                            onClick={() => handleDelete(catalog?.resultadoCalidadId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormResultadoCalidad
                    onClose={onClosedModal}
                    catalog={catalog}
                    calidadResultadoFk={calidadResultadoFk}
                />
            )}
        </Modal>
    );
};
