import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormGrupoResultadoReferencias } from './FormGrupoResultadoReferencias';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type {
    _GrupoResultadoReferencia,
    _ModalGrupoResultadoReferencia,
} from 'models/administracion/catalogos/grupoResultadoReferencias';

export const ModalGrupoResultadoReferencia = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalGrupoResultadoReferencia) => {
    const dispatch = useDispatch();

    const handleDeleteGrupoResultadoReferencia = (id: number | undefined) => {
        if (id === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.grupoResultadoReferenciasActions.deleteGrupoResultadoReferencias(
                id,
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
            sizeWidthModal={isDelete ? 560 : 960}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar grupo resultado referencia' : catalog?.grupoResultadoReferenciasId ? 'Editar grupo resultado referencia' : 'Agregar grupo resultado referencia'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar grupo resultado referencia{' '}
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
                            onClick={() =>
                                handleDeleteGrupoResultadoReferencia(
                                    catalog?.grupoResultadoReferenciasId,
                                )
                            }
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormGrupoResultadoReferencias onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
