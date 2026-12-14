# Changelog

All notable changes to the [`tradingeconomics`](https://www.npmjs.com/package/tradingeconomics) npm package. Newest first.

When you release, add a section here for the new version (the `version` in
`tradingeconomics/package.json`). The release workflow refuses to publish a
version that has no section in this file.

## 2.6.0 - 2026-12-11

### Security
- The API key is sent in the `Authorization` header instead of the URL (`?c=<key>`), so it no longer shows up in proxy or server logs, or in error messages that print the URL.
- The package depends only on `node-fetch` (^2.7.0, which fixes GHSA-r683-j2x4-v87g). `jest`, `module`, `build-url`, `date-and-time` and `prettyjson` are no longer installed with it.

### Fixed
- `getCalendarEventsByGroup()` with only `start_date` or only `end_date` rejects with a clear error instead of calling an endpoint that always returns 404. Pass both dates or neither.
- `getWorldBankHistorical()` without `series_code` rejects with a clear error instead of sending a request that could never succeed.
- A call that is rejected before any request is made no longer leaks its arguments into the next call.

## 2.5.9 - 2026-07-08

### Added
- `country` argument to `getMarketSnap()` for currency, index and bond markets.

### Changed
- `login()` no longer falls back to the `guest:guest` key. Without a key (argument or `apikey` environment variable) it prints a message pointing to the API plans.

## 2.5.8 - 2026-03-17

### Added
- `getDiscontinuedMarkets()`.

## 2.5.7 - 2025-12-01

### Added
- `getCreditRatingsUpdates()`.

## 2.5.6 - 2025-09-03

### Added
- `date` and `country` arguments to indicators `getHistoricalLatest()`.

## 2.5.5 - 2025-08-26

### Added
- `type` argument to `getMarketSnap()`.

## 2.5.4 - 2025-07-24

### Added
- `ticker` argument to `getNews()`.

## 2.5.3 - 2025-06-03

### Added
- `type` argument to `getNews()`.

## 2.4.9 - 2025-03-13

### Added
- `getHistoricalLatest()`.

## 2.4.8 - 2025-01-31

### Added
- `symbol` argument to `getEurostatData()`.

## 2.4.7 - 2024-11-28

### Added
- `getForecastsUpdates()`.

## 2.4.6 - 2024-11-01

### Added
- `getIndicatorChanges()`.

## 2.4.4 / 2.4.5 - 2024-09-30

### Added
- `calendar` argument to `getIndicatorData()`.

## 2.4.3 - 2024-08-28

### Added
- `event` argument to `getCalendar()`.

## 2.4.1 - 2024-07-05

### Added
- `getMarketsByCountry()`.

## 2.4.0 - 2024-02-01

### Added
- `getCalendarEvents()`.

### Changed
- A `start_date` later than `end_date` throws an error instead of only logging it.

## 2.3.0 - 2023-12-14

### Added
- `getIpo()`.
- `getStockSplits()`.

## 2.2.9 - 2023-10-20

### Added
- `getDividends()`.
- `getCreditRatings()` and `getHistoricalCreditRatings()`.

## 2.2.8 - 2023-08-11

### Added
- `getCmtLastUpdates()`.

## 2.2.7 - 2023-07-19

### Added
- Markets symbology by country.

## 2.2.6 - 2023-07-04

### Added
- `values` argument to `getCalendar()`.

## 2.2.5 - 2023-06-28

### Added
- `getSectors()`.
- `sector` and `index` arguments to `getEarnings()`.

## 2.2.4 - 2023-04-20

### Changed
- `getEarnings()` uses the new earnings-revenues endpoints.

## 2.2.3 - 2023-03-27

### Fixed
- `getEarnings()` with `start_date` and `end_date`.

## 2.2.2 - 2023-02-08

### Added
- `getFinancialsHistorical()`.
- `getCalendarEventsByGroup()`.

## 2.2.1 - 2023-01-27

### Changed
- Package README.
- How the client key is shown after login.

## 2.2.0 - 2023-01-27

### Added
- The API key can be set with the `apikey` environment variable.

## 2.1.0 - 2022-12-13

### Changed
- Package README.

## 2.0.0 - 2022-12-13

### Added
- `getFinancialsCategoryList()` and `getFinancialsDataByCategory()`.

## 1.0.18 - 2022-09-09

### Added
- New HTTP request function.

## 1.0.17 - 2022-08-22

### Added
- `getAllCountries()`.

## 1.0.16 - 2022-05-23

### Added
- `getHistoricalUpdates()`.

## 1.0.15 - 2022-05-19

### Added
- `getCalendarUpdates()`.

## 1.0.14 - 2022-05-10

### Added
- `getSymbology()`.

## 1.0.13 - 2022-03-31

### Added
- Crypto in `getMarketSnap()`.

## 1.0.12 - 2021-11-12

### Added
- `getMarketStockDescriptions()`.

## 1.0.11 - 2021-10-28

### Added
- `getPeers()`.
- `time` argument to `getLatestUpdates()`.

## 1.0.10 - 2021-09-17

### Added
- `importance` argument to `getCalendar()`.
- Date arguments to `getNews()` and to the Federal Reserve methods.

### Changed
- `getTotalByType()` is renamed `getComtradeTotalByType()`.
- `getSearch()`: the `search_term` argument is renamed `term`, as in the API documentation.

### Fixed
- Arguments of the financials methods.
- URL used by `getCmtCountryFilterByType()`.

## 1.0.9 - 2021-08-24

### Changed
- README.

## 1.0.8 - 2021-07-06

### Added
- Comtrade: `getCmtCountryByCategory()`, `getCmtCountryFilterByType()` and `getTotalByType()`.

## 1.0.7 - 2021-06-21

### Added
- Financials and historical financials methods.

## 1.0.6 - 2021-03-03

### Added
- `getEurostatHistorical()` (prepared as 1.0.5, which was never published).

## 1.0.4 - 2021-01-22

### Added
- `getEurostatData()`.

## 1.0.2 - 2020-08-14

### Added
- `getMarketsForecast()` and `getSearch()`.

### Removed
- Pagination from the FRED, World Bank, Comtrade and market snapshot methods.

## 1.0.1 - 2019-12-27

### Changed
- Calendar uses UTC.

## 1.0.0 - 2019-08-22

- First release.
