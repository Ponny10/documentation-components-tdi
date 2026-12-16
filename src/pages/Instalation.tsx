import {
    AppWindow,
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    CircleCheck,
    KeyRound,
    PackageCheck,
    Terminal,
    Search,
    Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { CodePreview } from '../components/CodePreview';

export const Instalation = () => (
    <article>
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Configuración de acceso
        </p>
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Instalación
        </h1>
        <p className="mb-8 text-lg leading-8 text-slate-700 dark:text-slate-300">
            Configure su acceso a Bitbucket antes de instalar la librería en sus proyectos.
        </p>

        <section aria-labelledby="bitbucket-token" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <KeyRound aria-hidden="true" size={18} />
                </span>
                <h2
                    id="bitbucket-token"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    1. Cree un token con alcances
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                En Bitbucket, abra la administración de tokens y seleccione{' '}
                <strong>Crear token de API con alcances</strong>. Esta opción le permite asignar al
                token los permisos necesarios para instalar la librería. Consulte con el
                administrador cuáles alcances debe habilitar.
            </p>
            <figure className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <img
                    src="/bitbucket-api-token.png"
                    alt="Página de tokens de API de Bitbucket con la opción Crear token de API con alcances"
                    className="block h-auto w-full object-contain"
                    loading="lazy"
                    width="691"
                    height="225"
                />
                <figcaption className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    Seleccione «Crear token de API con alcances» para configurar los permisos del
                    token.
                </figcaption>
            </figure>
        </section>

        <section aria-labelledby="token-expiration" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <CalendarDays aria-hidden="true" size={18} />
                </span>
                <h2
                    id="token-expiration"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    2. Defina el vencimiento del token
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Asigne un nombre que identifique el propósito del token y seleccione su fecha de
                expiración. Bitbucket permite definir una vigencia de hasta 365 días; establezca una
                fecha dentro de ese límite y conforme a las políticas de su organización.
            </p>
            <figure className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <img
                    src="/bitbucket-token-expiration.png"
                    alt="Formulario de Bitbucket para nombrar el token y definir su fecha de expiración, con un límite de 365 días"
                    className="block h-auto w-full object-contain"
                    loading="lazy"
                    width="628"
                    height="318"
                />
                <figcaption className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    Elija un nombre descriptivo y una fecha de vencimiento; la vigencia no debe
                    superar 365 días.
                </figcaption>
            </figure>
        </section>

        <section aria-labelledby="token-app" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <AppWindow aria-hidden="true" size={18} />
                </span>
                <h2 id="token-app" className="text-xl font-semibold text-slate-900 dark:text-white">
                    3. Seleccione Bitbucket como aplicación
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                En la lista de aplicaciones disponibles, seleccione <strong>Bitbucket</strong> para
                que el token pueda acceder a las API de Bitbucket y realizar operaciones de Git.
                Después, continúe con la asignación de alcances.
            </p>
            <figure className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <img
                    src="/bitbucket-token-app.png"
                    alt="Lista de aplicaciones disponibles para el token, con Bitbucket como opción"
                    className="block h-auto w-full object-contain"
                    loading="lazy"
                    width="549"
                    height="843"
                />
                <figcaption className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    Seleccione Bitbucket y continúe para definir los alcances del token.
                </figcaption>
            </figure>
        </section>

        <section aria-labelledby="token-scopes" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <KeyRound aria-hidden="true" size={18} />
                </span>
                <h2
                    id="token-scopes"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    4. Seleccione los alcances necesarios
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Use el campo de búsqueda para filtrar los alcances por nombre y localizar los
                permisos de paquetes de Bitbucket.
            </p>
            <div className="mb-4 grid gap-3 sm:grid-cols-2">
                <aside className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
                    <h3 className="mb-2 flex items-center gap-2 font-semibold text-emerald-950 dark:text-emerald-100">
                        <PackageCheck aria-hidden="true" size={18} />
                        Solo consumir el paquete
                    </h3>
                    <p className="mb-2 text-sm leading-6 text-emerald-950/80 dark:text-emerald-100/80">
                        Si solo va a instalar y consumir la librería, basta con este permiso:
                    </p>
                    <code className="rounded bg-white px-2 py-1 text-sm font-semibold text-emerald-950 dark:bg-slate-900 dark:text-emerald-100">
                        read:package:bitbucket
                    </code>
                </aside>
                <aside className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                    <h3 className="mb-2 flex items-center gap-2 font-semibold text-amber-950 dark:text-amber-100">
                        <Wrench aria-hidden="true" size={18} />
                        Colaborar en el mantenimiento
                    </h3>
                    <p className="mb-2 text-sm leading-6 text-amber-950/80 dark:text-amber-100/80">
                        Si va a colaborar en el mantenimiento de la librería, agregue también:
                    </p>
                    <code className="rounded bg-white px-2 py-1 text-sm font-semibold text-amber-950 dark:bg-slate-900 dark:text-amber-100">
                        write:package:bitbucket
                    </code>
                </aside>
            </div>
            <p className="mb-3 flex items-start gap-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                <Search aria-hidden="true" className="mt-1 shrink-0" size={16} />
                Filtre la lista desde el campo «Search by scope name» para encontrar estos alcances
                rápidamente.
            </p>
            <figure className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <img
                    src="/bitbucket-token-scopes.png"
                    alt="Lista de alcances de Bitbucket con el campo de búsqueda y el permiso read:package:bitbucket"
                    className="block h-auto w-full object-contain"
                    loading="lazy"
                    width="801"
                    height="847"
                />
                <figcaption className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    Busque cada alcance por nombre y seleccione los permisos que correspondan a su
                    tipo de acceso.
                </figcaption>
            </figure>
        </section>

        <section aria-labelledby="token-review" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <CircleCheck aria-hidden="true" size={18} />
                </span>
                <h2
                    id="token-review"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    5. Verifique y cree el token
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Revise el nombre, la fecha de vencimiento, la aplicación seleccionada y los
                alcances. Si todo coincide con lo configurado, presione <strong>Crear token</strong>
                . Una vez creado, no podrá modificar su configuración; si necesita corregirla,
                deberá crear otro token.
            </p>
            <figure className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <img
                    src="/bitbucket-token-review.png"
                    alt="Pantalla de revisión del token de Bitbucket que resume el nombre, vencimiento, aplicación y alcances configurados"
                    className="block h-auto w-full object-contain"
                    loading="lazy"
                    width="553"
                    height="495"
                />
                <figcaption className="border-t border-slate-200 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    Confirme los datos y los alcances antes de crear el token.
                </figcaption>
            </figure>
        </section>

        <aside className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100">
            <p className="font-semibold">Guarde el token en un lugar seguro</p>
            <p className="mt-1">
                Bitbucket solo mostrará el token una vez. Guárdelo en su gestor de contraseñas, si
                cuenta con uno, o en otro lugar seguro. Lo necesitará más adelante para configurar
                el acceso desde su equipo.
            </p>
        </aside>

        <section aria-labelledby="package-registry-auth" className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Configurar autenticación del registro de paquetes
            </p>
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <Terminal aria-hidden="true" size={18} />
                </span>
                <h2
                    id="package-registry-auth"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    Paso 1. Configure su equipo de trabajo
                </h2>
            </div>
            <p className="mb-6 leading-7 text-slate-700 dark:text-slate-300">
                Como primer paso, convierta a Base64 el token que generó. En Windows 11, abra una
                terminal de Git Bash y reemplace{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    &lt;atlassian-api-token&gt;
                </code>{' '}
                por el token. Verifique que no tenga espacios en blanco al inicio ni al final, ya
                que esto generaría un valor inválido.
            </p>
            <CodePreview label="Git Bash · convertir token a Base64">
                {"echo -n '<atlassian-api-token>' | base64 -w 0"}
            </CodePreview>
            <p className="mt-3 text-sm leading-6 text-amber-800 dark:text-amber-200">
                Trate el token y su resultado codificado como credenciales: no los comparta ni los
                incluya en el repositorio.
            </p>
        </section>

        <section aria-labelledby="open-npmrc" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <Terminal aria-hidden="true" size={18} />
                </span>
                <h2
                    id="open-npmrc"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    Paso 2. Abra el archivo de configuración de npm
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Abra PowerShell en modo administrador y ejecute el siguiente comando para abrir el
                archivo{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    .npmrc
                </code>{' '}
                de su perfil de usuario:
            </p>
            <CodePreview label="PowerShell · abrir configuración de npm">
                {'notepad "$env:USERPROFILE\\.npmrc"'}
            </CodePreview>
        </section>

        <section aria-labelledby="configure-npmrc" className="mb-8">
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <KeyRound aria-hidden="true" size={18} />
                </span>
                <h2
                    id="configure-npmrc"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    Paso 3. Configure el registro privado
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                En el archivo{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    .npmrc
                </code>
                , agregue esta configuración:
            </p>
            <div className="mb-4">
                <CodePreview label=".npmrc · registro y credenciales">
                    {String.raw`@tdi:registry=https://npm.apkg.io/TDIworkspace/
//npm.apkg.io/TDIworkspace/:username=TU_CORREO_ATLASSIAN
//npm.apkg.io/TDIworkspace/:_password=TU_TOKEN_CODIFICADO_EN_BASE64`}
                </CodePreview>
            </div>
            <ul className="mb-4 list-disc space-y-2 pl-5 leading-7 text-slate-700 dark:text-slate-300">
                <li>
                    Reemplace{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                        TU_CORREO_ATLASSIAN
                    </code>{' '}
                    por su correo personal de Atlassian o por el correo que le hayan asignado.
                </li>
                <li>
                    Reemplace{' '}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                        TU_TOKEN_CODIFICADO_EN_BASE64
                    </code>{' '}
                    por el valor generado en el paso 1.
                </li>
            </ul>
            <p className="leading-7 text-slate-700 dark:text-slate-300">
                Verifique que los datos estén correctos, guarde los cambios y cierre el archivo.
            </p>
        </section>

        <aside className="mb-8 rounded-xl border border-indigo-200 bg-indigo-50 p-5 dark:border-indigo-900 dark:bg-indigo-950/40">
            <h3 className="mb-2 font-semibold text-indigo-950 dark:text-indigo-100">
                ¿Solo va a consumir la librería?
            </h3>
            <p className="leading-7 text-indigo-950/80 dark:text-indigo-200/80">
                Si su objetivo es instalar y utilizar los componentes, ya puede continuar a la vista
                de{' '}
                <Link
                    to="/components"
                    className="font-semibold underline underline-offset-2 hover:text-indigo-700 dark:hover:text-white">
                    Componentes
                </Link>
                . Si contribuirá al mantenimiento de la librería, continúe con la siguiente sección
                de configuración.
            </p>
        </aside>

        <section aria-labelledby="package-manifest" className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Configurar el manifiesto de un paquete
            </p>
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <PackageCheck aria-hidden="true" size={18} />
                </span>
                <h2
                    id="package-manifest"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    Paso 1. Configure el registro de publicación
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Revise el{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    package.json
                </code>{' '}
                del repositorio clonado. Si ya contiene{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                    publishConfig.registry
                </code>{' '}
                con esta dirección, conserve la configuración existente y omita este paso. Si no
                está definido, agregue la propiedad para indicar a npm dónde publicar el paquete:
            </p>
            <aside className="mb-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
                <p>
                    <code className="rounded bg-white px-1.5 py-0.5 text-indigo-950 dark:bg-slate-900 dark:text-indigo-100">
                        publishConfig.registry
                    </code>{' '}
                    determina el registro de destino cuando se ejecuta{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 text-indigo-950 dark:bg-slate-900 dark:text-indigo-100">
                        npm publish
                    </code>
                    . Así, las versiones publicadas desde el repositorio quedan disponibles en el
                    registro privado para su consumo. La autenticación configurada en{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 text-indigo-950 dark:bg-slate-900 dark:text-indigo-100">
                        .npmrc
                    </code>{' '}
                    aporta las credenciales para acceder al registro; son configuraciones distintas
                    y complementarias.
                </p>
            </aside>
            <CodePreview label="package.json · configuración de publicación">
                {'"publishConfig": {\n  "registry": "https://npm.apkg.io/TDIworkspace/"\n}'}
            </CodePreview>
        </section>

        <section aria-labelledby="publish-package" className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Publicar un paquete
            </p>
            <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <PackageCheck aria-hidden="true" size={18} />
                </span>
                <h2
                    id="publish-package"
                    className="text-xl font-semibold text-slate-900 dark:text-white">
                    Paso 1. Verifique y compile el proyecto
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Antes de publicar, confirme que el tipado sea correcto y que el proyecto compile.
                Ejecute ambos comandos desde el repositorio:
            </p>
            <CodePreview label="Terminal · validar y compilar el paquete">
                {'npm run check\nnpm run build'}
            </CodePreview>

            <div className="mb-3 mt-8 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    <ArrowRight aria-hidden="true" size={18} />
                </span>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                    Paso 2. Publique la versión
                </h2>
            </div>
            <p className="mb-4 leading-7 text-slate-700 dark:text-slate-300">
                Ejecute este comando solo cuando haya revisado los cambios y tenga certeza de que
                desea publicar. El registro no acepta volver a publicar la misma versión; para
                publicar cambios posteriores, actualice primero el número de versión en el paquete.
            </p>
            <CodePreview label="Terminal · publicar el paquete">npm publish</CodePreview>
        </section>

        <nav
            aria-label="Navegación de la documentación"
            className="flex flex-wrap justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
            <Link
                to="/getting-started"
                className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:text-indigo-300 dark:hover:text-indigo-100 dark:focus-visible:outline-indigo-400">
                <ArrowLeft aria-hidden="true" size={17} />
                Comenzar
            </Link>
            <Link
                to="/components"
                className="inline-flex items-center gap-2 rounded-md font-medium text-indigo-700 hover:text-indigo-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:text-indigo-300 dark:hover:text-indigo-100 dark:focus-visible:outline-indigo-400">
                Componentes
                <ArrowRight aria-hidden="true" size={17} />
            </Link>
        </nav>
    </article>
);
