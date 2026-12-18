import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import Button from 'components/Button';
import { Select } from 'components/Select';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';

export default function ConfiguracionImpresiones() {
    const selector = useSelector((state: RootState) => state.dashboard.configuracionImpresiones);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(actions.dashboard.configuracionImpresiones.getImpresoras());
        dispatch(actions.dashboard.configuracionImpresiones.getConfiguracionActual());
    }, []);

    const handleOnChange = (tipo: number, impresora: string) => {
        dispatch(
            actions.dashboard.configuracionImpresiones.updateDraft({
                tipo,
                impresora,
            }),
        );
    };

    const areChanges = JSON.stringify(selector.config) !== JSON.stringify(selector.configDraft);

    return (
        <main className="w-full h-full p-4 flex flex-col">
            <Text className="text-base-700 text-xl font-bold mb-4" type="h1" custom>
                CONFIGURACIÓN DE IMPRESIONES
            </Text>
            <div className="w-1/2 space-y-5">
                <div className="flex">
                    <Text className="basis-1/3" type="span" custom>
                        Etiqueta chica:
                    </Text>
                    <Select
                        className="basis-2/3"
                        value={selector.configDraft.find((c) => c.tipo === 1)?.impresora || ''}
                        defaultValue="Seleccione una impresora..."
                        options={selector.impresoras.map((impresora) => ({
                            label: impresora,
                            value: impresora,
                        }))}
                        onChange={(value) => handleOnChange(1, value as string)}></Select>
                </div>
                <div className="flex">
                    <Text className="basis-1/3" type="span" custom>
                        Etiqueta grande:
                    </Text>
                    <Select
                        className="basis-2/3"
                        value={selector.configDraft.find((c) => c.tipo === 2)?.impresora || ''}
                        defaultValue="Seleccione una impresora..."
                        options={selector.impresoras.map((impresora) => ({
                            label: impresora,
                            value: impresora,
                        }))}
                        onChange={(value) => handleOnChange(2, value as string)}></Select>
                </div>
                <div className="flex">
                    <Text className="basis-1/3" type="span" custom>
                        Reportes:
                    </Text>
                    <Select
                        className="basis-2/3"
                        value={selector.configDraft.find((c) => c.tipo === 3)?.impresora || ''}
                        defaultValue="Seleccione una impresora..."
                        options={selector.impresoras.map((reporte) => ({
                            label: reporte,
                            value: reporte,
                        }))}
                        onChange={(value) => handleOnChange(3, value as string)}></Select>
                </div>
            </div>
            <div className="mt-auto flex justify-end space-x-6">
                <Button
                    size="lg"
                    className="text-base-700"
                    onClick={() => {
                        dispatch(
                            actions.dashboard.configuracionImpresiones.imprimir({
                                reportes: [
                                    {
                                        reporte: '5',
                                        formula: "{Diagnosticos.Clave}='A57X'",
                                        datoimpresion: '',
                                    },
                                ],
                                reimpresion: true,
                            }),
                        );
                    }}>
                    Test reporte
                </Button>
                <Button
                    size="lg"
                    className="text-base-700"
                    onClick={() => {
                        dispatch(
                            actions.dashboard.configuracionImpresiones.imprimir({
                                reportes: [
                                    {
                                        reporte: '2',
                                        formula: "{Ingresos.Clave}='452400134'",
                                        datoimpresion: '123456',
                                    },
                                ],
                                reimpresion: true,
                            }),
                        );
                    }}>
                    Test etiqueta chica
                </Button>
                <Button
                    size="lg"
                    className="text-base-700"
                    disabled={!areChanges}
                    onClick={() =>
                        dispatch(
                            actions.dashboard.configuracionImpresiones.saveConfiguracion(
                                selector.configDraft,
                            ),
                        )
                    }>
                    Actualizar
                </Button>
            </div>
        </main>
    );
}
