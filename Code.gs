/* ==========================================================================
   Code.gs — 巔峰對決
   --------------------------------------------------------------------------
   Serves the single-file game (Index.html) hosted on GitHub.
   The game is 100% client-side; no Spreadsheet / Auth / Online logic is
   used by the current build.
   ========================================================================== */

const GITHUB_BASE_URL = "https://raw.githubusercontent.com/s2312239-sketch/s2312239game/main/";

/**
 * Fetches a file from the game repo and returns its text content.
 * Returns a red error <div> as a string if the fetch fails, so the caller
 * can still render something meaningful.
 */
function fetchGithubFile(fileName) {
  try {
    const url = GITHUB_BASE_URL + fileName;
    const response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (response.getResponseCode() === 200) {
      return response.getContentText();
    }
    throw new Error(`Failed to load ${fileName} from GitHub (HTTP ${response.getResponseCode()})`);
  } catch (err) {
    return `<div style="color:red; font-family:sans-serif; padding:20px;">
              <h3>GitHub Fetch Error</h3>
              <p>${err.toString()}</p>
            </div>`;
  }
}

/**
 * Web app entry point.
 * Serves Index.html as-is — no Stylesheet include substitution any more,
 * because the current Index.html has all its CSS inlined.
 */
function doGet() {
  const indexHtml = fetchGithubFile('Index.html');
  return HtmlService.createHtmlOutput(indexHtml)
    .setTitle('巔峰對決')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
