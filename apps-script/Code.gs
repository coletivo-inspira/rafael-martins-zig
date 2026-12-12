/**
 * Recebe os leads da landing page, grava na planilha e avisa por e-mail.
 * Como instalar: veja a seção "Formulário -> Google Planilhas" no README.md
 */
const EMAIL_AVISO = 'rafael.dias@zig.fun'; // quem recebe o aviso de novo lead
const ABA = 'Leads';

const COLUNAS = ['data', 'nome', 'email', 'telefone', 'interesse', 'cidade', 'uf', 'idioma',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'referrer', 'landing', 'status'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const sheet = getSheet_();
    const linha = COLUNAS.map(function (c) {
      if (c === 'data') return new Date();
      if (c === 'status') return 'Novo';
      return limpar_(p[c]);
    });
    sheet.appendRow(linha);

    if (EMAIL_AVISO && EMAIL_AVISO.indexOf('@') > 0) {
      const tel = String(p.telefone || '').replace(/\D/g, '');
      MailApp.sendEmail({
        to: EMAIL_AVISO,
        subject: 'Novo lead Zig: ' + (p.nome || '') + ' (' + (p.cidade || '') + '/' + (p.uf || '') + ')',
        htmlBody:
          '<h2>Novo produtor interessado</h2>' +
          '<p><b>Nome:</b> ' + limpar_(p.nome) + '<br>' +
          '<b>E-mail:</b> ' + limpar_(p.email) + '<br>' +
          '<b>Telefone:</b> ' + limpar_(p.telefone) + ' — <a href="https://wa.me/55' + tel + '">abrir WhatsApp</a><br>' +
          '<b>Interesse:</b> ' + limpar_(p.interesse) + '<br>' +
          '<b>Cidade:</b> ' + limpar_(p.cidade) + '/' + limpar_(p.uf) + '<br>' +
          '<b>Origem:</b> ' + limpar_(p.utm_source || p.referrer) + ' ' + limpar_(p.utm_campaign) + '</p>',
      });
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, erro: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) {
    sh = ss.insertSheet(ABA);
    sh.appendRow(COLUNAS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold');
  }
  return sh;
}

// Evita que um texto começando com = + - @ vire fórmula na planilha
function limpar_(v) {
  const s = String(v == null ? '' : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
