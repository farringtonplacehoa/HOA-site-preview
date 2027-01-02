/**
 * Farrington Place HOA — website numbers updater.
 *
 * This is a SEPARATE Apps Script project, not the HOA sheet project.
 * It copies apps-script/financials-export.gs from the GitHub repo
 * (farringtonplacehoa/HOA-Site, branch main) into the HOA Apps Script
 * project. It replaces ONLY the file named financials-export (and adds it
 * if it is missing). It keeps Code.gs, Index.html, appsscript.json, and
 * every other file exactly as they are.
 *
 * The updater web page (doGet below) checks GitHub, shows the result, and
 * has an "Install update now" button. The optional nightly trigger checks
 * GitHub each night and installs a newer copy.
 *
 * Setup: see apps-script/updater/README.md. The GitHub token (GITHUB_TOKEN)
 * and the HOA project's Script ID (SCRIPT_ID) live in Script Properties and
 * are never written in code.
 */

const REPO = 'farringtonplacehoa/HOA-Site';
const BRANCH = 'main';
const TARGET_PATH = 'apps-script/financials-export.gs';
const TARGET_NAME = 'financials-export' + ''; // Apps Script file name has no .gs
const NIGHTLY_FUNCTION = 'nightlyUpdate';

const PAGE_HTML = [
  '<!DOCTYPE html>',
  '<html><head><base target="_top"><meta charset="utf-8">',
  '<title>HOA Website Updater</title>',
  '<style>',
  'body{font-family:system-ui,Arial,sans-serif;margin:0;padding:20px;max-width:640px;line-height:1.5;color:#1f2933}',
  'h1{font-size:1.4rem;margin:0 0 8px}',
  'p{margin:0 0 14px}',
  'button{font-size:1rem;padding:10px 16px;margin:0 8px 10px 0;border:1px solid #2d5a3d;border-radius:6px;background:#2d5a3d;color:#fff}',
  'button:disabled{opacity:.45}',
  '#status{background:#f2f5f3;border:1px solid #cbd5cf;border-radius:6px;padding:12px;min-height:1.5em;margin:10px 0 14px;white-space:pre-wrap}',
  'label{display:block;margin:12px 0}',
  '</style></head><body>',
  '<h1>HOA Website Updater</h1>',
  '<p>This page checks GitHub for a newer copy of the website numbers script. It installs that script into the HOA Apps Script project. It does not change Code.gs, Index.html, or any other file.</p>',
  '<div id="status">Checking GitHub...</div>',
  '<button id="check" onclick="check()">Check GitHub</button>',
  '<button id="install" onclick="install()" disabled>Install update now</button>',
  '<label><input type="checkbox" id="auto" onchange="toggleAuto(this)"> Install new copies automatically each night</label>',
  '<script>',
  'function $(id){return document.getElementById(id);}',
  'function setStatus(text){$("status").textContent=text;}',
  'function paint(r){',
  '  if(!r.ok){setStatus(r.message);$("install").disabled=true;return;}',
  '  setStatus(r.message);',
  '  $("install").disabled=!r.changed;',
  '  $("auto").checked=!!r.autoInstall;',
  '}',
  'function check(){',
  '  $("check").disabled=true;$("install").disabled=true;setStatus("Checking GitHub...");',
  '  google.script.run.withSuccessHandler(function(r){$("check").disabled=false;paint(r);})',
  '    .withFailureHandler(function(e){$("check").disabled=false;$("install").disabled=true;setStatus("Error: "+(e&&e.message?e.message:e));})',
  '    .checkForUpdate();',
  '}',
  'function install(){',
  '  $("check").disabled=true;$("install").disabled=true;setStatus("Installing...");',
  '  google.script.run.withSuccessHandler(function(r){',
  '    $("check").disabled=false;',
  '    setStatus(r.message);',
  '    if(r.ok){check();}else{$("install").disabled=false;}',
  '  }).withFailureHandler(function(e){$("check").disabled=false;$("install").disabled=false;setStatus("Error: "+(e&&e.message?e.message:e));})',
  '    .installUpdate();',
  '}',
  'function toggleAuto(el){',
  '  setStatus(el.checked?"Turning on nightly auto-install...":"Turning off nightly auto-install...");',
  '  google.script.run.withSuccessHandler(function(r){',
  '    setStatus(r.message);',
  '    if(!r.ok){el.checked=!el.checked;}',
  '  }).withFailureHandler(function(e){el.checked=!el.checked;setStatus("Error: "+(e&&e.message?e.message:e));})',
  '    .setAutoInstall(el.checked);',
  '}',
  'check();',
  '<\/script>',
  '</body></html>'
].join('\n');

/** Serves the updater page. Deploy with "Execute as: Me" and "Only myself". */
function doGet() {
  return HtmlService.createHtmlOutput(PAGE_HTML)
    .setTitle('HOA Website Updater')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Builds a safe status panel without contacting GitHub. */
function pageStatus() {
  return {
    ok: true,
    scriptId: getProp_('SCRIPT_ID'),
    autoInstall: getProp_('AUTO_INSTALL') === 'true',
    lastInstall: safeJson_(getProp_('LAST_INSTALL'))
  };
}

/** Shows what would change and changes nothing. Safe to run first. */
function checkForUpdate() {
  try {
    const plan = plan_();
    return {
      ok: true,
      changed: plan.changed,
      autoInstall: plan.cfg.autoInstall,
      message: plan.changed
        ? 'GitHub has a newer website numbers script (' + plan.sha + '). Press Install update now.'
        : 'Up to date. The HOA Apps Script project has the newest website numbers script (' + plan.sha + ').'
    };
  } catch (err) {
    return { ok: false, message: errorText_(err) };
  }
}

/** Installs the GitHub copy into the HOA project. Changes only financials-export. */
function installUpdate() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) {
    return { ok: false, message: 'Another update is running. Try again in a minute.' };
  }
  try {
    const plan = plan_();
    if (!plan.changed) {
      return { ok: true, changed: false, message: 'Nothing to install. The HOA Apps Script project already has the newest copy.' };
    }
    const out = [];
    plan.files.forEach(function (f) {
      if (plan.local && f.name === plan.local.name && f.type === plan.local.type) {
        out.push({ name: f.name, type: f.type, source: plan.remote });
      } else {
        if (typeof f.source !== 'string') {
          throw new Error('Apps Script did not return the text of ' + f.name + '. Nothing was installed.');
        }
        out.push({ name: f.name, type: f.type, source: f.source });
      }
    });
    if (!plan.local) {
      out.push({ name: TARGET_NAME, type: 'SERVER_JS', source: plan.remote });
    }
    gapi_('put', '/projects/' + encodeURIComponent(plan.cfg.scriptId) + '/content', { files: out });
    setProp_('LAST_INSTALL', JSON.stringify({
      at: new Date().toISOString(),
      sha: plan.sha
    }));
    return {
      ok: true,
      changed: true,
      message: 'Installed ' + TARGET_PATH + ' (' + plan.sha + '). Code.gs, Index.html, and other files were not changed.'
    };
  } catch (err) {
    return { ok: false, message: errorText_(err) };
  } finally {
    lock.releaseLock();
  }
}

/** Turns the nightly auto-install trigger on or off. */
function setAutoInstall(on) {
  try {
    setProp_('AUTO_INSTALL', on ? 'true' : 'false');
    if (on) {
      ensureNightly_();
    } else {
      removeNightly_();
    }
    return {
      ok: true,
      autoInstall: !!on,
      message: on
        ? 'Nightly auto-install is on. The updater checks GitHub each night and installs a newer copy.'
        : 'Nightly auto-install is off. Use Install update now when you want to update.'
    };
  } catch (err) {
    return { ok: false, message: errorText_(err) };
  }
}

/** Time-driven trigger: installs a newer copy when nightly auto-install is on. */
function nightlyUpdate() {
  const check = checkForUpdate();
  if (!check.ok) {
    console.warn(check.message);
    return check;
  }
  if (!check.changed) {
    console.log(check.message);
    return check;
  }
  const result = installUpdate();
  if (result.ok) {
    console.log(result.message);
  } else {
    console.warn(result.message);
  }
  return result;
}

/* ---------- GitHub and Apps Script API helpers ---------- */

function plan_() {
  const remoteFile = ghRead_(TARGET_PATH);
  if (!remoteFile || typeof remoteFile.content !== 'string') {
    throw new Error('GitHub did not return the text of ' + TARGET_PATH + '.');
  }
  const remote = Utilities.newBlob(
    Utilities.base64Decode(remoteFile.content.replace(/\s/g, ''))
  ).getDataAsString('UTF-8');
  const cfg = cfg_();
  const content = gapi_('get', '/projects/' + encodeURIComponent(cfg.scriptId) + '/content');
  const files = (content && content.files) || [];
  let local = null;
  for (let i = 0; i < files.length; i++) {
    if (files[i].type === 'SERVER_JS' && files[i].name === TARGET_NAME) local = files[i];
  }
  const changed = !local || sourceKey_(local.source) !== sourceKey_(remote);
  return {
    cfg: cfg,
    files: files,
    local: local,
    remote: remote,
    changed: changed,
    sha: String(remoteFile.sha || '').slice(0, 7)
  };
}

function ghRead_(path) {
  const token = getProp_('GITHUB_TOKEN').trim();
  if (!token) {
    throw new Error('Missing script property GITHUB_TOKEN. Add a GitHub token that can read ' + REPO + ' in Project Settings > Script Properties.');
  }
  const url = 'https://api.github.com/repos/' + REPO + '/contents/' + path + '?ref=' + encodeURIComponent(BRANCH);
  const res = UrlFetchApp.fetch(url, {
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    },
    muteHttpExceptions: true
  });
  const code = res.getResponseCode();
  if (code !== 200) {
    throw new Error('GitHub returned HTTP ' + code + ' for ' + path + '. Check that GITHUB_TOKEN can read ' + REPO + '.');
  }
  return JSON.parse(res.getContentText());
}

function gapi_(method, path, body) {
  const options = {
    method: method,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
    muteHttpExceptions: true
  };
  if (body !== undefined) {
    options.contentType = 'application/json';
    options.payload = JSON.stringify(body);
  }
  const res = UrlFetchApp.fetch('https://script.googleapis.com/v1' + path, options);
  const code = res.getResponseCode();
  const text = res.getContentText();
  if (code < 200 || code >= 300) {
    const short = text.slice(0, 300);
    if (/insufficient authentication scopes/i.test(text)) {
      throw new Error('The updater is missing a permission for the Apps Script API. Check that appsscript.json has the script.projects scope, then run checkForUpdate again and allow the new permission. (Google said: ' + short + ')');
    }
    if (/has not been used in project|it is disabled/i.test(text)) {
      throw new Error('The Apps Script API is off for this updater. Turn it on at script.google.com/home/usersettings. If the error names a Google Cloud project, link this updater project to a Cloud project where the Apps Script API is on. (Google said: ' + short + ')');
    }
    if (code === 403 || code === 404) {
      throw new Error('Apps Script said ' + code + '. Check SCRIPT_ID and that your Google account can edit the HOA Apps Script project. (Google said: ' + short + ')');
    }
    throw new Error('Apps Script said ' + code + ': ' + short);
  }
  return JSON.parse(text);
}

/**
 * Trim only what does not change code: a BOM, CRLF line ends, and trailing
 * whitespace. This keeps the updater from seeing an update when the only
 * change is a line ending or a final newline.
 */
function sourceKey_(text) {
  return String(text || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\s+$/, '');
}

function cfg_() {
  const scriptId = getProp_('SCRIPT_ID').trim();
  if (!scriptId) {
    throw new Error('Missing script property SCRIPT_ID. Add the Script ID of the HOA Apps Script project in Project Settings > Script Properties.');
  }
  if (scriptId === ScriptApp.getScriptId()) {
    throw new Error('SCRIPT_ID is this updater project. Set SCRIPT_ID to the Script ID of the HOA sheet Apps Script project that holds financials-export.gs.');
  }
  return { scriptId: scriptId, autoInstall: getProp_('AUTO_INSTALL') === 'true' };
}

function ensureNightly_() {
  const has = ScriptApp.getProjectTriggers().some(function (t) {
    return t.getHandlerFunction() === NIGHTLY_FUNCTION;
  });
  if (!has) {
    ScriptApp.newTrigger(NIGHTLY_FUNCTION).timeBased().everyDays(1).atHour(3).create();
  }
}

function removeNightly_() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === NIGHTLY_FUNCTION) ScriptApp.deleteTrigger(t);
  });
}

function getProp_(name) {
  return PropertiesService.getScriptProperties().getProperty(name) || '';
}

function setProp_(name, value) {
  PropertiesService.getScriptProperties().setProperty(name, String(value));
}

function safeJson_(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (e) {
    return null;
  }
}

function errorText_(err) {
  return String(err && err.message ? err.message : err);
}
