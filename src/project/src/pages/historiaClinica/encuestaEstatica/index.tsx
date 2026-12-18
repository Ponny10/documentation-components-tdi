// TabsHistoriaClinica.tsx
import { useEffect, useMemo, useState } from 'react';

import { AntecedentesGineco } from 'pages/historiaClinica/encuestaEstatica/antecedentesGineco';
import { ExploracionFisica } from 'pages/historiaClinica/encuestaEstatica/exploracionFisica';
import { Mediciones } from 'pages/historiaClinica/encuestaEstatica/mediciones';
import Button from 'components/Button';
import { useDispatch, useSelector } from 'react-redux';
import { actions } from 'store/slices';
import type { RootState } from 'store/index';

type _TabsHistoriaClinicaProps = {
    ingresoId: number;
    disabled?: boolean;
};

export const TabsHistoriaClinica = ({ ingresoId, disabled = false }: _TabsHistoriaClinicaProps) => {
    const [activeTab, setActiveTab] = useState<string>('mediciones');

    const { donador, exploracionEditadas, medidasEditadas } = useSelector(
        (store: RootState) => store.historiaClinica,
    );
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(actions.historiaClinica.getHistoriaClinica(ingresoId));
        dispatch(
            actions.firmas.getFirmas({
                ingresoFk: ingresoId,
                tipo: 'historiaClinica',
            }),
        );
    }, []);

    const medidasList = useMemo(() => Object.values(medidasEditadas), [medidasEditadas]);
    const exploracionesList = useMemo(
        () => Object.values(exploracionEditadas),
        [exploracionEditadas],
    );

    const tieneAntecedentesGineco =
        donador.sexoFk === 2 && medidasList.some((medida) => medida.sexoFk === 2);

    const tabsHistoriaClinica: _Tab[] = [
        {
            label: 'Mediciones',
            path: 'mediciones',
        },
        {
            label: 'Exploración física',
            path: 'exploracionFisica',
        },
        ...(tieneAntecedentesGineco
            ? [
                  {
                      label: 'Antecedentes Gineco-obstétricos',
                      path: 'antecedentesGinecoObstreticos',
                  },
              ]
            : []),
    ];

    const TAB_COMPONENTS: Record<string, React.ReactNode> = {
        mediciones: <Mediciones dispatch={dispatch} mediciones={medidasList} />,
        exploracionFisica: (
            <ExploracionFisica dispatch={dispatch} exploraciones={exploracionesList} />
        ),
        antecedentesGinecoObstreticos: (
            <AntecedentesGineco dispatch={dispatch} mediciones={medidasList} />
        ),
    };

    const visibleTab = tabsHistoriaClinica.some((tab) => tab.path === activeTab)
        ? activeTab
        : 'mediciones';

    return (
        <div className="flex-1 mr-4">
            <div className="flex border rounded-sm border-none gap-0.5">
                {tabsHistoriaClinica.map((tab) => {
                    const isActive = visibleTab === tab.path;

                    return (
                        <Button
                            key={tab.path}
                            onClick={() => setActiveTab(tab.path)}
                            className={`
                                px-3 py-3 text-sm transition-colors duration-300
                                border border-base-700
                                ${
                                    isActive
                                        ? 'border-base-300 text-base-700 bg-base-100'
                                        : 'border rounded-xs gap-0.5 text-base-700 hover:text-base-500'
                                }
                            `}
                            typeButton="custom">
                            {tab.label}
                        </Button>
                    );
                })}
            </div>
            <div className="py-2 bg-white rounded-b-md h-full">
                <fieldset className="contents" disabled={disabled}>
                    {TAB_COMPONENTS[visibleTab]}
                </fieldset>
            </div>
        </div>
    );
};
