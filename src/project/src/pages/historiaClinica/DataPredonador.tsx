import { formatDate } from 'date-fns';

import { DisplayField } from './DisplayField';
import type { _HistoriaClinicaParams } from 'models/historiaClinica';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';

type _DataPredonadorProps = {
    className: string;
    params: _HistoriaClinicaParams;
};

export const DataPredonador = ({ className, params }: _DataPredonadorProps) => {
    const {
        codigoPostal,
        domicilio,
        escolaridad,
        estadoCivil,
        fecha,
        fechaNacimiento,
        fullNamePredonador,
        hora,
        ingresoId,
        ocupacion,
    } = params;

    return (
        <>
            <div className={`grid grid-cols-8 auto-rows-auto gap-2 ${className}`}>
                <DisplayField label="Ingreso" nameField="ingreso" value={ingresoId} />
                <DisplayField
                    label="Predonador"
                    nameField="predonador"
                    value={fullNamePredonador}
                    className="col-span-3"
                />
                <div className="grid grid-cols-3 gap-2">
                    <DisplayField
                        className="col-span-2"
                        label="Fecha nacimiento"
                        nameField="fechaNacimiento"
                        value={fechaNacimiento ? formatDateDdMmYyyy(fechaNacimiento) : ''}
                    />
                    <DisplayField
                        label="Edad"
                        nameField="edad"
                        value={new Date().getFullYear() - new Date(fechaNacimiento!).getFullYear()}
                    />
                </div>
                <DisplayField label="Estado civil" nameField="estadoCivil" value={estadoCivil} />
                <DisplayField
                    label="Ocupacion"
                    nameField="ocupacion"
                    value={ocupacion}
                    className="col-span-2"
                />
                <DisplayField
                    className="col-span-2"
                    label="Escolaridad"
                    nameField="escolaridad"
                    value={escolaridad}
                />
                <div className="grid grid-cols-4 col-span-2 gap-2">
                    <DisplayField
                        className="col-span-3"
                        label="Domicilio"
                        nameField="domicilio"
                        value={domicilio}
                    />
                    <DisplayField label="Código postal" nameField="cp" value={codigoPostal} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <DisplayField
                        label="Fecha"
                        nameField="fecha"
                        value={fecha ? formatDate(fecha, 'dd/MM/yyyy') : ''}
                    />
                    <DisplayField label="Hora" nameField="Hora" value={hora} />
                </div>
            </div>
        </>
    );
};
