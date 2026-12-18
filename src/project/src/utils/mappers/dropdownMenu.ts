import type { _DropdownAdapter, _DropdownOption } from 'models/components/dropdownMenu';

export const identityAdapter: _DropdownAdapter<_DropdownOption> = (data) => data;

export const idNameAdapter: _DropdownAdapter<{ id: number | string; name: string }> = (data) =>
    data.map((item) => ({ label: item.name, value: String(item.id) }));

export const uuidTitleAdapter: _DropdownAdapter<{ uuid: string; title: string }> = (data) =>
    data.map((item) => ({ label: item.title, value: item.uuid }));

export const itemCatalogAdapter: _DropdownAdapter<{ id: number; descripcion: string }> = (data) =>
    data.map((item) => ({ label: item.descripcion, value: String(item.id) }));
