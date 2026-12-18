import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import type { _ModalCatalog } from 'models/administracion/catalogos/baseCatalog';
import type { _FallaEquipoLISSeleccionada } from 'models/administracion/catalogos/fallaEquipoLIS';
import ModalConfirmAction from 'src/shared/general/ModalConfirmAction';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { FormFallaEquipoLIS } from './FormFallaEquipoLIS';

export function ModalFallaEquipoLIS({
    catalog,
    isOpenModal,
    onClosedModal,
}: _ModalCatalog<_FallaEquipoLISSeleccionada>) {
    const dispatch = useDispatch();
    const estado = useSelector(
        (state: RootState) => state.administracion.catalogos.fallaEquipoLISReducer.estadoOperacion,
    );
    const guardando = estado === 'enCurso';
    const transicion = catalog?.transicion;

    useEffect(() => {
        if (estado === 'exitosa') {
            if (isOpenModal) onClosedModal();
            dispatch(
                actions.administracion.catalogos.fallaEquipoLISActions.setEstadoOperacion(
                    'inactiva',
                ),
            );
        }
    }, [dispatch, estado, isOpenModal, onClosedModal]);

    if (catalog && transicion) {
        const accion = transicion.toLowerCase();
        return (
            <ModalConfirmAction
                isOpen={isOpenModal}
                onClose={onClosedModal}
                title={`${transicion} falla de equipo LIS`}
                description={`¿Confirmas que deseas ${accion} la falla #${catalog.fallaEquipoLISId} del equipo ${catalog.equipoLISClave}?`}
                confirmText={`Sí, ${accion} falla`}
                cancelText="Volver"
                closeOnConfirm={false}
                loading={guardando}
                onConfirm={() =>
                    dispatch(
                        actions.administracion.catalogos.fallaEquipoLISActions.operarFalla({
                            tipo: 'cambiarEstatus',
                            id: catalog.fallaEquipoLISId,
                            transicion,
                        }),
                    )
                }
            />
        );
    }

    return (
        <Modal
            isOpen={isOpenModal}
            onClose={guardando ? undefined : onClosedModal}
            sizeWidthModal={560}>
            {isOpenModal && (
                <>
                    <h2 className="text-center text-base-700 font-medium text-xl">
                        {catalog ? 'Editar falla de equipo LIS' : 'Registrar falla de equipo LIS'}
                    </h2>
                    <Divider className="my-3" />
                    <FormFallaEquipoLIS
                        key={catalog?.fallaEquipoLISId ?? 'alta'}
                        catalog={catalog}
                        guardando={guardando}
                        onClose={onClosedModal}
                    />
                </>
            )}
        </Modal>
    );
}
