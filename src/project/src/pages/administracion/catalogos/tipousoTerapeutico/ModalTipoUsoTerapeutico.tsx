import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormTipoUsoTerapeutico } from './FormTipoUsoTerapeutico';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalTipoUsoTerapeutico } from 'models/administracion/catalogos/tipousoterapeutico';

export const ModalTipoUsoTerapeutico = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalTipoUsoTerapeutico) => {
    const dispatch = useDispatch();

    const handleDeleteTipoUsoTerapeutico = (tipoUsoTerapeuticoId: number | undefined) => {
        if (tipoUsoTerapeuticoId === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.tipoUsoTerapeuticoActions.deleteTipoUsoTerapeutico(
                tipoUsoTerapeuticoId,
            ),
        );
        onClosedModal();
        onDelete();
    };
    console.log(catalog);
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
                text={`${isDelete ? 'Eliminar Tipo Uso Terapeutico' : catalog?.tipoUsoTerapeuticoId ? 'Editar Tipo Uso Terapeutico' : 'Agregar Tipo Uso Terapeutico'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar Tipo Uso Terapeutico{' '}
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
                                handleDeleteTipoUsoTerapeutico(catalog?.tipoUsoTerapeuticoId)
                            }
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormTipoUsoTerapeutico onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
