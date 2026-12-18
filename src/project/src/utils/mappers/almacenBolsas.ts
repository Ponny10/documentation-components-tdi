import type {
    _OrderColumns,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { ALMACEN_BOLSA_COLUMN_FIELDS } from 'models/bancoDeSangre/almacenBolsas';

const normalizeName = (value: string) =>
    value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]/g, '')
        .toLowerCase();

export const mapAlmacenBolsaPreferences = (
    preferences: _OrderColumnsResponse[],
): _OrderColumns[] => {
    const seenFields = new Set<string>();
    const knownFields = ALMACEN_BOLSA_COLUMN_FIELDS.map((field) => String(field));

    return preferences
        .flatMap((preference) => {
            const fieldName = [preference.field, preference.nombre]
                .map(normalizeName)
                .map((value) =>
                    knownFields.find((field) => normalizeName(field) === value),
                )
                .find((field) => field !== undefined);

            if (!fieldName || seenFields.has(fieldName)) return [];
            seenFields.add(fieldName);

            return [{ ...preference, field: fieldName }];
        })
        .sort((first, second) => first.orden - second.orden);
};
