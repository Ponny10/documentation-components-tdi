import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Button from 'components/Button';
import { Divider } from 'components/Divider';
import Form from 'components/Form';
import { FormField } from 'components/Form/FormField';
import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { schemaBuscarBolsas, type _SchemaBuscarBolsas } from './schema';

type _ModalBuscarBolsasProps = {
    isOpen: boolean;
    onClose: () => void;
    onSearch: (filters: _SchemaBuscarBolsas) => void;
};

export const ModalBuscarBolsas = ({ isOpen, onClose, onSearch }: _ModalBuscarBolsasProps) => {
    const methods = useForm<_SchemaBuscarBolsas>({
        resolver: zodResolver(schemaBuscarBolsas),
        defaultValues: {
            unidad: '',
            producto: '',
            donador: '',
            fechaEntrada: '',
        },
    });

    return (
        <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={960}>
            <Text
                className="text-center text-2xl font-semibold text-base-700"
                custom
                text="Buscar bolsas"
            />
            <Divider className="mt-2 mb-2" />
            <Form methods={methods} onSubmit={onSearch} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                    <FormField component={Input} label="Unidad" name="unidad" />
                    <FormField component={Input} label="Producto" name="producto" />
                    <FormField component={Input} label="Donador" name="donador" />
                    <FormField
                        component={Input}
                        label="Fecha de entrada"
                        name="fechaEntrada"
                        type="date"
                    />
                </div>
                <Text
                    className="rounded-sm border border-base-200 bg-base-50 p-4 text-sm text-base-500"
                    custom
                    text="Resultados disponibles al integrar endpoint de búsqueda."
                />
                <div className="flex justify-end gap-3">
                    <Button onClick={onClose} text="Cancelar" typeButton="outline" />
                    <Button svgName="search" text="Buscar" type="submit" />
                </div>
            </Form>
        </Modal>
    );
};
