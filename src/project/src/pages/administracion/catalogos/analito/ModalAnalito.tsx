import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormAnalito } from './FormAnalito';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalAnalito } from 'models/administracion/catalogos/analito';
import type { RootState } from 'store/index';

export const ModalAnalito = ({
    catalog,
    isDelete,
    isOpenModal,
    onClosedModal,
    onDelete,
    showReglasInterpretacionesTable,
}: _ModalAnalito) => {
    const dispatch = useDispatch();
    const { selectedAnalito, analitosOfSelectedEstudio } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
    );

    const handleDeleteParametro = (idParametro: number | undefined) => {
        if (idParametro === undefined) {
            onClosedModal();
            onDelete();
            return;
        }
        dispatch(actions.administracion.catalogos.analitoActions.deleteAnalito(idParametro));
        onClosedModal();
        onDelete();
    };

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => {
                dispatch(actions.administracion.catalogos.estudioActions.selectAnalito(null));

                onClosedModal();
                onDelete();
            }}
            sizeWidthModal={isDelete ? 560 : 860}
            sizeHeightModal={550}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text={`${isDelete ? 'Eliminar analito' : catalog?.analitosId || analitosOfSelectedEstudio.includes(selectedAnalito!) ? 'Editar analito' : 'Agregar analito'}`}
            />
            <Divider className="mt-3 mb-3" />
            {isDelete ? (
                <>
                    <Text className="text-base-700 text-sm" custom>
                        Eliminar analito{' '}
                        <span className="font-semibold text-base-700">{catalog?.descripcion}</span>
                    </Text>
                    <div className="flex justify-center flex-row flex-wrap mt-3">
                        <Button
                            text="Cancelar"
                            onClick={() => {
                                dispatch(
                                    actions.administracion.catalogos.estudioActions.selectAnalito(
                                        null,
                                    ),
                                );
                                onClosedModal();
                                onDelete();
                            }}
                            className="mr-3 text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                        <Button
                            text="Eliminar"
                            onClick={() => handleDeleteParametro(catalog?.analitosId)}
                            className="text-base-700 hover:bg-base-500 hover:text-base-300"
                        />
                    </div>
                </>
            ) : (
                <FormAnalito
                    onClose={onClosedModal}
                    catalog={catalog}
                    showReglasInterpretacionesTable={showReglasInterpretacionesTable}
                />
            )}
        </Modal>
    );
};
