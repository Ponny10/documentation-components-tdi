import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { _SolicitudProcesamientoDetalleDeleteRequest } from 'models/dashboard/solicitudProcesamientoEspecializado';

type _Props = {
    deleteTarget: _SolicitudProcesamientoDetalleDeleteRequest | null;
    onConfirm: (target: _SolicitudProcesamientoDetalleDeleteRequest) => void;
    saving: boolean;
    setDeleteTarget: (target: _SolicitudProcesamientoDetalleDeleteRequest | null) => void;
};

export const DeleteDetalleModal = ({
    deleteTarget,
    onConfirm,
    saving,
    setDeleteTarget,
}: _Props) => (
    <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        sizeWidthModal={520}>
        <Text
            text="Eliminar detalle"
            custom
            className="text-center text-2xl font-semibold text-base-700"
        />
        <Divider className="mt-2 mb-2" />
        <div className="flex flex-col gap-3">
            <Text
                text="¿Desea eliminar este registro? Si confirma, se realizará la eliminación."
                custom
                className="text-sm text-base-700"
            />
            <div className="flex justify-end gap-2">
                <Button
                    svgName="x"
                    text="Cancelar"
                    type="button"
                    typeButton="base"
                    onClick={() => setDeleteTarget(null)}
                />
                <Button
                    disabled={saving}
                    svgName="trash"
                    text={saving ? 'Eliminando...' : 'Eliminar'}
                    type="button"
                    typeButton="base"
                    onClick={(event) => {
                        event?.preventDefault();
                        event?.stopPropagation();
                        if (!deleteTarget) return;
                        onConfirm(deleteTarget);
                    }}
                />
            </div>
        </div>
    </Modal>
);
