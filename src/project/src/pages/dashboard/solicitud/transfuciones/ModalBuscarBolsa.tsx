import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useEffect, type KeyboardEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { FormField } from 'components/Form/FormField';
import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import type { AppDispatch, RootState } from 'store/index';
import { actions } from 'store/slices';
import type { _SearchBolsa, _SolicitudTransfusionLocal } from 'models/dashboard/solicitud';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';

const schema = z.object({
    bolsaClave: z.string().trim().min(1, 'Campo requerido'),
    confirmarBolsaClave: z.string().trim().min(1, 'Campo requerido'),
    componente: z.string().trim().min(1, 'Campo requerido'),
    donador: z.string().trim(),
    fechaCaducidad: z.string().trim(),
    temperatura: z.string().trim(),
});

type _FormValues = z.infer<typeof schema>;

type _Props = {
    isOpen: boolean;
    onAgregar: (values: _FormValues) => void;
    onClose: () => void;
    solicitudId: number;
};

const searchFields = ['bolsaClave', 'confirmarBolsaClave', 'componente'] as const;
type _SearchField = (typeof searchFields)[number];

const defaultValues: _FormValues = {
    bolsaClave: '',
    confirmarBolsaClave: '',
    componente: '',
    donador: '',
    fechaCaducidad: '',
    temperatura: '',
};

export const ModalBuscarBolsa = ({ isOpen, onClose, onAgregar, solicitudId }: _Props) => {
    const { searchBolsa } = useSelector((state: RootState) => state.dashboard.solicitud);

    const dispatch = useDispatch<AppDispatch>();
    const methods = useForm<_FormValues>({
        resolver: zodResolver(schema),
        defaultValues,
    });
    const bolsaClave = methods.watch('bolsaClave');
    const confirmarBolsaClave = methods.watch('confirmarBolsaClave');
    const componente = methods.watch('componente');

    useEffect(() => {
        searchFields.forEach((field) => {
            if (methods.getValues(field).trim()) methods.clearErrors(field);
        });
    }, [bolsaClave, confirmarBolsaClave, componente, methods]);

    useEffect(() => {
        if (!isOpen) {
            methods.reset(defaultValues);
            dispatch(actions.dashboard.solicitud.setSearchBolsa(null));
        }
        return () => methods.reset(defaultValues);
    }, [dispatch, isOpen, methods]);

    useEffect(() => {
        if (!searchBolsa) return;
        methods.setValue('donador', searchBolsa.donador);
        methods.setValue('fechaCaducidad', formatDateDdMmYyyy(searchBolsa.fechaCaducidad));
    }, [methods, searchBolsa]);

    const validateSearchFields = useCallback(() => {
        const values = methods.getValues();
        const emptyFields = searchFields.filter((field) => !values[field].trim());

        emptyFields.forEach((field) => {
            methods.setError(field, { type: 'required', message: 'Campo requerido' });
        });

        searchFields
            .filter((field) => !emptyFields.includes(field))
            .forEach((field) => methods.clearErrors(field));

        return emptyFields.length === 0;
    }, [methods]);

    const handleSearchBolsa = useCallback(() => {
        const { bolsaClave, componente } = methods.getValues();
        if (!validateSearchFields()) return;

        const payload: _SearchBolsa = {
            bolsaClave: bolsaClave.trim(),
            componente: componente.trim(),
            solicitudId,
        };

        dispatch(actions.dashboard.solicitud.getSearchBolsa(payload));
    }, [dispatch, methods, solicitudId, validateSearchFields]);

    const isSearchField = (name: string): name is _SearchField =>
        searchFields.includes(name as _SearchField);

    const handleSearchFieldKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== 'Enter') return;
        if (!isSearchField((event.target as HTMLInputElement).name)) return;
        event.preventDefault();
        event.stopPropagation();
        handleSearchBolsa();
    };

    const handleAgregar = (values: _FormValues) => {
        const temperatura = values.temperatura.trim();
        const transfusion: _SolicitudTransfusionLocal = {
            localId: crypto.randomUUID(),
            fragmentacionFk: searchBolsa?.fragmentacionFk ?? null,
            componenteFk: searchBolsa?.componenteFk ?? null,
            componente: searchBolsa?.componente ?? values.componente.trim(),
            bolsaClave: values.bolsaClave.trim(),
            donador: searchBolsa?.donador ?? '',
            fechaCaducidad: searchBolsa?.fechaCaducidad ?? '',
            temperatura: temperatura ? Number(temperatura) : null,
        };

        dispatch(actions.dashboard.solicitud.addTransfusionLocal(transfusion));
        onAgregar(values);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={560}>
            <Text
                text="Buscar bolsa"
                custom
                className="text-2xl text-base-700 font-semibold text-center"
            />
            <Divider className="mt-2 mb-2" />
            <Form methods={methods} onSubmit={handleAgregar}>
                <div className="grid grid-cols-1 gap-2" onKeyDownCapture={handleSearchFieldKeyDown}>
                    <FormField name="bolsaClave" component={Input} label="Clave de bolsa" />
                    <FormField name="componente" component={Input} label="Componente" />
                    <FormField
                        name="confirmarBolsaClave"
                        component={Input}
                        label="Confirmar bolsa"
                        placeholder="Ingrese de nuevo la clave de bolsa"
                    />
                    <FormField disabled name="donador" component={Input} label="Donador" />
                    <FormField
                        disabled
                        name="fechaCaducidad"
                        component={Input}
                        label="Fecha caducidad"
                    />
                    <FormField name="temperatura" component={Input} label="Temperatura C°" />
                </div>
                <div className="mt-2 flex justify-end gap-2">
                    <Button className="text-base-700" text="Cerrar" onClick={onClose} />
                    <Button className="text-base-700" text="Agregar" type="submit" />
                </div>
            </Form>
        </Modal>
    );
};
