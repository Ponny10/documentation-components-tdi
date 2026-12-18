import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormConexionUnidadMedica } from './FormConexionUnidadMedica';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type {
    _ConexionUnidadMedica,
    _ModalConexionUnidadMedicaProps,
} from 'models/administracion/catalogos/conexionUnidadMedica';

export const ModalConexionUnidadMedica = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalConexionUnidadMedicaProps) => {
    const dispatch = useDispatch();

    const handleDeleteConexionUnidadMedica = (idConexionUnidadMedica: number | undefined) => {
        if (idConexionUnidadMedica === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.conexionUnidadMedicaActions.deleteConexionUnidadMedica(
                idConexionUnidadMedica,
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
                text={`${isDelete ? 'Eliminar conexión unidad médica' : catalog?.conexionUnidadMedicaId ? 'Editar conexión unidad médica' : 'Agregar conexión unidad médica'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar conexión unidad médica{' '}
                        <span className="font-semibold text-base-700">{catalog?.unidadMedica}</span>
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
                                handleDeleteConexionUnidadMedica(catalog?.conexionUnidadMedicaId)
                            }
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormConexionUnidadMedica onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
