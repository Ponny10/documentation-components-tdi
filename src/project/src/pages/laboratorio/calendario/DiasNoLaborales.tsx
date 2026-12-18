import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { Text } from 'components/Text';
import type { _DiasNoLaboral } from 'models/laboratorio/calendario';

type _DiasNoLaboralesProps = {
    date: Date;
    diasNoLaborales?: _DiasNoLaboral[];
    turno: number;
};

export const DiasNoLaborales = ({ date, turno, diasNoLaborales }: _DiasNoLaboralesProps) => {
    return (
        <div className="flex flex-col gap-2 overflow-y-auto">
            <Text
                custom
                className="text-sm text-base-700 font-medium"
                text="Días no laborales del mes"
            />
            {diasNoLaborales &&
                diasNoLaborales
                    .filter(
                        (dia) =>
                            dia.turnoFk === turno &&
                            new Date(dia.fechaInicio).getMonth() === new Date(date).getMonth(),
                    )
                    .map((dia, i) => (
                        <div
                            key={i}
                            className="flex flex-col border border-base-300 p-2 rounded-md shadow">
                            <div className="flex flex-row gap-2">
                                <Text
                                    className="text-sm text-base-700 font-medium"
                                    custom
                                    text="Tipo:"
                                />
                                <Text
                                    className="text-sm text-base-700 flex"
                                    custom
                                    text={dia.tipoDia}
                                />
                            </div>
                            {dia.descripcion && (
                                <div className="flex flex-row gap-2">
                                    <Text
                                        className="text-sm text-base-700 font-medium"
                                        custom
                                        text="Descripción:"
                                    />
                                    <Text
                                        className="text-sm text-base-700 flex"
                                        custom
                                        text={dia.descripcion}
                                    />
                                </div>
                            )}
                            <div className="flex flex-row gap-2">
                                <Text
                                    className="text-sm text-base-700 font-medium"
                                    custom
                                    text="Fecha inicio:"
                                />
                                <Text
                                    className="text-sm text-base-700 flex"
                                    custom
                                    text={formatDateDdMmYyyy(dia.fechaInicio)}
                                />
                            </div>
                            <div className="flex flex-row gap-2">
                                <Text
                                    className="text-sm text-base-700 font-medium"
                                    custom
                                    text="Fecha fin:"
                                />
                                <Text
                                    className="text-sm text-base-700 flex"
                                    custom
                                    text={formatDateDdMmYyyy(dia.fechaFin)}
                                />
                            </div>
                        </div>
                    ))}
        </div>
    );
};
