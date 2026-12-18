import type { _PacienteSelect } from 'models/laboratorio/orden';

export type _FormOrdenProps = {
    estudiosCombo: _CatalogEntry | null;
    lugarAtentcionCombo: _CatalogEntry | null;
    medicoCombo: _CatalogEntry | null;
    recepcionCombo: _CatalogEntry | null;
    selectedPaciente: _PacienteSelect | null;
    setModalOpen: (showModal: boolean) => void;
    tipoOrigenCombo: _CatalogEntry | null;
    turnoCombo: _CatalogEntry | null;
    unidadMedicaCombo: _CatalogEntry | null;
};
