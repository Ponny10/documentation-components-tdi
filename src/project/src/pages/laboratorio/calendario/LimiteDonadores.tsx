import { useEffect, useMemo, useState } from 'react';

import { useDispatch } from 'react-redux';

import { Input } from 'components/Input';
import { Text } from 'components/Text';
import type {
    _DiaaDeSemana,
    _LimiteDonadores,
    _MaxDonadoresRequest,
} from 'models/laboratorio/calendario';
import Button from 'components/Button';
import { actions } from 'store/slices';

type _LimiteDonadoresProps = {
    limiteDonandores: _LimiteDonadores[];
    turno: string;
    turnoId: number;
};

export const LimiteDonadores = ({ limiteDonandores, turno, turnoId }: _LimiteDonadoresProps) => {
    const limiteDiaDonadores = useMemo(() => {
        return limiteDonandores
            .filter((res) => res.turno === turno)
            .sort((a, b) => a.diasSemanaFk - b.diasSemanaFk);
    }, [limiteDonandores, turno]);

    const [limiteDonadoresInicial, setLimiteDonadoresInicial] = useState(limiteDiaDonadores);
    const [hayCambios, setHayCambios] = useState(false);

    const dispatch = useDispatch();

    useEffect(() => {
        setLimiteDonadoresInicial(limiteDiaDonadores);
        setHayCambios(false);
    }, [limiteDiaDonadores]);

    const handleChange = (diasSemanaFk: number, value: number) => {
        const nuevosValores = limiteDonadoresInicial.map((item) =>
            item.diasSemanaFk === diasSemanaFk ? { ...item, maxDonadores: value } : item,
        );

        setLimiteDonadoresInicial(nuevosValores);

        const cambioDetectado = nuevosValores.some(
            (item, index) => item.maxDonadores !== limiteDiaDonadores[index]?.maxDonadores,
        );

        setHayCambios(cambioDetectado);
    };

    const handleGuardar = () => {
        const payload = limiteDonadoresInicial.map(
            (item): _DiaaDeSemana => ({
                id: item.diasSemanaFk,
                maxDonadores: item.maxDonadores,
            }),
        );

        const query: _MaxDonadoresRequest = {
            data: {
                diaaDeSemana: payload,
                turnoFk: turnoId,
            },
        };

        dispatch(actions.laboratorio.calendario.updateMaxDonares(query));
    };

    return (
        <div className="flex flex-col border-b border-base-300 pb-2 mb-2">
            <Text text="Límite de citas" custom className="text-sm font-medium text-base-700" />
            {limiteDonadoresInicial.map((dia, i) => (
                <div className="flex flex-row justify-between items-center mb-1" key={i}>
                    <Text text={dia.diasSemanas + ':'} custom className="text-sm text-base-700" />
                    <Input
                        name={dia.diasSemanas}
                        value={dia.maxDonadores}
                        onChange={(e) => handleChange(dia.diasSemanaFk, Number(e.target.value))}
                        width={90}
                        type="number"
                    />
                </div>
            ))}
            <Button
                typeButton="custom"
                className={`border border-base-300 text-base-500 ${hayCambios ? 'cursor-pointer hover:bg-base-100 hover:text-base-700' : 'cursor-not-allowed'}`}
                text="Actualizar"
                disabled={!hayCambios}
                onClick={handleGuardar}
            />
        </div>
    );
};
