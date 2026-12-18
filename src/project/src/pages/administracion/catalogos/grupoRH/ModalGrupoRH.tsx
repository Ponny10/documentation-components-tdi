import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormGrupoRH } from './FormGrupoRH';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalGrupoRH } from 'models/administracion/catalogos/grupoRH';

export const ModalGrupoRH = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalGrupoRH) => {
    const dispatch = useDispatch();

    const handleDeleteGrupoRH = (idGrupoRH: number | undefined) => {
        if (idGrupoRH === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.grupoRHActions.deleteGrupoRH(idGrupoRH));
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
                text={`${isDelete ? 'Eliminar Grupo RH' : catalog?.grupoRhId ? 'Editar Grupo RH' : 'Agregar Grupo RH'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar Grupo RH{' '}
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
                            onClick={() => handleDeleteGrupoRH(catalog?.grupoRhId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormGrupoRH onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
