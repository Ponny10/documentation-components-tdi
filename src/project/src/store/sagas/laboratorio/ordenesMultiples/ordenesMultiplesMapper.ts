import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import type {
    _OrdenesMultiples,
    _OrdenesMultiplesResponse,
} from 'models/laboratorio/ordenesMultiples';
import { formatDateTime } from 'src/utils/formatDates';

const { fromApiOrderColumns } = baseCatalogMapper;
const formatNullableDate = (date: string | null) => (date ? formatDateTime(date) : null);

export const ordenesMultiplesMapper = {
    fromApi: (
        data: _ResponseApiDataWithChecked<_OrdenesMultiplesResponse>,
    ): _ResponseApiDataWithChecked<_OrdenesMultiples> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                ingresoClave: value.ingresoClave ?? '',
                solicitudClave: value.solicitudClave ?? '',
                fragmentaciones: value.fragmentaciones ?? [],
                esExterno: value.esExterno ?? null,
                enviada: value.enviada ?? false,
                folioSatelite: value.folioSatelite ?? '',
                folioConcentrador: value.folioConcentrador ?? '',
                paciente: value.paciente
                    ? {
                          ...value.paciente,
                          fechaNacimiento: formatDateTime(value.paciente.fechaNacimiento),
                      }
                    : null,
                donador: value.donador
                    ? {
                          ...value.donador,
                          fechaNacimiento: formatDateTime(value.donador.fechaNacimiento),
                      }
                    : null,
                estudios: value.estudios.map((estudio) => ({
                    ...estudio,
                    analito: estudio.analito.map((analito) => ({
                        ...analito,
                        checked: analito.checked ?? estudio.checked ?? value.checked,
                        isValidFromUI: analito.isValidFromUI ?? analito.isValid,
                        fechaDesvalida: formatNullableDate(analito.fechaDesvalida),
                        fechaValido: formatNullableDate(analito.fechaValido),
                        fechaAsistio: formatNullableDate(analito.fechaAsistio),
                        fechaModifico: formatNullableDate(analito.fechaModifico),
                        fechaCreo: formatNullableDate(analito.fechaCreo),
                        fechaTomaMuestra: formatNullableDate(analito.fechaTomaMuestra),
                    })),
                    checked: estudio.checked ?? value.checked,
                })),
                unidadMedica: value.unidadHospital,
            })),
        },
        metadata: data.metadata,
    }),
    fromApiOrderColumns,
};
