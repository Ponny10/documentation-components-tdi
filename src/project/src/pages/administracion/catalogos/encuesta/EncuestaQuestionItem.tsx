import { useSelector } from 'react-redux';

import { TextArea } from 'components/TextArea';
import Checkbox from 'components/CheckBox';
import { DropdownMenu } from 'components/DropdownMenu';
import { itemCatalogAdapter } from 'utils/mappers/dropdownMenu';
import { Input } from 'components/Input';
import { Select } from 'components/Select';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { RootState } from 'store/index';
import type {
    _SeccionOption,
    _SeccionQuestion,
} from 'models/administracion/catalogos/encuestaSeccion';

const QUESTION_TYPES_IDS = {
    TEXTO: 1,
    NUMERO: 5,
    FECHA: 6,
    OPCIONES: 4,
    BOOLEANO: 2,
};

type EncuestaQuestionItemProps = {
    question: _SeccionQuestion;
    onRemove?: () => void;
    readOnly?: boolean;
    onUpdate: (changes: Partial<_SeccionQuestion>) => void;
    onUpdateOptions: (options: _SeccionOption[]) => void;
    removing?: boolean;
};

const EncuestaQuestionItem = ({
    question,
    onRemove,
    readOnly = false,
    onUpdate,
    onUpdateOptions,
    removing,
}: EncuestaQuestionItemProps) => {
    const { tipoDatoRespuestaCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.tipoDatoRespuestaReducer,
    );

    const { motivosRechazoCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.motivoRechazoReducer,
    );

    const { readOnlyModalEncuestaIneerCRUD } = useSelector(
        (state: RootState) => state.administracion.catalogos.encuestaReducer,
    );

    const questionType = question.type;
    const options = question.options;

    const getChecked = (opt: _SeccionOption) => {
        const hasAnswer = question.answer !== '' && question.answer !== null;
        return hasAnswer ? String(question.answer) === opt.value : opt.esDefault;
    };

    const handleLabelChange = (id: string | number, newLabel: string) => {
        console.log(id, newLabel);
        onUpdateOptions(options.map((o) => (o.id === id ? { ...o, label: newLabel } : o)));
    };

    const handleAddOption = () => {
        if (options.length >= 6) return;
        onUpdateOptions([
            ...options,
            {
                id: `opt-${Date.now()}`,
                label: `Opción ${options.length + 1}`,
                value: String(options.length + 1),
                esDefault: false,
                motivoRechazoFk: 0,
            },
        ]);
    };

    const handleRemoveOption = () => {
        if (options.length <= 2) return;
        onUpdateOptions(options.slice(0, -1));
    };

    return (
        <div
            className={`relative flex flex-col h-80 p-4 rounded-md border border-gray-300 shadow-md
                transition-all duration-300 origin-top
                ${removing ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}
            `}>
            {!readOnly && (
                <Svg
                    name="x"
                    size={20}
                    className="absolute top-0 text-base-400 cursor-pointer hover:text-base-800"
                    onClick={onRemove}
                />
            )}
            <div className="flex-1 flex items-start gap-2 mt-6 mb-4 min-w-0 max-h-min">
                <Text custom text="Tipo Pregunta" className="text-base-700 text-xs font-semibold" />
                {readOnly ? (
                    <span className="text-base-700 text-sm font-semibold capitalize">
                        {questionType.descripcion}
                    </span>
                ) : (
                    <Select
                        options={
                            tipoDatoRespuestaCombo?.data.map((o) => ({
                                label: o.descripcion,
                                value: o.id,
                            })) ?? []
                        }
                        defaultValue="Selecciona un tipo de pregunta"
                        value={questionType.id}
                        onChange={(value) => {
                            const selectedId = Number(value);
                            const descripcion =
                                tipoDatoRespuestaCombo?.data.find((o) => o.id === selectedId)
                                    ?.descripcion ?? '';

                            const defaultOptions =
                                selectedId === QUESTION_TYPES_IDS.BOOLEANO
                                    ? [
                                          {
                                              id: 'opt-si',
                                              label: 'Sí',
                                              value: '1',
                                              esDefault: false,
                                              motivoRechazoFk: 0,
                                          },
                                          {
                                              id: 'opt-no',
                                              label: 'No',
                                              value: '0',
                                              esDefault: true,
                                              motivoRechazoFk: 0,
                                          },
                                      ]
                                    : selectedId === QUESTION_TYPES_IDS.OPCIONES
                                      ? [
                                            {
                                                id: 'opt-1',
                                                label: 'Opción 1',
                                                value: '1',
                                                esDefault: true,
                                                motivoRechazoFk: 0,
                                            },
                                            {
                                                id: 'opt-2',
                                                label: 'Opción 2',
                                                value: '2',
                                                esDefault: false,
                                                motivoRechazoFk: 0,
                                            },
                                        ]
                                      : [];

                            onUpdate({ type: { id: selectedId, descripcion } });
                            onUpdateOptions(defaultOptions);
                        }}
                        className="w-full min-w-0"
                    />
                )}
            </div>

            <div className="mb-4">
                <Text custom text="Pregunta" className="text-base-700 text-sm font-semibold" />
                <Input
                    placeholder="Escribe tu pregunta aquí"
                    name="question"
                    disabled={readOnly}
                    value={question.question}
                    onChange={(e) => onUpdate({ question: e.target.value })}
                />
            </div>

            <div className="flex-1 min-h-0 flex flex-col mb-4">
                <Text
                    custom
                    text="Respuesta default"
                    className="min-h-0 text-base-700 mb-2 text-sm font-semibold"
                />

                {questionType.id === QUESTION_TYPES_IDS.TEXTO && (
                    <TextArea
                        placeholder="Respuesta de texto"
                        name="defaultAnswer"
                        className="flex-1 min-h-0 resize-none"
                        disabled={readOnly}
                        value={question.answer as string}
                        onChange={(e) => onUpdate({ answer: e.target.value })}
                    />
                )}
                {questionType.id === QUESTION_TYPES_IDS.NUMERO && (
                    <Input
                        placeholder="Respuesta numérica"
                        name="defaultAnswer"
                        type="number"
                        disabled={readOnly}
                        value={question.answer as string}
                        onChange={(e) => onUpdate({ answer: e.target.value })}
                    />
                )}
                {questionType.id === QUESTION_TYPES_IDS.FECHA && (
                    <Input
                        placeholder="Respuesta de fecha"
                        name="defaultAnswer"
                        type="date"
                        disabled={readOnly}
                        value={question.answer as string}
                        onChange={(e) => onUpdate({ answer: e.target.value })}
                    />
                )}
                {(questionType.id === QUESTION_TYPES_IDS.OPCIONES ||
                    questionType.id === QUESTION_TYPES_IDS.BOOLEANO) && (
                    <div className="flex-1 min-h-max flex flex-col gap-2 overflow-y-auto overflow-x-hidden mb-2">
                        {options.map((opt) => (
                            <div key={opt.id} className="flex justify-between items-center gap-2">
                                <Input
                                    key={opt.id}
                                    id={String(opt.id)}
                                    name={`question-${question.id}`}
                                    type="radio"
                                    value={opt.value ?? ''}
                                    label={opt.label ?? ''}
                                    editableLabel={
                                        !readOnly && questionType.id === QUESTION_TYPES_IDS.OPCIONES
                                    }
                                    onLabelChange={(val) => handleLabelChange(opt.id, val)}
                                    onChange={() =>
                                        onUpdate({
                                            answer: opt.value,
                                            options: options.map((o) => ({
                                                ...o,
                                                esDefault: o.id === opt.id,
                                            })),
                                        })
                                    }
                                    checked={getChecked(opt)}
                                    disabled={readOnly}
                                    className="w-full basis-2/6"
                                />
                                <DropdownMenu
                                    value={opt.motivoRechazoFk}
                                    options={
                                        motivosRechazoCombo
                                            ? itemCatalogAdapter(motivosRechazoCombo.data)
                                            : []
                                    }
                                    onSelect={(value) =>
                                        onUpdate({
                                            options: options.map((o) =>
                                                String(o.id) === String(opt.id)
                                                    ? { ...o, motivoRechazoFk: Number(value) }
                                                    : o,
                                            ),
                                        })
                                    }
                                    placeholder="Motivo Rechazo"
                                    className={`basis-4/6 min-w-0 ${readOnlyModalEncuestaIneerCRUD ? 'pointer-events-none opacity-70' : ''}`}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between">
                <Checkbox
                    checked={question.feminineOnly === 1}
                    disabled={readOnly}
                    label="Femenino"
                    name={'gender'}
                    onChange={() => onUpdate({ feminineOnly: question.feminineOnly ? 0 : 1 })}
                />
                {questionType.id === QUESTION_TYPES_IDS.OPCIONES && !readOnly && (
                    <div className="flex gap-2">
                        <Svg
                            name="trash"
                            size={20}
                            className="text-base-600 cursor-pointer hover:text-base-800"
                            onClick={handleRemoveOption}
                        />
                        <Svg
                            name="add"
                            size={20}
                            className="text-base-600 cursor-pointer hover:text-base-800"
                            onClick={handleAddOption}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default EncuestaQuestionItem;
