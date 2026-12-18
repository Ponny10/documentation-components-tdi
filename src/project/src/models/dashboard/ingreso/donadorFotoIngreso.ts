import type { _BaseCatalogResponse } from 'models/administracion/catalogos/baseCatalog';

export type _DonadorFotoIngresoState = {
    imageBase64: string | null;
};

export type _DonadorFotoIngresoResponse = _BaseCatalogResponse & {
    donadorFotoId: number;
    imagen: string;
    donadorFk: number;
    donador: string;
};

export type _DonadorFotoIngresoRequest = {
    DonadorFk: number;
    Imagen: File;
};
