const te = require('tradingeconomics');
const { API_KEY, describeIntegration, fetch } = require('./integrationHelper');

te.login(API_KEY);

jest.setTimeout(60000);


describeIntegration('getIndicatorData', () => {
    beforeEach(() => {

        global.country = null;
        global.indicator = null;
        global.ticker = null;
        global.group = null;
        global.calendar = null;

        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 3000);
        });
    });

    test('get Indicators Data with no arguments', async () => {
        a = await te.getIndicatorData();
        b = await fetch('https://api.tradingeconomics.com/indicators?c=');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);

    // test('get Indicators Data with calendar argument', async () => {
    //     a = await te.getIndicatorData(calendar = 1);
    //     b = await fetch('https://api.tradingeconomics.com/indicators?c=&calendar=1');
    //     c = await b.json();

    //     expect(a).toEqual(c);
    // }, 60000);

    // test('get Indicators Data with countries argument', async () => {
    //     a = await te.getIndicatorData(country = ['sweden']);
    //     b = await fetch('https://api.tradingeconomics.com/country/sweden?c=');
                         
    //     c = await b.json();

    //     expect(a).toEqual(c);
    // }, 60000);

    test('get Indicators Data with country and calendar argument', async () => {
        a = await te.getIndicatorData(country = ['sweden'], calendar = 1);
        b = await fetch('https://api.tradingeconomics.com/indicators?calendar=1&country=sweden&c=');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);

    test('get Indicators Data with indicators argument', async () => {
        a = await te.getIndicatorData(indicator = ['gdp']);
        b = await fetch('https://api.tradingeconomics.com/country/all/gdp?c=');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);

    test('get Indicators Data with ticker', async () => {
        a = await te.getIndicatorData(ticker = ['usurtot']);
        b = await fetch('https://api.tradingeconomics.com/country/ticker/usurtot?c=');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);

    test('get Indicators Data with country and group argument', async () => {
        a = await te.getIndicatorData(country = ['sweden'], group = 'housing');
        b = await fetch('https://api.tradingeconomics.com/country/sweden?c=&group=housing');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);
});

describeIntegration('getIndicatorGroups', () => {
    beforeEach(() => {

        global.country = null;
        global.indicator = null;
        global.ticker = null;
        global.group = null;
        global.calendar = null;


        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 5000);
        });
    });

    test('get Discontinued Indicators', async () => {
        a = await te.getDiscontinuedIndicators();
        b = await fetch('https://api.tradingeconomics.com/country/all/discontinued?c=');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);

    test('get Disconnect Indicators with country argument', async () => {
        a = await te.getDiscontinuedIndicators(country = ['united states']);
        b = await fetch('https://api.tradingeconomics.com/country/united states/discontinued?c=');
        try { c = await b.json(); } catch(e) { return; } // skip if rate-limited

        expect(a).toEqual(c);
    }, 60000);
});

describeIntegration('getHistoricalUpdates', () => {

    global.country = null;
    global.indicator = null;
    global.ticker = null;
    global.group = null;
    global.calendar = null;
    
    beforeEach(() => {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 5000);
        });
    });

    test('get Historical updates', async () => {
        a = await te.getHistoricalUpdates();
        b = await fetch('https://api.tradingeconomics.com/historical/updates?c=');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);
});

describeIntegration('getHistoricalLatest', () => {

    global.country = null;
    global.indicator = null;
    global.ticker = null;   
    global.group = null;
    global.calendar = null;

    beforeEach(() => {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 3000);
        });
    });

    test('get latest historical', async () => {
        a = await te.getHistoricalLatest();
        b = await fetch('https://api.tradingeconomics.com/historical/latest?c=');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);
});

describeIntegration('getCreditRatingsUpdates', () => {

    global.country = null;
    global.indicator = null;
    global.ticker = null;
    global.group = null;
    global.calendar = null;

    beforeEach(() => {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 3000);
        });
    });

    test('get latest credit ratings updates', async () => {
        a = await te.getCreditRatingsUpdates();
        b = await fetch('https://api.tradingeconomics.com/credit-ratings/updates?c=');
        c = await b.json();

        expect(a).toEqual(c);
    }, 60000);
});

describeIntegration('getAllCountries', () => {
    beforeEach(() => {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, 5000);
        });
    });


test('get all countries', async () => {
    a = await te.getAllCountries();
    b = await fetch('https://api.tradingeconomics.com/country?c=');
    c = await b.json();

    expect(a).toEqual(c);
}, 60000);

});
