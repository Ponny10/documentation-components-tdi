import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { FormEquipoLISAnalito } from './FormEquipoLISAnalito';
import { Text } from 'components/Text';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _ModalEquipoLISAnalito } from 'models/administracion/catalogos/equipoLISAnalito';

export const ModalEquipoLISAnalito = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalEquipoLISAnalito) => {
    const dispatch = useDispatch();

    const handleDeleteEquipoParametro = (idEquipoParametro: number | undefined) => {
        if (idEquipoParametro === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.equipoLISAnalitoActions.deleteEquipoLISAnalito(
                idEquipoParametro,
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
                text={`${isDelete ? 'Eliminar equipo LIS analito' : catalog?.equipoLISAnalitoId ? 'Editar equipo LIS analito' : 'Agregar equipo LIS analito'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar equipo LIS analito{' '}
                        <span className="font-semibold text-base-700">
                            {catalog?.equipoAnalito}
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
                            onClick={() => handleDeleteEquipoParametro(catalog?.equipoLISAnalitoId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormEquipoLISAnalito onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
