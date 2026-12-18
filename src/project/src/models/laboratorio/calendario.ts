export type _CalendarioState = {
    calendario: _Calendario;
    diasNoLaboral: _DiasNoLaboral[];
    leyendas: _Leyenda[];
    limiteDonadores: _LimiteDonadores[];
    listTurno: _ItemCatalog[];
    listTipoDiaNoLaboral: _TipoDia[];
};

export type _Calendario = {
    infoCalendario: _InfoCalendario;
    turnos: _Turno[];
};

export type _InfoCalendario = {
    anio: number;
    mes: number;
    numeroDias: number;
};

export type _Turno = {
    dias: _Dia[];
    turno: string;
    turnoId: number;
};

export type _Dia = {
    diaDelMes: number;
    diaNoLaboral: _DiaNoLaboral | null;
    estaHabilitado: boolean;
    fecha: Date;
    maximoDonadores: number | null;
    ordenesDelDia: number;
    tipoDia: _TipoDia;
};

export type _DiaNoLaboral = {
    descripcion: string;
    diaNoLaboralId: number;
};

export type _TipoDia = {
    colorHex: string;
    descripcion: string;
    tipoDiaId: number;
};

export type _CalendarioRequest = {
    anio: number;
    mes: number;
};

export type _CalendarioResponse = {
    infoCalendario: _InfoCalendario;
    turnos: _Turno[];
};

export type _Leyenda = {
    colorHex: string;
    descripcion: string;
    tipoDiaId: number;
};

export type _LimiteDonadores = {
    configuracionCalendarioDonadorId: number;
    diasSemanaFk: number;
    diasSemanas: string;
    maxDonadores: number;
    turnoFk: number;
    turno: string;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: Date;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: Date | null;
};

export type _DiasNoLaboral = {
    diaNoLaboralId: number;
    tipoDiaFk: number;
    tipoDia: string;
    descripcion: string;
    fechaInicio: Date;
    fechaFin: Date;
    maxDonadores: number | null;
    turnoFk: number;
    turno: string;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: Date;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: Date | null;
};

export type _DiaNoLaboralRequest = {
    id?: number;
    tipoDiaFk: number;
    descripcion: string;
    fechaInicio: string;
    fechaFin: string;
    maxDonadores: number | null;
    turnoFk: number;
};

export type _DiaNoLaboralUpdateRequest = {
    id?: number;
    descripcion: string;
    maxDonadores?: number;
};

export type _MaxDonadoresRequest = {
    data: _Data;
};

export type _Data = {
    turnoFk: number;
    diaaDeSemana: _DiaaDeSemana[];
};

export type _DiaaDeSemana = {
    id: number;
    maxDonadores: number;
};
