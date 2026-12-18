import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { FormEstadoCivil } from './FormEstadoCivil';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _EstadoCivil, _ModalEstadoCivil } from 'models/administracion/catalogos/estadosCivil';

export const ModalEsatdoCivil = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
}: _ModalEstadoCivil) => {
    const dispatch = useDispatch();

    const handleDeleteEstadoCivil = (idEstadoCivil: number | undefined) => {
        if (idEstadoCivil === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(
            actions.administracion.catalogos.estadosCivilActions.deleteEstadoCivil(idEstadoCivil),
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
                text={`${isDelete ? 'Eliminar estado civil' : catalog?.estadoCivilId ? 'Editar estado civil' : 'Agregar estado civil'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar estado civil{' '}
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
                            onClick={() => handleDeleteEstadoCivil(catalog?.estadoCivilId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormEstadoCivil onClose={onClosedModal} catalog={catalog} />
            )}
        </Modal>
    );
};
