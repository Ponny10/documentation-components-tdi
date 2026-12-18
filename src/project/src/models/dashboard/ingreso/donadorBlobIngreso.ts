import type { _BaseCatalogResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _DonadorFeatureSetResponse } from './donadorFeatureSet';
import type { _DonadorFotoIngresoResponse } from './donadorFotoIngreso';

export type _DedoDonador = {
    dedoFk: number;
    dedo: string;
};

export type _FingerPrintMode = 'capture' | 'search' | null;

export type _DonadorBlobIngresoState = {
    donador: _DonadorFeatureset;
    dedoDonador: _DedoDonador;
    dedoFkBD: number | null;
    fingerprintMode: _FingerPrintMode;
    fingerPrintsBase64Array: string[];
    fotoModificada: boolean;
};

export type _DonadorFeatureset = {
    donadorFeaturessetId: number;
    dedoFk: number;
    dedo: string;
    donadorFk: number;
    donador: string;
    donadorFotoId: number;
    fotoDonador: string;
};

export type _DonadorBlobCreateOrUpdateBody = {
    donadorFeatureSetId?: number;
    donadorFk: number;
    dedoFk: number;
    datos?: string[];
    donadorFotoId?: number;
    imagen?: string;
};

export type _DonadorBlobGetByDonadorIdResponse = {
    donadorFeatureSetId: number;
    donadorFk: number;
    dedoFk: number;
    donadorFotoId: number;
    imagen: string;
};

export type _DonadorBlobCreateOrUpdateResponse = _BaseCatalogResponse & {
    donadorFeatureSet: _DonadorFeatureSetResponse;
    donadorFoto: _DonadorFotoIngresoResponse;
};
