import { Text } from 'components/Text';
import type { _Leyenda } from 'models/laboratorio/calendario';

type _LeyendasProps = {
    leyendas: _Leyenda[];
};

export const Leyendas = ({ leyendas }: _LeyendasProps) => {
    return (
        <div className="flex flex-col border-b border-base-300 pb-2 mb-2">
            <Text custom className="text-sm font-medium text-base-700 mb-1" text="Leyenda" />
            {leyendas &&
                leyendas.map((leyenda) => (
                    <div className="flex items-center gap-1" key={leyenda.tipoDiaId}>
                        <div
                            className="w-6 h-3.5 rounded-sm"
                            style={{ backgroundColor: leyenda.colorHex }}
                        />
                        <Text custom className="text-sm text-base-700" text={leyenda.descripcion} />
                    </div>
                ))}
        </div>
    );
};
