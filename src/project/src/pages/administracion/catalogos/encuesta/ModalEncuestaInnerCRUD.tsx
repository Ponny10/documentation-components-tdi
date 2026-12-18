import { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { Input } from 'components/Input';
import Modal from 'components/Modal';
import { Text } from 'components/Text';
import { Svg } from 'components/Svg';
import { Divider } from 'components/Divider';
import Button from 'components/Button';
import { actions } from 'store/slices';
import EncuestaQuestionItem from './EncuestaQuestionItem';
import SelectEncuestaSeccion from '../encuestaSeccion/SelectEncuestaSeccion';
import type { RootState } from 'store/index';
import type { _Encuesta } from 'models/administracion/catalogos/encuesta';
import type {
    _Seccion,
    _SeccionOption,
    _SeccionQuestion,
} from 'models/administracion/catalogos/encuestaSeccion';

const ModalEncuestaInnerCRUD = () => {
    const dispatch = useDispatch();

    const { encuestaSeccionCombo } = useSelector(
        (state: RootState) => state.administracion.catalogos.encuestaSeccionReducer,
    );

    const [isRemoveQuestionModalOpen, setIsRemoveQuestionModalOpen] = useState(false);
    const [removingQuestionId, setRemovingQuestionId] = useState<number | string>();
    const [isRemoveSectionModalOpen, setIsRemoveSectionModalOpen] = useState(false);

    const {
        isEncuestaInnerCRUDOpen,
        seccionesAgregadas,
        readOnlyModalEncuestaIneerCRUD,
        selectedEncuesta,
        selectedSeccionId,
        selectedQuestion,
    } = useSelector((state: RootState) => state.administracion.catalogos.encuestaReducer);

    const selectedSeccion = seccionesAgregadas.find((s) => s.id === selectedSeccionId);

    const getOptionsForSlot = (slotId: number | string): _SeccionOption[] => {
        const currentSection = seccionesAgregadas.find((s) => s.id === slotId);

        const usedSectionIds = new Set(
            seccionesAgregadas
                .filter((s) => s.id !== slotId)
                .map((s) => s.encuestaSeccionCatalogoFk),
        );

        return (
            encuestaSeccionCombo?.data
                .filter(
                    (option) =>
                        option.id === currentSection?.encuestaSeccionCatalogoFk ||
                        !usedSectionIds.has(option.id),
                )
                .map((option) => ({
                    id: option.id.toString(),
                    value: option.id.toString(),
                    label: option.descripcion,
                    esDefault: false,
                    motivoRechazoFk: 0,
                })) ?? []
        );
    };

    useEffect(() => {
        if (!isEncuestaInnerCRUDOpen) {
            dispatch(actions.administracion.catalogos.encuestaActions.setSelectedSeccionId(null));
        }
    }, [isEncuestaInnerCRUDOpen, dispatch]);

    return (
        <Modal
            isOpen={isEncuestaInnerCRUDOpen}
            sizeWidthModal={1300}
            sizeHeightModal={650}
            onClose={() =>
                dispatch(
                    actions.administracion.catalogos.encuestaActions.setIsEncuestaInnerCRUDOpen(
                        false,
                    ),
                )
            }>
            <div className="w-full flex justify-center items-center gap-x-4 mb-4">
                <Text text="Nombre encuesta" custom className="text-base-500 font-semibold" />
                <Input
                    name={'name'}
                    width={300}
                    value={selectedEncuesta?.name ?? ''}
                    onChange={(e) =>
                        dispatch(
                            actions.administracion.catalogos.encuestaActions.setSelectedEncuesta({
                                ...selectedEncuesta,
                                name: e.target.value ?? '',
                                descripcion: selectedEncuesta?.descripcion ?? '',
                            }),
                        )
                    }
                    disabled={readOnlyModalEncuestaIneerCRUD}
                />
            </div>
            <div className="min-h-0 h-full w-full flex">
                <div className="basis-1/4 flex flex-col min-h-0 border border-gray-300 border-t-0 border-l-0 rounded-l-lg">
                    <div className="w-full bg-base-200 p-1 pl-5 shrink-0 rounded-tl-lg">
                        <Text
                            text="Secciones"
                            custom
                            className="text-base-500 text-md font-semibold"
                        />
                    </div>
                    <div className="flex-1 min-h-0 overflow-y-auto space-y-2 border-l border-gray-300 rounded-bl-lg">
                        {seccionesAgregadas.map((sec) => (
                            <SelectEncuestaSeccion
                                key={sec.id}
                                selected={sec.id === selectedSeccionId}
                                seccionName={sec.seccionName}
                                selectedValue={
                                    sec.encuestaSeccionCatalogoFk
                                        ? sec.encuestaSeccionCatalogoFk.toString()
                                        : ''
                                }
                                options={getOptionsForSlot(sec.id)}
                                readOnly={readOnlyModalEncuestaIneerCRUD}
                                onClick={() =>
                                    dispatch(
                                        actions.administracion.catalogos.encuestaActions.setSelectedSeccionId(
                                            sec.id,
                                        ),
                                    )
                                }
                                onChange={(val) => {
                                    const options = getOptionsForSlot(sec.id);
                                    const seccionName =
                                        options.find((o) => o.value === val)?.label ?? '';

                                    dispatch(
                                        actions.administracion.catalogos.encuestaActions.handleSeccionChange(
                                            {
                                                slotId: sec.id,
                                                newSeccionId: val as string,
                                                seccionName,
                                            },
                                        ),
                                    );
                                }}
                                onRemove={() => {
                                    dispatch(
                                        actions.administracion.catalogos.encuestaActions.setSelectedSeccionId(
                                            sec.id,
                                        ),
                                    );
                                    setIsRemoveSectionModalOpen(true);
                                }}
                            />
                        ))}
                    </div>
                </div>
                <div className="basis-3/4 flex flex-col border border-gray-300 rounded-r-lg h-full">
                    {!selectedSeccionId ? (
                        <div className="flex-1 flex items-center justify-center text-base-400">
                            <Text
                                custom
                                text="Selecciona una sección para ver sus preguntas"
                                className="text-sm"
                            />
                        </div>
                    ) : selectedSeccion?.questions.length ? (
                        <div className="flex-1 min-h-0 w-full p-4 grid grid-cols-3 gap-3 overflow-y-auto content-start transition-all">
                            {selectedSeccion.questions.map((q) => (
                                <EncuestaQuestionItem
                                    key={q.id}
                                    question={q}
                                    readOnly={readOnlyModalEncuestaIneerCRUD}
                                    removing={removingQuestionId === q.id}
                                    onRemove={() => {
                                        setIsRemoveQuestionModalOpen(() => true);
                                        dispatch(
                                            actions.administracion.catalogos.encuestaActions.setSelectedQuestion(
                                                q,
                                            ),
                                        );
                                    }}
                                    onUpdate={(changes) => {
                                        dispatch(
                                            actions.administracion.catalogos.encuestaActions.handleUpdateQuestion(
                                                {
                                                    questionId: q.id,
                                                    changes,
                                                },
                                            ),
                                        );
                                    }}
                                    onUpdateOptions={(options) =>
                                        dispatch(
                                            actions.administracion.catalogos.encuestaActions.handleUpdateQuestionOptions(
                                                {
                                                    questionId: q.id,
                                                    options,
                                                },
                                            ),
                                        )
                                    }
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-base-400">
                            <Text
                                custom
                                text="No hay preguntas en esta sección"
                                className="text-sm"
                            />
                        </div>
                    )}

                    {!readOnlyModalEncuestaIneerCRUD && (
                        <div className="flex gap-3 justify-end p-2 border-t border-gray-300 shrink-0">
                            <Svg
                                name={'add'}
                                size={25}
                                className={`transition-all ${selectedSeccion ? 'text-base-500 cursor-pointer hover:text-base-400 hover:scale-120' : 'text-base-300 cursor-not-allowed'}`}
                                onClick={() =>
                                    dispatch(
                                        actions.administracion.catalogos.encuestaActions.handleAddQuestion(),
                                    )
                                }
                            />
                            <Svg
                                name={'floppy'}
                                size={25}
                                className="text-base-500 hover:cursor-pointer hover:text-base-400 hover:scale-110 transition-all"
                                onClick={() => {
                                    if (!selectedEncuesta) return;

                                    dispatch(
                                        actions.administracion.catalogos.encuestaActions.saveCompleteEncuesta(
                                            {
                                                selectedEncuesta,
                                                seccionesAgregadas,
                                            },
                                        ),
                                    );
                                    // console.log('Guardar encuesta', {
                                    //     selectedEncuesta,
                                    //     seccionesAgregadas,
                                    // });
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>

            <Modal
                isOpen={isRemoveQuestionModalOpen}
                sizeWidthModal={300}
                sizeHeightModal={150}
                onClose={() => {
                    setIsRemoveQuestionModalOpen(() => false);
                }}>
                <Text
                    className="text-center text-base-700 font-medium text-xl"
                    custom
                    text="Eliminar pregunta"
                />
                <Divider className="mt-3 mb-3" />
                <Text className="text-base-700 text-sm" custom>
                    Estas seguro de eliminar la{' '}
                    <span className="font-semibold text-base-700">pregunta</span>
                </Text>
                <div className="flex justify-center flex-row flex-wrap mt-3">
                    <Button
                        text="Cancelar"
                        onClick={() => {
                            setIsRemoveQuestionModalOpen(() => false);
                        }}
                        className="mr-3 text-base-700 hover:bg-base-500 hover:text-base-300"
                    />
                    <Button
                        text="Eliminar"
                        onClick={() => {
                            setRemovingQuestionId(selectedQuestion.id);
                            setTimeout(() => {
                                dispatch(
                                    actions.administracion.catalogos.encuestaActions.handleRemoveQuestion(
                                        selectedQuestion.id,
                                    ),
                                );
                                setRemovingQuestionId(0);
                                setIsRemoveQuestionModalOpen(false);
                            }, 300);
                        }}
                        className="text-base-700 hover:bg-base-500 hover:text-base-300"
                    />
                </div>
            </Modal>

            <Modal
                isOpen={isRemoveSectionModalOpen}
                sizeWidthModal={300}
                sizeHeightModal={150}
                onClose={() => setIsRemoveSectionModalOpen(() => false)}>
                <Text
                    className="text-center text-base-700 font-medium text-xl"
                    custom
                    text="Eliminar sección"
                />
                <Divider className="mt-3 mb-3" />
                <Text className="text-base-700 text-sm" custom>
                    Confirme eliminar la sección{' '}
                    <span className="font-semibold text-base-700">
                        {selectedSeccion?.seccionName}
                    </span>
                </Text>
                <div className="flex justify-center flex-row flex-wrap mt-3">
                    <Button
                        text="Cancelar"
                        onClick={() => {
                            setIsRemoveSectionModalOpen(() => false);
                        }}
                        className="mr-3 text-base-700 hover:bg-base-500 hover:text-base-300"
                    />
                    <Button
                        text="Eliminar"
                        onClick={() => {
                            dispatch(
                                actions.administracion.catalogos.encuestaActions.handleRemoveSeccion(
                                    selectedSeccion?.id ?? 0,
                                ),
                            );
                            setIsRemoveSectionModalOpen(() => false);
                        }}
                        className="text-base-700 hover:bg-base-500 hover:text-base-300"
                    />
                </div>
            </Modal>
        </Modal>
    );
};

export default ModalEncuestaInnerCRUD;
