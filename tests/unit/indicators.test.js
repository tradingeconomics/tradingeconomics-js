jest.mock('node-fetch');
const nodeFetch = require('node-fetch');
const te = require('tradingeconomics');

const TEST_KEY = 'testkey:testsecret';
const AUTH = { headers: { Authorization: TEST_KEY } };
const B = 'https://api.tradingeconomics.com';

beforeAll(() => { te.login(TEST_KEY); });
beforeEach(() => {
    nodeFetch.mockResolvedValue({ ok: true, json: () => Promise.resolve([]) });
    global.country = null;
    global.indicator = null;
    global.ticker = null;
    global.group = null;
    global.calendar = null;
    global.start_date = null;
    global.date = null;
});
afterEach(() => { jest.clearAllMocks(); });

describe('getIndicatorData', () => {
    test('no arguments', async () => {
        await te.getIndicatorData();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/indicators', AUTH);
    });
    test('with indicator', async () => {
        await te.getIndicatorData(indicator = ['gdp']);
        expect(nodeFetch).toHaveBeenCalledWith(B + '/country/all/gdp', AUTH);
    });
    test('with ticker', async () => {
        await te.getIndicatorData(ticker = ['usurtot']);
        expect(nodeFetch).toHaveBeenCalledWith(B + '/country/ticker/usurtot', AUTH);
    });
    test('with country and group', async () => {
        await te.getIndicatorData(country = ['sweden'], group = 'housing');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/country/sweden?group=housing', AUTH);
    });
    test('with calendar and country', async () => {
        await te.getIndicatorData(country = ['sweden'], calendar = 1);
        expect(nodeFetch).toHaveBeenCalledWith(B + '/indicators?calendar=1&country=sweden', AUTH);
    });
});

describe('getAllCountries', () => {
    test('no arguments', async () => {
        await te.getAllCountries();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/country', AUTH);
    });
});

describe('getDiscontinuedIndicators', () => {
    test('no arguments', async () => {
        await te.getDiscontinuedIndicators();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/country/all/discontinued', AUTH);
    });
    test('with country', async () => {
        await te.getDiscontinuedIndicators(country = ['united states']);
        expect(nodeFetch).toHaveBeenCalledWith(B + '/country/united states/discontinued', AUTH);
    });
});

describe('getHistoricalUpdates', () => {
    test('no arguments', async () => {
        await te.getHistoricalUpdates();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/historical/updates', AUTH);
    });
});

describe('getHistoricalLatest', () => {
    test('no arguments', async () => {
        await te.getHistoricalLatest();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/historical/latest', AUTH);
    });
});

describe('getCreditRatingsUpdates', () => {
    test('no arguments', async () => {
        await te.getCreditRatingsUpdates();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/credit-ratings/updates', AUTH);
    });
});
