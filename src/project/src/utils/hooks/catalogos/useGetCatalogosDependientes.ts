import { useEffect, useRef, useState } from 'react';

import type { UnknownAction } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

import type { RootState } from 'store/index';

const EMPTY_EXCLUDED_DEPENDENCIES: string[] = [];

type UseGetCatalogosDependientesProps = {
    context: string;
    excludedDependencies?: readonly string[];
    selector: (state: RootState) => {
        dependenciasCatalogos: _CatalogDependencies;
        dependenciasCatalogosValidation: _CatalogValidationResponse;
    };
    catalogosDependientes: Record<string, _CatalogEntry | null>;
    actions: {
        getCatalogDependencies: (validationCatalogs: any) => UnknownAction;
        getCatalogDependenciesValidation: (validationCatalogs: any) => UnknownAction;
        getCatalogs: (validationCatalogs: any) => UnknownAction;
    };
};

export const useGetCatalogosDependiente = ({
    context,
    excludedDependencies = EMPTY_EXCLUDED_DEPENDENCIES,
    selector,
    catalogosDependientes,
    actions,
}: UseGetCatalogosDependientesProps) => {
    const dispatch = useDispatch();
    const [validate, setValidate] = useState<boolean>(false);
    const [step, setStep] = useState<number>(1);
    const [validationCatalogs, setValidationCatalogs] = useState<_CatalogValidationRequest>({
        context,
        catalogs: {},
    });

    const { dependenciasCatalogos, dependenciasCatalogosValidation } = useSelector(selector);
    const validacionAnterior = useRef<_CatalogValidationResponse | null>(null);

    useEffect(() => {
        if (step === 2 && validate) setStep(3);
    }, [step, validate]);

    useEffect(() => {
        if (step === 1) {
            if (dependenciasCatalogos.dependencies.length === 0) {
                dispatch(actions.getCatalogDependencies(validationCatalogs.context));
            }
            setStep(2);
            return;
        }

        if (step === 2) {
            if (dependenciasCatalogos.dependencies.length === 0) return;

            const catalogosPersistentes: Record<string, Date> = {};
            dependenciasCatalogos.dependencies
                .filter((value) => !excludedDependencies.includes(value))
                .forEach((value) => {
                    const combo = catalogosDependientes[value];
                    if (combo) catalogosPersistentes[value] = combo.lastUpdated;
                });

            setValidationCatalogs((prev) => {
                const previousCatalogs = prev.catalogs;
                const sameCatalogs =
                    Object.keys(previousCatalogs).length ===
                        Object.keys(catalogosPersistentes).length &&
                    Object.entries(catalogosPersistentes).every(([catalog, lastUpdated]) => {
                        const previous = previousCatalogs[catalog];
                        if (previous == null) return false;

                        // Las fechas del catálogo pueden llegar como texto desde JSON.
                        return new Date(previous).getTime() === new Date(lastUpdated).getTime();
                    });
                return sameCatalogs ? prev : { ...prev, catalogs: catalogosPersistentes };
            });
            setValidate(true);
            return;
        }

        if (step === 3) {
            validacionAnterior.current = dependenciasCatalogosValidation;
            dispatch(actions.getCatalogDependenciesValidation(validationCatalogs));
            setStep(4);
            return;
        }

        if (step === 4) {
            if (dependenciasCatalogosValidation === validacionAnterior.current) return;

            const missingDependencies = dependenciasCatalogosValidation.missingDependencies.filter(
                (dependency) => !excludedDependencies.includes(dependency),
            );

            setStep(5);
            if (missingDependencies.length > 0) {
                dispatch(actions.getCatalogs(validationCatalogs));
            }
            return;
        }
    }, [step, dependenciasCatalogos, dependenciasCatalogosValidation, excludedDependencies]);
};
