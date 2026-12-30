// node --test newsletter.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const VERSION = 'actualites-v1-2026-12-30';

function load() {
    let rows = null;
    const locks = { taken: 0, released: 0 };
    const sheet = {
        appendRow: (row) => rows.push(row),
        setFrozenRows() {},
        getLastRow: () => rows.length,
        getMaxRows: () => 1000,
        getRange: (line, col, height, width) => ({
            getValues: () => rows.slice(line - 1, line - 1 + height).map((r) => r.slice(col - 1, col - 1 + width)),
            setValues: ([row]) => { rows[line - 1] = row; },
        }),
    };
    const context = vm.createContext({
        console: { error() {} },
        ContentService: {
            MimeType: { JSON: 'json' },
            createTextOutput: (text) => ({ setMimeType: () => JSON.parse(text) }),
        },
        LockService: { getScriptLock: () => ({ waitLock: () => locks.taken++, releaseLock: () => locks.released++ }) },
        SpreadsheetApp: {
            flush() {},
            getActiveSpreadsheet: () => ({
                getSheetByName: () => (rows ? sheet : null),
                insertSheet: () => { rows = []; return sheet; },
            }),
        },
    });
    vm.runInContext(readFileSync(new URL('./newsletter.gs', import.meta.url), 'utf8'), context);
    const post = (data) => context.doPost({ postData: { contents: typeof data === 'string' ? data : JSON.stringify(data) } });
    return { post, rows: () => rows ?? [], locks };
}

const valid = { email: 'a@example.com', consent: true, consent_text_version: VERSION, website: '' };

test('enregistre une inscription avec la preuve du consentement', () => {
    const { post, rows, locks } = load();
    assert.equal(post(valid).status, 'success');
    assert.deepEqual([...rows()[0]], ['timestamp', 'email', 'consent', 'consent_text_version', 'source', 'status']);
    assert.deepEqual([...rows()[1]].slice(1), ['a@example.com', 'oui', VERSION, 'omniventus.com/actualites', 'en_attente_double_optin']);
    assert.deepEqual(locks, { taken: 1, released: 1 });
});

test('une réinscription met à jour la ligne sans en créer une deuxième', () => {
    const { post, rows } = load();
    post(valid);
    post({ ...valid, email: 'b@example.com' });
    const before = rows()[1];
    assert.deepEqual(post({ ...valid, email: ' A@Example.com ' }), post(valid));
    assert.equal(rows().length, 3);
    assert.notEqual(rows()[1], before);
});

test('rejette sans rien enregistrer', () => {
    const { post, rows } = load();
    const cases = [
        [{ ...valid, consent: false }, 'consent_required'],
        [{ ...valid, consent: 'true' }, 'consent_required'],
        [{ ...valid, website: 'spam' }, 'rejected'],
        [{ ...valid, consent_text_version: 'autre' }, 'unknown_consent_version'],
        [{ ...valid, email: '' }, 'invalid_email'],
        [{ ...valid, email: 'pas-un-email' }, 'invalid_email'],
        [{ ...valid, email: '=1+1@example.com' }, 'invalid_email'],
        [{ ...valid, email: `${'a'.repeat(250)}@example.com` }, 'invalid_email'],
        ['pas du json', 'server_error'],
    ];
    for (const [data, code] of cases) assert.deepEqual(post(data), { status: 'error', code });
    assert.equal(rows().length, 0);
});
