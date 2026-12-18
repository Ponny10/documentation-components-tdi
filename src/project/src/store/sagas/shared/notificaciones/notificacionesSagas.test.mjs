import assert from 'node:assert/strict';
import test from 'node:test';

import { createServer } from 'vite';

test('notification watcher starts for restored sessions and waits after logout', async () => {
    const previousAudio = globalThis.Audio;
    globalThis.Audio = class {};
    const server = await createServer({
        appType: 'custom',
        logLevel: 'silent',
        server: { middlewareMode: true },
    });

    try {
        const { watchNotificacionSagas } = await server.ssrLoadModule(
            '/src/store/sagas/shared/notificaciones/notificacionesSagas.ts',
        );

        const restored = watchNotificacionSagas();
        assert.equal(restored.next().value.type, 'SELECT');
        assert.equal(restored.next(true).value.type, 'FORK');
        assert.equal(restored.next({}).value.type, 'TAKE');
        assert.equal(restored.next().value.type, 'CANCEL');
        assert.equal(restored.next().value.type, 'CALL');
        const connection = { stop() {} };
        assert.equal(restored.next({ getConnection: () => connection }).value.type, 'CALL');
        assert.equal(restored.next().value.type, 'TAKE');

        const login = watchNotificacionSagas();
        assert.equal(login.next().value.type, 'SELECT');
        assert.equal(login.next(false).value.type, 'TAKE');
        assert.equal(login.next({ type: 'auth/setLogin' }).value.type, 'FORK');
    } finally {
        await server.close();
        globalThis.Audio = previousAudio;
    }
});
