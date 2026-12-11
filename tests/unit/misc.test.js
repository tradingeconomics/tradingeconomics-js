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
    global.category = null;
    global.series_code = null;
    global.URL = null;
    global.historical = null;
    global.start_date = null;
    global.end_date = null;
    global.ticker = null;
    global.symbol = null;
    global.county = null;
    global.counties = null;
    global.state = null;
    global.historical_symbol = null;
    global.time = null;
    global.id = null;
    global.category_group = null;
    global.lists = null;
});
afterEach(() => { jest.clearAllMocks(); });

describe('getWorldBank', () => {
    test('no arguments', async () => {
        await te.getWorldBank();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/worldBank/categories', AUTH);
    });
    test('with category', async () => {
        await te.getWorldBank(category = 'Education');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/worldBank/category/Education', AUTH);
    });
    test('with country', async () => {
        await te.getWorldBank(country = 'united states');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/worldBank/country/united states', AUTH);
    });
    test('with series_code', async () => {
        await te.getWorldBank(series_code = 'fr.inr.rinr');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/worldBank/indicator?s=fr.inr.rinr', AUTH);
    });
});

describe('getWorldBankHistorical', () => {
    test('with series_code', async () => {
        await te.getWorldBankHistorical(series_code = 'usa.fr.inr.rinr');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/worldBank/historical?s=usa.fr.inr.rinr', AUTH);
    });
    test('without series_code: rejects and makes no request', async () => {
        await expect(te.getWorldBankHistorical()).rejects.toThrow('series_code is required');
        expect(nodeFetch).not.toHaveBeenCalled();
    });
});

describe('getRatings', () => {
    test('no arguments', async () => {
        await te.getRatings();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/ratings', AUTH);
    });
    test('with country', async () => {
        await te.getRatings(country = 'china');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/ratings/china', AUTH);
    });
    test('with historical', async () => {
        await te.getRatings(historical = 'united states');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/ratings/historical/united states', AUTH);
    });
});

describe('getHistoricalData', () => {
    test('with country and indicator', async () => {
        await te.getHistoricalData(country = 'china', indicator = 'gdp');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/historical/country/china/indicator/gdp', AUTH);
    });
    test('with country, indicator and dates', async () => {
        await te.getHistoricalData(country = 'china', indicator = 'gdp', start_date = '2018-02-02', end_date = '2019-02-02');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/historical/country/china/indicator/gdp/2018-02-02/2019-02-02', AUTH);
    });
    test('with ticker and start_date', async () => {
        await te.getHistoricalData(ticker = 'usurtot', start_date = '2018-02-02');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/historical/ticker/usurtot/2018-02-02', AUTH);
    });
});

describe('getFred', () => {
    test('no arguments', async () => {
        await te.getFred();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/fred/states', AUTH);
    });
    test('with symbol', async () => {
        await te.getFred(symbol = 'ALLMARGATTN');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/fred/snapshot/symbol/ALLMARGATTN', AUTH);
    });
    test('with historical_symbol', async () => {
        await te.getFred(historical_symbol = 'RACEDISPARITY005007');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/fred/historical/RACEDISPARITY005007', AUTH);
    });
    test('with historical_symbol and start_date', async () => {
        await te.getFred(historical_symbol = 'RACEDISPARITY005007', start_date = '2017-05-01');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/fred/historical/RACEDISPARITY005007?d1=2017-05-01', AUTH);
    });
});

describe('getLatestUpdates', () => {
    test('no arguments', async () => {
        await te.getLatestUpdates();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/updates', AUTH);
    });
    test('with start_date', async () => {
        await te.getLatestUpdates(start_date = '2018-02-02');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/updates/2018-02-02', AUTH);
    });
    test('with country', async () => {
        await te.getLatestUpdates(country = 'china');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/updates/country/china', AUTH);
    });
});

describe('getEurostatData', () => {
    test('with lists=categories', async () => {
        await te.getEurostatData(lists = 'categories');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/eurostat/categories', AUTH);
    });
    test('with country', async () => {
        await te.getEurostatData(country = 'Denmark');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/eurostat/country/Denmark', AUTH);
    });
    test('with category_group', async () => {
        await te.getEurostatData(category_group = 'Poverty');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/eurostat?category_group=Poverty', AUTH);
    });
});

describe('getEurostatHistorical', () => {
    test('with id', async () => {
        await te.getEurostatHistorical(id = '24804');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/eurostat/historical/24804', AUTH);
    });
    test('with id and dates', async () => {
        await te.getEurostatHistorical(id = '24804', start_date = '2017-01-01', end_date = '2020-05-05');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/eurostat/historical/24804?d1=2017-01-01&d2=2020-05-05', AUTH);
    });
});

describe('getPeers', () => {
    test('with ticker', async () => {
        await te.getPeers(ticker = 'CPI YOY');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/peers/CPI%20YOY', AUTH);
    });
    test('with country', async () => {
        await te.getPeers(country = 'united states');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/peers/country/united%20states', AUTH);
    });
});

describe('getCreditRatings', () => {
    test('no arguments', async () => {
        await te.getCreditRatings();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/credit-ratings', AUTH);
    });
    test('with country', async () => {
        await te.getCreditRatings(country = 'china');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/credit-ratings/country/china', AUTH);
    });
});

describe('getHistoricalCreditRatings', () => {
    test('no arguments', async () => {
        await te.getHistoricalCreditRatings();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/credit-ratings/historical', AUTH);
    });
    test('with country', async () => {
        await te.getHistoricalCreditRatings(country = 'china');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/credit-ratings/historical/country/china', AUTH);
    });
    test('with countries and dates', async () => {
        await te.getHistoricalCreditRatings(country = ['china', 'japan'], start_date = '2018-01-01', end_date = '2019-03-01');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/credit-ratings/historical/country/china%2Cjapan?d1=2018-01-01&d2=2019-03-01', AUTH);
    });
});
