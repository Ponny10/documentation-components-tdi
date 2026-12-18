import { Text } from 'components/Text';
import type { _Dia } from 'models/laboratorio/calendario';

type _DateMonthProps = {
    date: Date;
    eventosPorFecha: Map<string, _Dia>;
};

export const DateMonth = ({ date, eventosPorFecha }: _DateMonthProps) => {
    const dia = eventosPorFecha.get(date.toDateString());
    return (
        <div className="flex flex-col">
            <Text
                className="text-start text-xs text-base-700 px-2 w-full h-2"
                custom
                styles={{
                    backgroundColor: dia ? dia.tipoDia.colorHex : '',
                }}
            />
            <div className="flex flex-row justify-between px-2">
                <Text
                    custom
                    className="text-xl text-base-700 text-end"
                    text={date.getDate().toString()}
                />
                {dia && (
                    <>
                        <Text
                            custom
                            className="text-xs text-base-700 text-end"
                            text={
                                dia.maximoDonadores && dia.maximoDonadores > 0
                                    ? `${dia.ordenesDelDia} / ${dia.maximoDonadores}`
                                    : ''
                            }
                        />
                    </>
                )}
            </div>
            <Text
                custom
                className="text-xs text-base-700"
                text={dia && dia.diaNoLaboral ? `${dia.diaNoLaboral.descripcion}` : ''}
            />
        </div>
    );
};
