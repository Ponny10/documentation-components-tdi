import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
    AnnotationEditorType,
    getDocument,
    GlobalWorkerOptions,
    type PDFDocumentProxy,
} from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { EventBus, PDFLinkService, PDFViewer } from 'pdfjs-dist/web/pdf_viewer.mjs';
import 'pdfjs-dist/web/pdf_viewer.css';
import Button from 'components/Button';
import Modal from 'components/Modal';
import { requestApi } from 'utils/requestAPI';
import { actions } from 'store/slices';

GlobalWorkerOptions.workerSrc = pdfWorker;

type CuestionarioResponse = {
    cuestionarioAutoexclusionIngresoId: number | null;
    ingresoFk: number;
    existe: boolean;
    urlDocumento: string;
    pdfDocumentoBase64: string | null;
    unidadConAutoexclusion: boolean;
    fechaCreo: string | null;
    usuarioCreo: string | null;
};

type Props = {
    isOpen: boolean;
    ingresoId: number;
    ingresoClave?: string;
    onClose: () => void;
};

const dataUriToBytes = (value: string) => {
    const commaIndex = value.indexOf(',');
    const base64 = commaIndex >= 0 ? value.slice(commaIndex + 1) : value;
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);

    for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
    }

    return bytes;
};

const bytesToBase64 = (bytes: Uint8Array) => {
    const chunkSize = 0x8000;
    let binary = '';

    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
        binary += String.fromCharCode(
            ...bytes.subarray(offset, Math.min(offset + chunkSize, bytes.length)),
        );
    }

    return window.btoa(binary);
};

const getPdfSource = (value: string) => {
    const source = value.trim();

    if (
        !source ||
        source.startsWith('data:') ||
        source.startsWith('blob:') ||
        source.startsWith('http://') ||
        source.startsWith('https://') ||
        source.startsWith('/')
    ) {
        return source;
    }

    return `data:application/pdf;base64,${source}`;
};

export default function CuestionarioAutoexclusionModal({
    isOpen,
    ingresoId,
    ingresoClave,
    onClose,
}: Props) {
    const dispatch = useDispatch();
    const viewerContainerRef = useRef<HTMLDivElement>(null);
    const viewerElementRef = useRef<HTMLDivElement>(null);
    const pdfDocumentRef = useRef<PDFDocumentProxy | null>(null);
    const pdfViewerRef = useRef<PDFViewer | null>(null);
    const [data, setData] = useState<CuestionarioResponse | null>(null);
    const [documentUrl, setDocumentUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [viewerLoading, setViewerLoading] = useState(false);
    const [error, setError] = useState('');
    const [showSafeBloodConfirmation, setShowSafeBloodConfirmation] = useState(false);
    const [editorMode, setEditorMode] = useState<number>(AnnotationEditorType.NONE);

    const showToast = useCallback(
        (message: string, type: 'success' | 'error') => {
            dispatch(
                actions.general.setToast({
                    id: Date.now(),
                    message,
                    type,
                }),
            );
        },
        [dispatch],
    );

    const loadQuestionnaire = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const response = await requestApi<CuestionarioResponse>({
                target: `api/CuestionarioAutoexclusion/Ingreso/${ingresoId}`,
                method: 'GET',
            });

            if (!response.success) {
                throw new Error('No se pudo cargar el cuestionario de autoexclusión.');
            }

            setData(response.data);
            setDocumentUrl(response.data.pdfDocumentoBase64 || response.data.urlDocumento || '');
        } catch {
            setError('No se pudo cargar el cuestionario de autoexclusión.');
        } finally {
            setLoading(false);
        }
    }, [ingresoId]);

    useEffect(() => {
        if (isOpen && ingresoId > 0) {
            void loadQuestionnaire();
        }

        if (!isOpen) {
            setData(null);
            setDocumentUrl('');
            setError('');
            setShowSafeBloodConfirmation(false);
            setEditorMode(AnnotationEditorType.NONE);
        }
    }, [ingresoId, isOpen, loadQuestionnaire]);

    useEffect(() => {
        if (
            !isOpen ||
            !data ||
            !documentUrl ||
            !viewerContainerRef.current ||
            !viewerElementRef.current
        ) {
            return undefined;
        }

        const container = viewerContainerRef.current;
        const viewerElement = viewerElementRef.current;
        const eventBus = new EventBus();
        const linkService = new PDFLinkService({ eventBus });
        const viewer = new PDFViewer({
            container,
            viewer: viewerElement,
            eventBus,
            linkService,
            annotationEditorMode: AnnotationEditorType.NONE,
        });
        const source = documentUrl.trim();
        const loadingTask = getDocument(
            /^(https?:\/\/|blob:|\/)/i.test(source)
                ? { url: source }
                : { data: dataUriToBytes(source) },
        );
        let disposed = false;

        linkService.setViewer(viewer);
        pdfViewerRef.current = viewer;
        setViewerLoading(true);

        eventBus.on('pagesinit', () => {
            viewer.currentScaleValue = 'page-width';
            if (viewer.pagesCount > 1) {
                viewer.currentPageNumber = 2;
            }
            setViewerLoading(false);
        });

        void loadingTask.promise
            .then((pdfDocument) => {
                if (disposed) {
                    void pdfDocument.destroy();
                    return;
                }

                pdfDocumentRef.current = pdfDocument;
                viewer.setDocument(pdfDocument);
                linkService.setDocument(pdfDocument);
            })
            .catch(() => {
                if (!disposed) {
                    setViewerLoading(false);
                    setError('No se pudo visualizar el PDF del cuestionario.');
                }
            });

        return () => {
            disposed = true;
            pdfViewerRef.current = null;
            pdfDocumentRef.current = null;
            // PDF.js permite null para liberar el visor, aunque el tipo solo declara PDFDocumentProxy.
            (viewer.setDocument as (document: PDFDocumentProxy | null) => void)(null);
            linkService.setDocument(null);
            void loadingTask.destroy();
        };
    }, [data, documentUrl, isOpen]);

    const changeEditorMode = (mode: number) => {
        setEditorMode(mode);
        if (pdfViewerRef.current) {
            pdfViewerRef.current.annotationEditorMode = { mode };
        }
    };

    const deleteLastAnnotation = () => {
        if (data?.existe) {
            return;
        }

        const viewer = pdfViewerRef.current as
            | (PDFViewer & {
                  annotationEditorUIManager?: {
                      undo: () => void;
                  };
              })
            | null;

        viewer?.annotationEditorUIManager?.undo();
    };

    const saveQuestionnaire = async (unidadConAutoexclusion: boolean) => {
        if (!pdfDocumentRef.current || saving) {
            return;
        }

        setSaving(true);

        try {
            const savedPdf = await pdfDocumentRef.current.saveDocument();
            const savedPdfBase64 = bytesToBase64(savedPdf);
            const response = await requestApi<CuestionarioResponse>({
                target: `api/CuestionarioAutoexclusion/Ingreso/${ingresoId}`,
                method: 'POST',
                data: {
                    pdfDocumentoBase64: savedPdfBase64,
                    unidadConAutoexclusion,
                },
            });

            if (!response.success) {
                throw new Error('No se pudo guardar el cuestionario de autoexclusión.');
            }

            setData(response.data);
            setDocumentUrl(
                response.data.pdfDocumentoBase64 || response.data.urlDocumento || savedPdfBase64,
            );
            showToast('Cuestionario de autoexclusión guardado correctamente.', 'success');
        } catch {
            showToast('No se pudo guardar el cuestionario de autoexclusión.', 'error');
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose} sizeWidthModal={1500} sizeHeightModal={600}>
                <div className="flex h-full min-h-0 flex-col gap-4 overflow-hidden p-5">
                    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ead8dd] pb-4">
                        <div>
                            <h2 className="text-3xl font-semibold text-[#7b3f4b]">
                                Cuestionario de autoexclusión
                            </h2>
                            <p className="text-lg text-[#a45f6c]">
                                Ingreso {ingresoClave || ingresoId} -{' '}
                                {data?.existe
                                    ? 'Documento guardado'
                                    : 'Use las herramientas del visor para anotar el documento'}
                            </p>
                        </div>

                        {!data?.existe && !loading && !error && (
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="mr-1 text-sm font-semibold text-[#7b3f4b]">
                                    Anotación PDF:
                                </span>
                                <Button
                                    text="Seleccionar"
                                    type="button"
                                    onClick={() => changeEditorMode(AnnotationEditorType.NONE)}
                                    className={
                                        editorMode === AnnotationEditorType.NONE
                                            ? 'border-2 border-[#7b3f4b]'
                                            : ''
                                    }
                                />
                                <Button
                                    text="Texto"
                                    type="button"
                                    onClick={() => changeEditorMode(AnnotationEditorType.FREETEXT)}
                                    className={
                                        editorMode === AnnotationEditorType.FREETEXT
                                            ? 'border-2 border-[#7b3f4b]'
                                            : ''
                                    }
                                />
                                <Button
                                    text="Resaltar"
                                    type="button"
                                    onClick={() => changeEditorMode(AnnotationEditorType.HIGHLIGHT)}
                                    className={
                                        editorMode === AnnotationEditorType.HIGHLIGHT
                                            ? 'border-2 border-[#7b3f4b]'
                                            : ''
                                    }
                                />
                                <Button
                                    text="Tinta"
                                    type="button"
                                    onClick={() => changeEditorMode(AnnotationEditorType.INK)}
                                    className={
                                        editorMode === AnnotationEditorType.INK
                                            ? 'border-2 border-[#7b3f4b]'
                                            : ''
                                    }
                                />
                                <Button
                                    text="Borrar última anotación"
                                    type="button"
                                    onClick={deleteLastAnnotation}
                                    disabled={viewerLoading}
                                />
                                <Button
                                    text={saving ? 'Guardando...' : 'Guardar cuestionario'}
                                    type="button"
                                    onClick={() => setShowSafeBloodConfirmation(true)}
                                    disabled={saving || viewerLoading}
                                />
                            </div>
                        )}
                    </header>

                    <div className="relative min-h-0 flex-1 overflow-hidden rounded border border-[#ead8dd] bg-[#525659]">
                        {(loading || viewerLoading) && (
                            <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/85 text-xl text-[#7b3f4b]">
                                Cargando cuestionario...
                            </div>
                        )}

                        {error && (
                            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-white p-6 text-center">
                                <p className="text-xl text-red-700">{error}</p>
                                <Button
                                    text="Reintentar"
                                    type="button"
                                    onClick={() => void loadQuestionnaire()}
                                />
                            </div>
                        )}

                        {!loading && !error && data?.existe && documentUrl && (
                            <iframe
                                title="Cuestionario de autoexclusión guardado"
                                src={getPdfSource(documentUrl)}
                                className="h-full w-full border-0"
                            />
                        )}

                        {!loading && !error && data && !data.existe && documentUrl && (
                            <div
                                ref={viewerContainerRef}
                                className="absolute inset-0 overflow-auto bg-[#525659]">
                                <div ref={viewerElementRef} className="pdfViewer" />
                            </div>
                        )}
                    </div>
                </div>
            </Modal>

            <Modal
                isOpen={showSafeBloodConfirmation}
                onClose={() => setShowSafeBloodConfirmation(false)}
                sizeWidthModal={560}>
                <div className="flex flex-col gap-4 p-4">
                    <h3 className="text-2xl font-semibold text-base-700">
                        Confirmación de sangre segura
                    </h3>
                    <p className="text-base text-base-700">¿Confirma que su sangre es segura?</p>
                    <p className="text-sm text-base-500">
                        El cuestionario de autoexclusión se guardará al confirmar.
                    </p>
                    <div className="flex flex-wrap justify-end gap-3">
                        <Button
                            text="Sí es segura y guardar cuestionario"
                            typeButton="outline"
                            onClick={() => {
                                setShowSafeBloodConfirmation(false);
                                void saveQuestionnaire(false);
                            }}
                            disabled={saving}
                        />
                        <Button
                            text="No es segura y guardar cuestionario"
                            typeButton="outline"
                            onClick={() => {
                                setShowSafeBloodConfirmation(false);
                                void saveQuestionnaire(true);
                            }}
                            disabled={saving}
                        />
                        <Button
                            text="Cancelar y regresar al cuestionario"
                            type="button"
                            onClick={() => setShowSafeBloodConfirmation(false)}
                        />
                    </div>
                </div>
            </Modal>
        </>
    );
}
