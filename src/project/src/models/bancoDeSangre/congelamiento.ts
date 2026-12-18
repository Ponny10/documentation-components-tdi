export type _Congelamiento = {
    congelamientoId: number;
    folio: string;
    bolsa: string;
    componenteFk: number;
    componente: string;
    nombre: string;
    tanqueFk: number;
    tanque: string;
    cajonFk: number;
    cajon: string;
    rackFk: number;
    rack: string;
    posicionFk: number;
    posicion: string;
    fechaCaducidad: string;
    fechaCaducidadCongelamiento: string;
    estatusCongelado: boolean;
    fechaCongelacion: string;
    fechaDescongelamiento: string;
    volumen: number;
    viabilidad: number;
    orden: number;
};

export type _CongelamientoForm = Omit<
    _Congelamiento,
    'congelamientoId' | 'folio' | 'componente' | 'tanque' | 'cajon' | 'rack' | 'posicion'
>;
