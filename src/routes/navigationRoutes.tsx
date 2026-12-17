import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export type _RouteDefinition = {
    label: string;
    path: string;
    Element: LazyExoticComponent<ComponentType>;
};

const App = lazy(() => import('@/App').then(({ App }) => ({ default: App })));
const Components = lazy(() =>
    import('@pages/Components').then(({ Components }) => ({ default: Components })),
);
const GettingStarted = lazy(() =>
    import('@pages/GettingStarted').then(({ GettingStarted }) => ({ default: GettingStarted })),
);
const Instalation = lazy(() =>
    import('@pages/Instalation').then(({ Instalation }) => ({ default: Instalation })),
);
const Introduction = lazy(() =>
    import('@pages/Introduction').then(({ Introduction }) => ({ default: Introduction })),
);
const NotFound = lazy(() =>
    import('@pages/NotFound').then(({ NotFound }) => ({ default: NotFound })),
);

/* Components Page */
const BadgeComponent = lazy(() =>
    import('@pages/components/BadgeDocumentationPage').then(({ BadgeDocumentationPage }) => ({
        default: BadgeDocumentationPage,
    })),
);
const ButtonComponent = lazy(() =>
    import('@pages/components/ButtonDocumentationPage').then(({ ButtonDocumentationPage }) => ({
        default: ButtonDocumentationPage,
    })),
);
const CheckboxComponent = lazy(() =>
    import('@pages/components/CheckboxDocumentationPage').then(({ CheckboxDocumentationPage }) => ({
        default: CheckboxDocumentationPage,
    })),
);
const DividerComponent = lazy(() =>
    import('@pages/components/DividerDocumentationPage').then(({ DividerDocumentationPage }) => ({
        default: DividerDocumentationPage,
    })),
);
const ErrorTooltipComponent = lazy(() =>
    import('@pages/components/ErrorTooltipDocumentationPage').then(
        ({ ErrorTooltipDocumentationPage }) => ({
            default: ErrorTooltipDocumentationPage,
        }),
    ),
);
const IconComponent = lazy(() =>
    import('@pages/components/IconDocumentationPage').then(({ IconDocumentationPage }) => ({
        default: IconDocumentationPage,
    })),
);
const ImageComponent = lazy(() =>
    import('@pages/components/ImageDocumentationPage').then(({ ImageDocumentationPage }) => ({
        default: ImageDocumentationPage,
    })),
);
const InputComponent = lazy(() =>
    import('@pages/components/InputDocumentationPage').then(({ InputDocumentationPage }) => ({
        default: InputDocumentationPage,
    })),
);
const RadioButtonComponent = lazy(() =>
    import('@pages/components/RadioButtonDocumentationPage').then(
        ({ RadioButtonDocumentationPage }) => ({
            default: RadioButtonDocumentationPage,
        }),
    ),
);
const SectionHeaderComponent = lazy(() =>
    import('@pages/components/SectionHeaderDocumentationPage').then(
        ({ SectionHeaderDocumentationPage }) => ({
            default: SectionHeaderDocumentationPage,
        }),
    ),
);
const SignaturePadComponent = lazy(() =>
    import('@pages/components/SignaturePadDocumentationPage').then(
        ({ SignaturePadDocumentationPage }) => ({
            default: SignaturePadDocumentationPage,
        }),
    ),
);
const SkeletonComponent = lazy(() =>
    import('@pages/components/SkeletonDocumentationPage').then(({ SkeletonDocumentationPage }) => ({
        default: SkeletonDocumentationPage,
    })),
);
const SwitchComponent = lazy(() =>
    import('@pages/components/SwitchDocumentationPage').then(({ SwitchDocumentationPage }) => ({
        default: SwitchDocumentationPage,
    })),
);
const TextComponent = lazy(() =>
    import('@pages/components/TextDocumenationPage').then(({ TextDocumenationPage }) => ({
        default: TextDocumenationPage,
    })),
);
const TextAreaComponent = lazy(() =>
    import('@pages/components/TextAreaDocumentationPage').then(({ TextAreaDocumentationPage }) => ({
        default: TextAreaDocumentationPage,
    })),
);
const TreeViewComponent = lazy(() =>
    import('@pages/components/TreeViewDocumentationPage').then(({ TreeViewDocumentationPage }) => ({
        default: TreeViewDocumentationPage,
    })),
);
const VideoComponent = lazy(() =>
    import('@pages/components/VideoDocumentationPage').then(({ VideoDocumentationPage }) => ({
        default: VideoDocumentationPage,
    })),
);

export const navigationRoutes: _RouteDefinition[] = [
    { label: '', path: '', Element: App },
    { label: 'Introducción', path: '/', Element: Introduction },
    { label: 'Comenzar', path: '/getting-started', Element: GettingStarted },
    { label: 'Instalación', path: '/instalation', Element: Instalation },
    { label: 'Componentes', path: '/components', Element: Components },
    { label: 'Badge', path: '/components/badge', Element: BadgeComponent },
    { label: 'Button', path: '/components/button', Element: ButtonComponent },
    { label: 'Checkbox', path: '/components/checkbox', Element: CheckboxComponent },
    { label: 'Divider', path: '/components/divider', Element: DividerComponent },
    { label: 'ErrorTooltip', path: '/components/error-tooltip', Element: ErrorTooltipComponent },
    { label: 'Icon', path: '/components/icon', Element: IconComponent },
    { label: 'Image', path: '/components/image', Element: ImageComponent },
    { label: 'Input', path: '/components/input', Element: InputComponent },
    { label: 'RadioButton', path: '/components/radio-button', Element: RadioButtonComponent },
    { label: 'SectionHeader', path: '/components/section-header', Element: SectionHeaderComponent },
    { label: 'SignaturePad', path: '/components/signature-pad', Element: SignaturePadComponent },
    { label: 'Skeleton', path: '/components/skeleton', Element: SkeletonComponent },
    { label: 'Switch', path: '/components/switch', Element: SwitchComponent },
    { label: 'Text', path: '/components/text', Element: TextComponent },
    { label: 'TextArea', path: '/components/text-area', Element: TextAreaComponent },
    { label: 'TreeView', path: '/components/tree-view', Element: TreeViewComponent },
    { label: 'Video', path: '/components/video', Element: VideoComponent },
    { label: '', path: '*', Element: NotFound },
];
