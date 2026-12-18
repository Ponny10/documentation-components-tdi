import { useState } from 'react';
import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormIngresoExterno } from './FormIngresoExterno';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';
import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';

type _ModalIngresoExternoProps = {
    isOpen: boolean;
    onClose: () => void;
};

export const ModalIngresoExterno = ({ isOpen, onClose }: _ModalIngresoExternoProps) => {
    const [previousIsOpen, setPreviousIsOpen] = useState(isOpen);
    const [formKey, setFormKey] = useState(0);

    if (previousIsOpen !== isOpen) {
        setPreviousIsOpen(isOpen);
        if (isOpen) setFormKey((key) => key + 1);
    }

    const { responseComponentes } = useSelector(
        (state: RootState) => state.bancoDeSangre.ingresosExternos,
    );
    const { anticoagulanteCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.anticoagulanteReducer,
    );
    const { grupoRhCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoRHReducer,
    );
    const { grupoSanguineoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.grupoSanguineoReducer,
    );
    const { tipoDonadorCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDonadorReducer,
    );

    useGetCatalogosDependiente({
        context: 'IngresoExternoManual',
        selector: (state: RootState) => state.bancoDeSangre.ingresosExternos,
        catalogosDependientes: {
            Anticoagulante: anticoagulanteCombo,
            GrupoRH: grupoRhCombo,
            GrupoSanguineo: grupoSanguineoCombo,
            TipoDonacion: tipoDonadorCombo,
        },
        actions: {
            getCatalogDependencies: actions.bancoDeSangre.ingresosExternos.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.bancoDeSangre.ingresosExternos.getCatalogDependenciesValidation,
            getCatalogs: actions.bancoDeSangre.ingresosExternos.getCatalogs,
        },
    });

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            sizeWidthModal={responseComponentes.componentes.length > 0 ? 1200 : 520}>
            <Text
                className="text-center text-2xl font-semibold text-base-700"
                custom
                text="Ingreso externo"
                type="h2"
            />
            <Divider className="mb-2 mt-2" />
            <div className="h-[75vh] overflow-y-auto">
                <FormIngresoExterno
                    key={formKey}
                    componentes={responseComponentes.componentes}
                    isOpen={isOpen}
                    onCancel={onClose}
                />
            </div>
        </Modal>
    );
};
