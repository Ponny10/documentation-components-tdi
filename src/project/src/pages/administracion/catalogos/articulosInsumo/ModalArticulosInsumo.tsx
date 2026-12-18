import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Divider } from 'components/Divider';
import { FormArticulosInsumo } from './FormArticulosInsumo';
import { Text } from 'components/Text';
import Button from 'components/Button';
import Modal from 'components/Modal';
import type { _ModalArticulosInsumo } from 'models/administracion/catalogos/articulosInsumo';

export const ModalArticulosInsumo = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalArticulosInsumo) => {
    const dispatch = useDispatch();

    const handleDeleteArticulosInsumo = (idArticulo: number | undefined) => {
        if (idArticulo === undefined) {
            onClosedModal();
            onDelete();
            return;
        }

        dispatch(
            actions.administracion.catalogos.articulosInsumoActions.deleteArticulosInsumo(
                idArticulo,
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
            <Text className="text-center text-base-700 font-medium text-xl" custom>
                {isDelete ? 'Eliminar articulo insumo' : 'Formulario de articulo insumo'}
            </Text>
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar articulo insumo{' '}
                        <span className="font-semibold text-base-700">{catalog?.clave}</span>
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
                            onClick={() => handleDeleteArticulosInsumo(catalog?.articuloId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormArticulosInsumo catalog={catalog} onClose={onClosedModal} />
            )}
        </Modal>
    );
};
