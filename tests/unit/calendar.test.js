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
    global.id = null;
    global.event = null;
    global.start_date = null;
    global.end_date = null;
    global.utc = null;
    global.importance = null;
    global.values = null;
    global.group = null;
    global.calendar = null;
});
afterEach(() => { jest.clearAllMocks(); });

describe('getCalendar', () => {
    test('no arguments', async () => {
        await te.getCalendar();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar', AUTH);
    });
    test('with country', async () => {
        await te.getCalendar(country = ['united states']);
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/country/united states', AUTH);
    });
    test('with multiple countries', async () => {
        await te.getCalendar(country = ['united states', 'china']);
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/country/united states,china', AUTH);
    });
    test('with country and dates', async () => {
        await te.getCalendar(country = ['united states', 'china'], start_date = '2016-02-01', end_date = '2016-02-10');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/country/united states,china/2016-02-01/2016-02-10', AUTH);
    });
    test('with indicator', async () => {
        await te.getCalendar(indicator = 'inflation rate');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/indicator/inflation rate', AUTH);
    });
    test('with ticker', async () => {
        await te.getCalendar(ticker = 'IJCUSA');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/ticker/IJCUSA', AUTH);
    });
    test('with dates only', async () => {
        await te.getCalendar(start_date = '2016-02-01', end_date = '2016-02-10');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/country/All/2016-02-01/2016-02-10', AUTH);
    });
    test('with importance', async () => {
        await te.getCalendar(importance = '1');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar?importance=1', AUTH);
    });
    test('with importance and values=true', async () => {
        await te.getCalendar(importance = '1', values = true);
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar?importance=1&values=true', AUTH);
    });
});

describe('getCalendarEventsByGroup', () => {
    test('with group only', async () => {
        await te.getCalendarEventsByGroup(group = 'bonds');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/group/bonds/', AUTH);
    });
    test('with group and only start_date: rejects, no request', async () => {
        await expect(te.getCalendarEventsByGroup(group = 'bonds', start_date = '2023-01-01'))
            .rejects.toThrow('start_date and end_date must be used together');
        expect(nodeFetch).not.toHaveBeenCalled();
    });
    test('a rejected call does not leak its date into the next call', async () => {
        await expect(te.getCalendarEventsByGroup(group = 'bonds', start_date = '2023-01-01')).rejects.toThrow();
        expect(global.start_date).toBeNull();
        await te.getCalendarEventsByGroup(group = 'bonds');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/group/bonds/', AUTH);
    });
    test('with group and only end_date: rejects, no request', async () => {
        await expect(te.getCalendarEventsByGroup(group = 'bonds', end_date = '2023-12-01'))
            .rejects.toThrow('start_date and end_date must be used together');
        expect(nodeFetch).not.toHaveBeenCalled();
    });
    test('with group and both dates', async () => {
        await te.getCalendarEventsByGroup(group = 'bonds', start_date = '2023-01-01', end_date = '2023-12-01');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/group/bonds/2023-01-01/2023-12-01', AUTH);
    });
    test('rejects invalid group type', async () => {
        await expect(te.getCalendarEventsByGroup(group = 123)).rejects.toEqual('Error! Wrong group argument: 123');
    });
});

describe('getCalendarEvents', () => {
    test('no arguments', async () => {
        await te.getCalendarEvents();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/events', AUTH);
    });
    test('with country', async () => {
        await te.getCalendarEvents(country = 'United States');
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/events/country/United States', AUTH);
    });
});

describe('getCalendarUpdates', () => {
    test('no arguments', async () => {
        await te.getCalendarUpdates();
        expect(nodeFetch).toHaveBeenCalledWith(B + '/calendar/updates/', AUTH);
    });
});
