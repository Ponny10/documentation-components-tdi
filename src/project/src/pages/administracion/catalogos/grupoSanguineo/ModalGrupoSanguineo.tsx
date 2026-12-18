import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { FormGrupoSanguineo } from './FormGrupoSanguineo';
import type { _ModalGrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';

export const ModalGrupoSanguineo = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalGrupoSanguineo) => {
    const dispatch = useDispatch();

    const handleDeleteGrupoSanguineo = (idGrupoSanguineo: number | undefined) => {
        if (idGrupoSanguineo === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.grupoSanguineoActions.deleteGrupoSanguineo(idGrupoSanguineo),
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
                text={`${isDelete ? 'Eliminar grupo sanguíneo ' : catalog?.grupoSanguineoId ? 'Editar grupo sanguíneo' : 'Agregar grupo sanguíneo'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar grupo sanguíneo{' '}
                        <span className="font-semibold text-base-700">
                            {catalog?.grupoSanguineoId}
                        </span>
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
                            onClick={() => handleDeleteGrupoSanguineo(catalog?.grupoSanguineoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormGrupoSanguineo onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
