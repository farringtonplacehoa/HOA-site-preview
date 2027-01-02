/**
 * Farrington Place HOA — public financials export.
 *
 * Reads ONLY two things from the HOA Financials spreadsheet:
 *   1. The 'Annual Letter' tab (Income, Expenses, Net, and Detail by category
 *      tables for the year in Settings and the 5 years before it).
 *   2. Two cells of the 'Settings' tab (A6:B7): the as-of date and the
 *      "Annual letter covers through year" value.
 * Never reads or exports owner tabs, addresses, emails, phone numbers, notes,
 * the bank balance, or the admin PIN.
 *
 * Writes ONLY assets/financials.json to farringtonplacehoa/HOA-Site on the
 * main branch via the GitHub Contents API.
 *
 * File format: a JS-wrapped JSON global, loaded by financials.html with a
 * script tag:
 *   window.HOA_FINANCIALS = { ... };
 *
 * This file is safe to add beside other scripts in the same Apps Script
 * project. Apps Script files share one global scope, so every name here is
 * local to HOA_FIN except:
 *   - HOA_FIN: the namespace object
 *   - hoaFinAddMenu(): adds the Website menu
 *   - hoaFinPublishWebsiteNumbers(): the menu action
 * This file does not define onOpen. See apps-script/README.md for the one
 * line to add to onOpen (or to create it).
 *
 * Setup: see apps-script/README.md. The GitHub token is stored in Script
 * Properties as GITHUB_TOKEN and is never written in code.
 */

const HOA_FIN = (function () {
  const SPREADSHEET_ID = '13OKNPfJOgZ9rNg-NdfAq6x-fxzUfYWz_WlM1Toam8Fs';
  const REPO_OWNER = 'farringtonplacehoa';
  const REPO_NAME = 'HOA-Site';
  const REPO_BRANCH = 'main';
  const DATA_PATH = 'assets/financials.json';
  const COMMIT_MESSAGE = 'Update public financials data';
  const TOKEN_PROPERTY = 'GITHUB_TOKEN';
  const YEARS_SHOWN = 6; // the covered year and the 5 before it

  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  function addMenu() {
    SpreadsheetApp.getUi()
      .createMenu('Website')
      .addItem('Publish website numbers', 'hoaFinPublishWebsiteNumbers')
      .addToUi();
  }

  /**
   * Menu action: build the data, confirm with the user, then write
   * assets/financials.json to GitHub main.
   */
  function publishWebsiteNumbers() {
    const ui = SpreadsheetApp.getUi();
    try {
      const data = buildFinancialsData_();
      const content = stringifyFinancials_(data);
      const yearList = data.years.map(function (y) { return y.year; }).join(', ');
      const answer = ui.alert(
        'Publish website numbers?',
        'This writes only ' + DATA_PATH + ' to ' + REPO_OWNER + '/' + REPO_NAME + ' (' + REPO_BRANCH + ').\n\n' +
          'Open year: ' + data.as_of + '\n' +
          'Years: ' + yearList,
        ui.ButtonSet.OK_CANCEL
      );
      if (answer !== ui.Button.OK) return;
      writeFinancialsFile_(content);
      ui.alert(
        'Website numbers published',
        'Updated ' + DATA_PATH + ' on ' + REPO_BRANCH + '.\nOpen year: ' + data.as_of,
        ui.ButtonSet.OK
      );
    } catch (err) {
      ui.alert('Publish failed', String(err && err.message ? err.message : err), ui.ButtonSet.OK);
    }
  }

  /**
   * Builds the public financials object from the sheet. No repo writes.
   */
  function buildFinancialsData_() {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const settings = readSettings_(ss);
    const years = readAnnualLetterYears_(ss, settings.openYear, settings.asOfDate);
    return {
      generated: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd'),
      as_of: years[0].as_of,
      open_year: settings.openYear,
      years: years
    };
  }

  /**
   * Reads the two needed Settings cells: 'As-of date for reports' (A6:B7)
   * and 'Annual letter covers through year'. Nothing else on Settings is read.
   */
  function readSettings_(ss) {
    const sheet = ss.getSheetByName('Settings');
    if (!sheet) throw new Error("Missing 'Settings' tab.");
    const values = sheet.getRange('A6:B7').getDisplayValues();
    let asOf = null;
    let openYear = null;
    values.forEach(function (row) {
      const label = String(row[0] || '').trim().toLowerCase();
      if (label.indexOf('as-of date') === 0) asOf = row[1];
      if (label.indexOf('annual letter covers through year') === 0) openYear = row[1];
    });
    if (!asOf) throw new Error("Could not find 'As-of date for reports' in Settings!A6:B7.");
    if (!openYear) throw new Error("Could not find 'Annual letter covers through year' in Settings!A6:B7.");
    const asOfDate = parseDate_(asOf);
    const year = parseInt(String(openYear).replace(/[^0-9]/g, ''), 10);
    if (!asOfDate) throw new Error("Could not read the as-of date: " + asOf);
    if (!year) throw new Error("Could not read the covered year: " + openYear);
    return { asOfDate: asOfDate, openYear: year };
  }

  function parseDate_(value) {
    if (value instanceof Date && !isNaN(value.getTime())) return value;
    const text = String(value || '').trim();
    const m = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (m) return new Date(Number(m[3]), Number(m[1]) - 1, Number(m[2]));
    const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
    const parsed = new Date(text);
    return isNaN(parsed.getTime()) ? null : parsed;
  }

  /**
   * Reads the 'Annual Letter' tab summary tables. Returns the years newest
   * first: the covered year (partial, with an as-of label) and the full years
   * before it.
   */
  function readAnnualLetterYears_(ss, openYear, asOfDate) {
    const sheet = ss.getSheetByName('Annual Letter');
    if (!sheet) throw new Error("Missing 'Annual Letter' tab.");
    const values = sheet.getDataRange().getDisplayValues();
    if (!values.length) throw new Error("The 'Annual Letter' tab is empty.");

    const incomeHeader = findHeaderRow_(values, 'Income');
    const expensesHeader = findHeaderRow_(values, 'Expenses');
    const detailHeader = findHeaderRow_(values, 'Detail by category');
    if (incomeHeader < 0 || expensesHeader < 0 || detailHeader < 0) {
      throw new Error("The 'Annual Letter' tab does not have the expected Income, Expenses, and Detail by category tables.");
    }

    // Map year -> column index from the header row.
    const yearColumns = {};
    const headerRow = values[incomeHeader];
    for (let col = 1; col < headerRow.length; col++) {
      const year = parseInt(String(headerRow[col]).replace(/[^0-9]/g, ''), 10);
      if (year) yearColumns[year] = col;
    }
    if (!yearColumns[openYear]) {
      throw new Error("Year " + openYear + " is not a column in the 'Annual Letter' Income table.");
    }

    const rowsForYear = [];
    for (let y = openYear; y > openYear - YEARS_SHOWN; y--) {
      if (!yearColumns[y]) continue;
      rowsForYear.push({
        year: y,
        col: yearColumns[y],
        partial: y === openYear
      });
    }

    // Income section rows.
    const billedRow = findLabelRow_(values, incomeHeader + 1, expensesHeader, 'Houses billed');
    const paidRow = findLabelRow_(values, incomeHeader + 1, expensesHeader, 'Houses paid in full');
    const incomeRow = findLabelRow_(values, incomeHeader + 1, expensesHeader, 'Total income');

    // Expenses section rows.
    const totalExpensesRow = findLabelRow_(values, expensesHeader + 1, detailHeader, 'Total expenses');
    let netRow = findLabelRow_(values, expensesHeader + 1, detailHeader, 'Net (income minus expenses)');
    if (netRow < 0) netRow = findLabelStartsWith_(values, expensesHeader + 1, detailHeader, 'Net (');
    if (billedRow < 0 || paidRow < 0 || incomeRow < 0 || totalExpensesRow < 0 || netRow < 0) {
      throw new Error("The 'Annual Letter' tab is missing an expected Income or Expenses row (houses, income, total expenses, or net).");
    }

    // Detail by category rows run until the first blank label row.
    const categoryRows = [];
    for (let r = detailHeader + 1; r < values.length; r++) {
      const name = String(values[r][0] || '').trim();
      if (!name) break;
      categoryRows.push({ name: name, row: r });
    }

    const labelForOpenYear = buildAsOfLabel_(openYear, asOfDate);

    return rowsForYear.map(function (entry) {
      const col = entry.col;
      const expenseCategories = [];
      categoryRows.forEach(function (cat) {
        const raw = values[cat.row][col];
        // Skip blank cells. "-" becomes null so the page can show a dash.
        if (raw === undefined || raw === null || String(raw).trim() === '') return;
        expenseCategories.push({ name: cat.name, amount: parseMoney_(raw) });
      });
      return {
        year: entry.year,
        as_of: entry.partial ? labelForOpenYear : String(entry.year),
        partial: entry.partial,
        houses_billed: parseCount_(values[billedRow][col]),
        houses_paid_in_full: parseCount_(values[paidRow][col]),
        total_income: parseMoney_(values[incomeRow][col]),
        expense_categories: expenseCategories,
        total_expenses: parseMoney_(values[totalExpensesRow][col]),
        net: parseMoney_(values[netRow][col])
      };
    });
  }

  function buildAsOfLabel_(openYear, asOfDate) {
    let monthIndex = asOfDate.getFullYear() > openYear ? 11 : asOfDate.getMonth();
    if (monthIndex < 0 || monthIndex > 11) monthIndex = 11;
    return openYear + ' (through ' + MONTH_NAMES[monthIndex] + ')';
  }

  function findHeaderRow_(values, label) {
    const want = label.toLowerCase();
    for (let r = 0; r < values.length; r++) {
      if (String(values[r][0] || '').trim().toLowerCase() === want) return r;
    }
    return -1;
  }

  function findLabelRow_(values, start, end, label) {
    const want = label.toLowerCase();
    for (let r = start; r < end && r < values.length; r++) {
      if (String(values[r][0] || '').trim().toLowerCase() === want) return r;
    }
    return -1;
  }

  function findLabelStartsWith_(values, start, end, prefix) {
    const want = prefix.toLowerCase();
    for (let r = start; r < end && r < values.length; r++) {
      if (String(values[r][0] || '').trim().toLowerCase().indexOf(want) === 0) return r;
    }
    return -1;
  }

  /**
   * "$2,049" -> 2049, "($1,599)" -> -1599, "-" or blank -> null.
   * Never invents or rounds values; cents are kept if present.
   */
  function parseMoney_(raw) {
    if (raw === undefined || raw === null) return null;
    if (typeof raw === 'number') return isNaN(raw) ? null : Math.round(raw * 100) / 100;
    const text = String(raw).trim();
    if (text === '' || text === '-' || text === '—' || text === '–') return null;
    const negative = /^\(.*\)$/.test(text) || text.indexOf('-') !== -1;
    const cleaned = text.replace(/[^0-9.]/g, '');
    if (cleaned === '' || isNaN(Number(cleaned))) return null;
    const value = Number(cleaned);
    return Math.round((negative ? -value : value) * 100) / 100;
  }

  function parseCount_(raw) {
    if (raw === undefined || raw === null) return null;
    const cleaned = String(raw).replace(/[^0-9]/g, '');
    if (cleaned === '') return null;
    return parseInt(cleaned, 10);
  }

  /**
   * Writes ONLY assets/financials.json to REPO_BRANCH via the GitHub Contents API.
   */
  function writeFinancialsFile_(content) {
    const token = getGithubToken_();
    const url = 'https://api.github.com/repos/' + REPO_OWNER + '/' + REPO_NAME + '/contents/' + DATA_PATH;
    let sha = null;
    const existing = UrlFetchApp.fetch(url + '?ref=' + encodeURIComponent(REPO_BRANCH), {
      headers: githubHeaders_(token),
      muteHttpExceptions: true
    });
    const existingCode = existing.getResponseCode();
    if (existingCode === 200) {
      sha = JSON.parse(existing.getContentText()).sha;
    } else if (existingCode !== 404) {
      throw new Error('Could not check ' + DATA_PATH + ' on GitHub (HTTP ' + existingCode + ').');
    }

    const payload = {
      message: COMMIT_MESSAGE,
      content: Utilities.base64Encode(content, Utilities.Charset.UTF_8),
      branch: REPO_BRANCH
    };
    if (sha) payload.sha = sha;

    const res = UrlFetchApp.fetch(url, {
      method: 'put',
      headers: githubHeaders_(token),
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });
    const code = res.getResponseCode();
    if (code !== 200 && code !== 201) {
      throw new Error('GitHub write failed (HTTP ' + code + '): ' + res.getContentText());
    }
  }

  function getGithubToken_() {
    const token = PropertiesService.getScriptProperties().getProperty(TOKEN_PROPERTY);
    if (!token) {
      throw new Error('Missing script property ' + TOKEN_PROPERTY + '. Add a GitHub token in Project Settings > Script Properties.');
    }
    return token;
  }

  function githubHeaders_(token) {
    return {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
  }

  /**
   * Produces the JS-wrapped JSON file that financials.html loads with a
   * script tag: window.HOA_FINANCIALS = {...};
   */
  function stringifyFinancials_(data) {
    return '// Public financial data for financials.html.\n' +
      '// Generated by apps-script/financials-export.gs on ' + data.generated + '.\n' +
      '// Loaded with a script tag. Sets window.HOA_FINANCIALS to the JSON object below.\n' +
      'window.HOA_FINANCIALS = ' + JSON.stringify(data, null, 2) + ';\n';
  }

  return { addMenu: addMenu, publishWebsiteNumbers: publishWebsiteNumbers };
})();

function hoaFinAddMenu() {
  HOA_FIN.addMenu();
}

function hoaFinPublishWebsiteNumbers() {
  HOA_FIN.publishWebsiteNumbers();
}
