jest.mock('node-fetch');
const nodeFetch = require('node-fetch');
const func = require('../../tradingeconomics/functions.js');

const B = 'https://api.tradingeconomics.com';
const KEY = 'testkey:testsecret';

describe('withAuthHeader', () => {
    test('key as the only parameter: removed, and no trailing "?"', () => {
        expect(func.withAuthHeader(B + '/country/sweden?c=' + KEY)).toEqual({
            url: B + '/country/sweden',
            headers: { Authorization: KEY },
        });
    });

    test('key first, other parameters kept in order', () => {
        expect(func.withAuthHeader(B + '/markets/search/gold?c=' + KEY + '&category=index&page=2')).toEqual({
            url: B + '/markets/search/gold?category=index&page=2',
            headers: { Authorization: KEY },
        });
    });

    test('key last', () => {
        expect(func.withAuthHeader(B + '/articles?lim=4&start=2&c=' + KEY)).toEqual({
            url: B + '/articles?lim=4&start=2',
            headers: { Authorization: KEY },
        });
    });

    test('key in the middle', () => {
        expect(func.withAuthHeader(B + '/x?a=1&c=' + KEY + '&b=2')).toEqual({
            url: B + '/x?a=1&b=2',
            headers: { Authorization: KEY },
        });
    });

    test('parameters that only start with "c" are not treated as the key', () => {
        const result = func.withAuthHeader(B + '/indicators?c=' + KEY + '&calendar=1&country=sweden&cc=3');
        expect(result.url).toBe(B + '/indicators?calendar=1&country=sweden&cc=3');
        expect(result.headers).toEqual({ Authorization: KEY });
    });

    test('other parameters are left byte-for-byte unchanged', () => {
        const result = func.withAuthHeader(B + '/earnings-revenues/symbol/CMCSA%3AUS?c=' + KEY + '&d1=2018-02-01&symbols=a%2Cb,c d');
        expect(result.url).toBe(B + '/earnings-revenues/symbol/CMCSA%3AUS?d1=2018-02-01&symbols=a%2Cb,c d');
    });

    test('"c=" in the path is not touched', () => {
        expect(func.withAuthHeader(B + '/odd/c=1?c=' + KEY).url).toBe(B + '/odd/c=1');
    });

    test('a percent-encoded key is decoded for the header', () => {
        expect(func.withAuthHeader(B + '/news?c=my%20key:secret').headers).toEqual({ Authorization: 'my key:secret' });
    });

    test('malformed percent-encoding is passed through as is', () => {
        expect(func.withAuthHeader(B + '/news?c=ab%ZZ:cd').headers).toEqual({ Authorization: 'ab%ZZ:cd' });
    });

    test('empty key: parameter removed, no header sent', () => {
        expect(func.withAuthHeader(B + '/news?c=')).toEqual({ url: B + '/news', headers: {} });
        expect(func.withAuthHeader(B + '/news?c=&lim=1')).toEqual({ url: B + '/news?lim=1', headers: {} });
    });

    test('no query string: URL unchanged, no header', () => {
        expect(func.withAuthHeader(B + '/news')).toEqual({ url: B + '/news', headers: {} });
    });
});

describe('makeTheRequest', () => {
    beforeEach(() => {
        nodeFetch.mockResolvedValue({ ok: true, json: () => Promise.resolve([]) });
    });
    afterEach(() => { jest.clearAllMocks(); });

    test('sends the key in the Authorization header, never in the URL', async () => {
        await func.makeTheRequest(B + '/country/sweden?c=' + KEY + '&group=housing');
        expect(nodeFetch).toHaveBeenCalledTimes(1);
        const [url, options] = nodeFetch.mock.calls[0];
        expect(url).toBe(B + '/country/sweden?group=housing');
        expect(url).not.toContain(KEY);
        expect(options).toEqual({ headers: { Authorization: KEY } });
    });

    test('still rejects on an HTTP error', async () => {
        nodeFetch.mockResolvedValue({ ok: false, statusText: 'Unauthorized' });
        await expect(func.makeTheRequest(B + '/news?c=bad:key')).rejects.toThrow('Unauthorized');
    });
});
