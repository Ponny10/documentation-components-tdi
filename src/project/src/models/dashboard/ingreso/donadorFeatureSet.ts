import type { _BaseCatalogResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _DonadorFotoIngresoResponse } from './donadorFotoIngreso';

export type _DonadorFeatureSetResponse = _BaseCatalogResponse & {
    donadorFeatureSetId: number;
    datos: string;
    dedofk: number;
    dedo: string;
    donadorfk: number;
    donador: string;
};

export type _DonadorBlobCreateOrUpdateResponse = {
    donadorFeatureSet: _DonadorFeatureSetResponse;
    donadorFoto: _DonadorFotoIngresoResponse;
};

export type _RegisterFingerprintsParams = _BaseCatalogResponse & {
    validSets: Blob[];
    idUser: string;
    selectedFinger: string;
};
