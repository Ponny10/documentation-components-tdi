import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _ModalBitacora } from 'models/seguridad/bitacora';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';

const parseJsonValue = (value?: string | null) => {
    if (!value) return null;

    try {
        return JSON.parse(value);
    } catch {
        return value;
    }
};

const formatValue = (value: unknown) =>
    typeof value === 'string' ? value : JSON.stringify(value, null, 2);

export const ModalBitacora = ({ catalog, isOpenModal, onClosedModal }: _ModalBitacora) => {
    const dispatch = useDispatch();

    useEffect(() => {
        if (!isOpenModal || !catalog?.bitacoraId) return;

        dispatch(actions.seguridad.bitacora.getBitacoraDetalle(catalog.bitacoraId));
    }, [dispatch, catalog?.bitacoraId, isOpenModal]);

    const { bitacora } = useSelector((state: RootState) => state.seguridad.bitacora);

    const valoresPrevios = parseJsonValue(bitacora?.valoresPrevios);
    const valoresNuevos = parseJsonValue(bitacora?.valoresNuevos);

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={() => onClosedModal()}
            sizeWidthModal={960}
            sizeHeightModal={600}>
            <Text
                className="text-center text-base-700 font-medium text-xl"
                custom
                text="Detalle bitacora"
            />
            <Divider className="mt-3 mb-3" />
            <Text
                className={`text-base-700 text-sm  p-1 rounded mb-2 ${catalog?.tipoMovimiento === 'Actualizar' ? 'bg-amber-200' : catalog?.tipoMovimiento === 'Crear' ? 'bg-success-300' : catalog?.tipoMovimiento === 'Eliminar' ? 'bg-error' : ''}`}
                custom>
                Bitacora:{' '}
                <span className="font-semibold text-base-700">{catalog?.tipoMovimiento}</span>
            </Text>
            <div className="overflow-y-auto">
                <div>
                    <Text className="text-base-700 text-sm" custom>
                        Valores previos
                    </Text>
                    <pre className="text-sm text-base-700 whitespace-pre-wrap break-words bg-base-50 p-2 rounded">
                        {valoresPrevios ? formatValue(valoresPrevios) : 'Sin valores previos'}
                    </pre>
                </div>

                <div>
                    <Text className="text-base-700 text-sm" custom>
                        Nuevos valores
                    </Text>
                    <pre className="text-sm text-base-700 whitespace-pre-wrap break-words bg-base-50 p-2 rounded">
                        {valoresNuevos ? formatValue(valoresNuevos) : 'Sin valores nuevos'}
                    </pre>
                </div>
            </div>
        </Modal>
    );
};
