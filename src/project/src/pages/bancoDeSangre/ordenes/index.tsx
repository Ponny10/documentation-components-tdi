import { useState } from 'react';

import { useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { FormOrden } from './FormOrden';
import { ModalPaciente } from './ModalPaciente';
import type { _PacienteSelect } from 'models/laboratorio/orden';
import type { RootState } from 'store/index';
import { useGetCatalogosDependiente } from 'src/utils/hooks/catalogos/useGetCatalogosDependientes';

const ordenExcludedDependencies = ['Diagnostico'];

export const Orden = () => {
    const [isModalOpen, setIsModalOpen] = useState(true);
    const [selectedPaciente, setSelectedPaciente] = useState<_PacienteSelect | null>(null);

    const { estudiosCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.estudioReducer,
    );
    const { lugarAtentcionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.lugarAtencionReducer,
    );
    const { medicoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.medicoReducer,
    );
    const { recepcionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.recepcionReducer,
    );
    const { tipoOrigenCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoOrigenReducer,
    );
    const { turnoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.turnoReducer,
    );
    const { unidadMedicaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.unidadMedicaReducer,
    );

    useGetCatalogosDependiente({
        context: 'Ordenes',
        excludedDependencies: ordenExcludedDependencies,
        selector: (state) => state.laboratorio.orden,
        catalogosDependientes: {
            Estudio: estudiosCombo,
            LugaresAtencion: lugarAtentcionCombo,
            Medico: medicoCombo,
            TipoOrigen: tipoOrigenCombo,
            Turno: turnoCombo,
            UnidadMedica: unidadMedicaCombo,
        },
        actions: {
            getCatalogDependencies: actions.laboratorio.orden.getCatalogDependencies,
            getCatalogDependenciesValidation:
                actions.laboratorio.orden.getCatalogDependenciesValidation,
            getCatalogs: actions.laboratorio.orden.getCatalogs,
        },
    });

    const handleSelectPaciente = (paciente: _PacienteSelect) => {
        setSelectedPaciente(paciente);
        setIsModalOpen(false);
    };

    return (
        <div className="flex flex-col h-full relative bg-white pr-1">
            <FormOrden
                estudiosCombo={estudiosCombo}
                lugarAtentcionCombo={lugarAtentcionCombo}
                medicoCombo={medicoCombo}
                recepcionCombo={recepcionCombo}
                selectedPaciente={selectedPaciente}
                setModalOpen={setIsModalOpen}
                tipoOrigenCombo={tipoOrigenCombo}
                turnoCombo={turnoCombo}
                unidadMedicaCombo={unidadMedicaCombo}
            />
            {isModalOpen && (
                <ModalPaciente
                    isModalPacienteOpen={isModalOpen}
                    onCloseModal={() => setIsModalOpen(false)}
                    onSelectPaciente={handleSelectPaciente}
                />
            )}
        </div>
    );
};
