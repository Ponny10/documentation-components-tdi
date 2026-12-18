import { SearchTrazabilidadBolsa } from './SearchTrazabilidadBolsa';
import { TrazabilidadBolsasTabs } from './TrazabilidadBolsasTabs';

export const TrazabilidadBolsas = () => {
    return (
        <div className="flex h-full min-h-0 flex-col gap-2">
            <SearchTrazabilidadBolsa />
            <TrazabilidadBolsasTabs />
        </div>
    );
};
