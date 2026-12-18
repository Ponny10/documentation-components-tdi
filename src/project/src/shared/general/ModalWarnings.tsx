import { Divider } from 'components/Divider';
import Modal from 'components/Modal';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from 'store/index';
import { generalActions } from 'store/slices/general';

type ModalWarningsProps = {};

const ModalWarnings = ({}: ModalWarningsProps) => {
    const dispatch = useDispatch();
    const selector = (state: RootState) => state.general;
    const { warnings, showWarningsModal, warningsModalSections } = useSelector(selector);

    const handleClose = () => {
        dispatch(generalActions.setShowWarningsModal(false));
        dispatch(generalActions.setWarnings([]));
        dispatch(generalActions.setWarningsModalSections([]));
    };

    return (
        <Modal
            isFullRender
            sizeWidthModal={600}
            sizeHeightModal={500}
            onClose={handleClose}
            isOpen={showWarningsModal}>
            <div className="p-4 flex flex-col h-full">
                <div className="flex items-center gap-x-2 ">
                    <Svg name="warning" className="w-6 h-6 text-yellow-500 mb-4 self-center" />
                    <Text
                        className="text-xl font-bold mb-4 text-base-700"
                        text="Advertencias"
                        custom
                    />
                </div>
                <p>La acción se ha completado con advertencias.</p>

                {warningsModalSections?.map(
                    (section, i) =>
                        section.items.length > 0 && (
                            <div key={i} className="my-4">
                                <Text
                                    className="font-semibold text-base-700"
                                    text={section.title}
                                    custom
                                />
                                {section.type === 'list' ? (
                                    <ul className="ml-4 list-disc">
                                        {section.items.map((item) => (
                                            <li key={item}>
                                                <Text text={item} custom />
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="ml-4">
                                        {section.items.map((item) => (
                                            <p key={item}>
                                                <Text text={item} custom />
                                            </p>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ),
                )}

                {warnings.length > 0 && (
                    <div className="flex-1 mt-4 p-4 rounded bg-base-100 overflow-y-auto">
                        {warnings
                            .flatMap((container) => container.warnings)
                            .map((warning, warnIndex) => (
                                <div key={warnIndex} className="mb-4">
                                    <Text
                                        className="text-lg font-semibold mb-2 text-warning"
                                        text={`Código: ${warning.code}`}
                                        custom
                                    />
                                    <Text
                                        className="mb-2 text-base-500 font-semibold"
                                        text={warning.message}
                                        custom
                                    />

                                    {warning.occurrences.map((occurrence, occIndex) => (
                                        <p key={occIndex} className="text-md ml-5 my-4">
                                            {Object.entries(occurrence.data).map(([key, value]) => (
                                                <span key={key} className="flex flex-col">
                                                    <strong className="text-base-700">
                                                        {key}:
                                                    </strong>{' '}
                                                    {value}
                                                </span>
                                            ))}
                                            <Divider />
                                        </p>
                                    ))}
                                </div>
                            ))}
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default ModalWarnings;
