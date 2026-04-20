const SPREADSHEET_ID = '1ctcC5tzY61aix8iLmXYHlxmE581MhZVXmxLq46jmvec';
const SHEET_NAME = '工作表1';

function doGet(e) {
  const action = e.parameter.action;
  if (action === 'getRecords') {
    return getRecords();
  }
  return jsonResponse({ error: 'unknown action' });
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.action === 'addRecord') {
    return addRecord(data);
  }
  if (data.action === 'deleteRecord') {
    return deleteRecord(data);
  }
  return jsonResponse({ error: 'unknown action' });
}

function getRecords() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  const records = [];
  for (let i = 1; i < rows.length; i++) {
    if (!rows[i][0]) continue;
    records.push({
      row: i + 1,
      date: rows[i][0],
      duration_minutes: rows[i][1],
      note: rows[i][2],
      created_at: rows[i][3]
    });
  }
  return jsonResponse({ records });
}

function addRecord(data) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  const now = new Date();
  const createdAt = Utilities.formatDate(now, 'Asia/Taipei', 'yyyy-MM-dd HH:mm:ss');
  sheet.appendRow([data.date, data.duration_minutes, data.note, createdAt]);
  return jsonResponse({ success: true });
}

function deleteRecord(data) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  sheet.deleteRow(data.row);
  return jsonResponse({ success: true });
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
