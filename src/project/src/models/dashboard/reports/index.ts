export type _ReportsResponse = {
    total: number;
    reportes: _Report[];
}

export type _Report = {
    nombre: string;
    url: string;
}

export type _ReportState = {
    reports: _ReportsResponse;
}