import { requestLocalApi } from "src/utils/requestLocalAPI";


export const reportesRequest = {
    getReports: async () => requestLocalApi({
        method: 'POST',
        target: 'imprimir/ver/todos',
    })
}