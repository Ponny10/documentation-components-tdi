const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
    const source = fs.readFileSync(filename, 'utf8');
    const code = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText;
    module._compile(code, filename);
};

const { createMedicionesSchema } = require('./mediciones.schema.ts');

test('desglose completo permite dejar vacío el conteo restante', () => {
    const schema = createMedicionesSchema({ 143: 'gestas', 142: 'cesareas', 144: 'partos', 141: 'abortos' });
    const respuestas = { gestas: '2', cesareas: '1', partos: null, abortos: '1' };

    assert.equal(schema.safeParse({ respuestas }).success, true);
    assert.equal(schema.safeParse({ respuestas: { ...respuestas, abortos: null } }).success, false);
    assert.equal(schema.safeParse({ respuestas: { ...respuestas, gestas: '3' } }).success, false);
});

test('fecha del conteo omitido no es requerida', () => {
    const schema = createMedicionesSchema({
        143: 'gestas', 142: 'cesareas', 144: 'partos', 141: 'abortos',
        149: 'fechaCesarea', 19: 'fechaParto', 140: 'fechaAborto',
    });
    const respuestas = {
        gestas: '2', cesareas: '1', partos: null, abortos: '1',
        fechaCesarea: '2026-10-23', fechaParto: null, fechaAborto: '2026-10-23',
    };

    assert.equal(schema.safeParse({ respuestas }).success, true);
    assert.equal(schema.safeParse({ respuestas: { ...respuestas, fechaAborto: null } }).success, false);
});
