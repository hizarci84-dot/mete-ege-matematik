/**
 * =========================================================================
 * METE VE EGE TEST PROGRAMI: GOOGLE DRIVE ARŞİVİ & SAAT 16:00 OTOMATİK WHATSAPP
 * Öğretmen: Müfit Hoca
 * =========================================================================
 */

// =========================================================================
// MÜFİT HOCA'NIN TAMAMEN HAZIRLANMIŞ GREEN-API AYARLARI
// =========================================================================

var ROOT_FOLDER_NAME      = "mete-ege yapılamayan sorular";
var GREEN_API_HOST        = "https://7107.api.greenapi.com";
var GREEN_API_INSTANCE_ID = "7107639595";
var GREEN_API_TOKEN       = "41919f0f1ff94b00a0daf0b5a20028811dba6ffbe274471bbd";
var WHATSAPP_GRUP_ADI     = "MÜFİT HOCA İLE MATEMATİK";
var WHATSAPP_GRUP_ID      = "120363414194493647@g.us"; 

// Canlı Sunucu Adresiniz:
var APP_SERVER_URL        = "https://mete-ege-matematik.onrender.com";

// WhatsApp bağlantısı koparsa uyarı e-postası gönderilecek öğretmen adresi:
var TEACHER_ALERT_EMAIL   = "hizarci84@gmail.com";
// =========================================================================

/**
 * ⏰ BU FONKSİYONU 1 KERE ÇALIŞTIRIN:
 * Her gün saat 16:00'da Google Bulutunda otomatik çalışan tetikleyiciyi kurar.
 */
function otomatik1600TetikleyiciKur() {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "sendDaily1600WhatsApp") {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }

  ScriptApp.newTrigger("sendDaily1600WhatsApp")
    .timeBased()
    .everyDays(1)
    .atHour(16)
    .create();

  Logger.log("🎉 TEBRİKLER HOCAM! 'MÜFİT HOCA İLE MATEMATİK' Grubu İçin Saat 16:00 Tetikleyicisi Kuruldu.");
}

/**
 * ⏰ BU FONKSİYONU 1 KERE ÇALIŞTIRIN:
 * Her Cuma akşamı saat 21:00'da Google Bulutunda otomatik çalışan haftalık karne tetikleyicisini kurar.
 */
function otomatikCuma2100TetikleyiciKur() {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "sendWeeklyFriday2100Report") {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }

  ScriptApp.newTrigger("sendWeeklyFriday2100Report")
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.FRIDAY)
    .atHour(21)
    .create();

  Logger.log("🎉 TEBRİKLER HOCAM! Her Cuma Saat 21:00 Haftalık Rapor Tetikleyicisi Kuruldu.");
}

/**
 * ⏰ BU FONKSİYONU 1 KERE ÇALIŞTIRIN:
 * Her gün saat 15:00'da Google Bulutunda dünkü ödevlerin veri girişini denetleyen tetikleyiciyi kurar.
 * Öğrenciler dünkü ödevlerini saat 15:00'a kadar girmemişlerse ilgili velilere ve öğretmene uyarı e-postası gönderilir.
 */
function otomatik1500OdevHatirlaticiKur() {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "sendDaily1500MissingHomeworkCheck") {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }

  ScriptApp.newTrigger("sendDaily1500MissingHomeworkCheck")
    .timeBased()
    .everyDays(1)
    .atHour(15)
    .create();

  Logger.log("🎉 TEBRİKLER HOCAM! Her Gün Saat 15:00 Ödev Kontrolü ve Hatırlatıcı Tetikleyicisi Kuruldu.");
}

/**
 * 🚀 TÜM OTOMATİK ZAMANLAYICILARI TEK TIKLA KURAR:
 * 1. Saat 15:00: Ödev Veri Girişi Kontrolü & Hatırlatma E-postası
 * 2. Saat 16:00: Günlük WhatsApp Görev Duyurusu
 * 3. Cuma Saat 21:00: Haftalık Karne Dağıtımı E-postası
 */
function tumOtomatikTetikleyicileriKur() {
  otomatik1500OdevHatirlaticiKur();
  otomatik1600TetikleyiciKur();
  otomatikCuma2100TetikleyiciKur();
  Logger.log("🌟 TÜM SİSTEM ZAMANLAYICILARI BAŞARIYLA AKTİF EDİLDİ!");
}

/**
 * 🔓 TÜM SORU FOTOĞRAFLARINI HERKESE AÇIK (LİNKİ OLAN GÖRÜR) YAPAR:
 * Google Drive'daki 'mete-ege yapılamayan sorular' klasörünü ve içindeki
 * tüm soru fotoğraflarını 'Bağlantıya sahip olan herkes görüntüleyebilir' yapar.
 * Böylece web sitesinde ve e-postalarda görseller şifresiz/sorunsuz açılır.
 */
function fotograflariHerkeseAcikYap() {
  try {
    var rootFolder = getOrCreateFolder(DriveApp.getRootFolder(), ROOT_FOLDER_NAME);
    rootFolder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    var subFolders = rootFolder.getFolders();
    while (subFolders.hasNext()) {
      var sf = subFolders.next();
      sf.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      var subFiles = sf.getFiles();
      while (subFiles.hasNext()) {
        try {
          subFiles.next().setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        } catch (_) {}
      }
    }

    var rootFiles = rootFolder.getFiles();
    while (rootFiles.hasNext()) {
      try {
        rootFiles.next().setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (_) {}
    }

    Logger.log("🎉 TEBRİKLER! Tüm soru fotoğrafları herkese açık (görüntülenebilir) yapıldı.");
    return { status: "success", message: "Tüm soru fotoğrafları erişime açıldı" };
  } catch (err) {
    Logger.log("Hata: " + err.toString());
    return { status: "error", error: err.toString() };
  }
}

/**
 * Cuma Saat 21:00 Tetikleyicisi tarafından çağrılır:
 * Canlı sunucuya (Render) istek atarak haftalık raporu derletir ve e-postaları postalar.
 */
function sendWeeklyFriday2100Report() {
  try {
    Logger.log("⏰ Cuma 21:00 Haftalık Rapor Tetiklendi...");
    var fetchUrl = APP_SERVER_URL + "/api/email/send-weekly";
    var resp = UrlFetchApp.fetch(fetchUrl, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({ source: "google_apps_script_cron" }),
      muteHttpExceptions: true
    });
    Logger.log("Rapor İletim Yanıtı: " + resp.getContentText());
    return JSON.parse(resp.getContentText());
  } catch (err) {
    Logger.log("❌ Cuma Raporu Gönderim Hatası: " + err.toString());
    return { status: "error", error: err.toString() };
  }
}

/**
 * 🧪 Cuma Raporunu Şimdi Test Et:
 * Saat 21:00'ı veya Cuma gününü beklemeden hemen haftalık rapor mailini tetikler.
 */
function testCumaRaporuGonder() {
  var res = sendWeeklyFriday2100Report();
  Logger.log("Test Sonucu: " + JSON.stringify(res));
}

/**
 * Saat 15:00 Tetikleyicisi tarafından çağrılır:
 * Canlı sunucuya (Render) istek atarak dünkü ödev veri girişlerini denetler ve eksik varsa e-posta postalar.
 */
function sendDaily1500MissingHomeworkCheck() {
  try {
    Logger.log("⏰ Saat 15:00 Ödev Kontrolü Tetiklendi...");
    var fetchUrl = APP_SERVER_URL + "/api/email/check-missing-assignments";
    var resp = UrlFetchApp.fetch(fetchUrl, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({ source: "google_apps_script_cron" }),
      muteHttpExceptions: true
    });
    Logger.log("Ödev Kontrol Yanıtı: " + resp.getContentText());
    return JSON.parse(resp.getContentText());
  } catch (err) {
    Logger.log("❌ Ödev Kontrol Hatası: " + err.toString());
    return { status: "error", error: err.toString() };
  }
}

/**
 * 🧪 Saat 15:00 Ödev Kontrolünü Şimdi Test Et:
 * Saat 15:00'ı beklemeden dünkü ödevlerin durumunu kontrol edip eksik ödev varsa anında uyarı maili postalar.
 */
function testOdevKontroluGonder() {
  var res = sendDaily1500MissingHomeworkCheck();
  Logger.log("Ödev Kontrol Test Sonucu: " + JSON.stringify(res));
}

/**
 * 🧪 HEMEN ŞİMDİ TEST ET:
 * Saat 16:00'ı beklemeden gruba hemen bugünün test ödevini atmak için bu fonksiyonu çalıştırın.
 */
function testWhatsAppGonder() {
  var res = sendDaily1600WhatsApp();
  Logger.log("Test Sonucu: " + JSON.stringify(res));
}

function escapeHtmlForAlert(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * WhatsApp oturumu düştüğünde veya gönderim başarısız olduğunda Müfit Hoca'ya anında uyarı e-postası gönderir.
 */
function sendWhatsAppDisconnectAlertEmail(todayStr, reason, messageText) {
  try {
    var subject = "⚠️ [ACİL] WhatsApp Ödev Bildirimi Gönderilemedi — Bağlantı Koptu (" + todayStr + ")";
    var safeReason = escapeHtmlForAlert(reason);
    var safeMsg = escapeHtmlForAlert(messageText);

    var htmlBody =
      '<div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #fecaca; border-radius: 12px; overflow: hidden;">' +
        '<div style="background: #dc2626; color: #ffffff; padding: 18px 22px;">' +
          '<h2 style="margin: 0; font-size: 18px;">⚠️ WhatsApp Bağlantısı Koptu — Ödev Gidemedi</h2>' +
          '<p style="margin: 6px 0 0 0; font-size: 13px; opacity: 0.92;">Tarih: ' + escapeHtmlForAlert(todayStr) + ' • Saat 16:00 Otomatik Gönderim</p>' +
        '</div>' +
        '<div style="padding: 20px 22px; color: #1e293b; font-size: 14px; line-height: 1.6;">' +
          '<p style="margin-top: 0;">Hocam, bugünün <strong>saat 16:00</strong> WhatsApp ödev bildirimi <strong>' + escapeHtmlForAlert(WHATSAPP_GRUP_ADI) + '</strong> grubuna gönderilemedi.</p>' +
          '<div style="background: #fef2f2; border-left: 4px solid #dc2626; padding: 12px 14px; border-radius: 6px; margin: 14px 0;">' +
            '<strong>Teknik Hata / Durum:</strong><br/>' +
            '<code style="font-size: 12px; color: #991b1b;">' + safeReason + '</code>' +
          '</div>' +
          '<p><strong>30 Saniyede Yeniden Bağlamak İçin:</strong></p>' +
          '<ol style="padding-left: 20px; margin: 8px 0 16px 0;">' +
            '<li><a href="https://console.green-api.com" style="color: #2563eb; font-weight: bold;">console.green-api.com</a> adresine girin ve <strong>' + escapeHtmlForAlert(GREEN_API_INSTANCE_ID) + '</strong> numaralı örneğe tıklayın.</li>' +
            '<li>Telefonunuzdan <strong>WhatsApp → Bağlı Cihazlar → Cihaz Bağla</strong> diyerek QR kodu okutun.</li>' +
          '</ol>' +
          '<div style="margin: 18px 0; text-align: center;">' +
            '<a href="https://console.green-api.com" style="display: inline-block; background: #16a34a; color: #ffffff; text-decoration: none; padding: 11px 22px; border-radius: 8px; font-weight: bold; font-size: 14px;">🔗 Green-API Panelini Aç (QR Bağla)</a>' +
          '</div>' +
          '<hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />' +
          '<p style="margin-bottom: 8px;"><strong>📋 Hemen Kopyalayıp Gruba Atabileceğiniz Bugünkü Ödev Metni:</strong></p>' +
          '<pre style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px; white-space: pre-wrap; font-family: Arial, sans-serif; font-size: 13px; color: #0f172a; line-height: 1.5;">' + safeMsg + '</pre>' +
        '</div>' +
      '</div>';

    var textBody =
      "⚠️ ACİL: Saat 16:00 WhatsApp Ödev Bildirimi Gönderilemedi (" + todayStr + ")\n\n" +
      "Sebep: " + reason + "\n\n" +
      "Çözüm: https://console.green-api.com adresinden " + GREEN_API_INSTANCE_ID + " numaralı instance için WhatsApp QR kodunu tekrar okutunuz.\n\n" +
      "--- BUGÜNKÜ ÖDEV METNİ (Kopyalayıp gruba atabilirsiniz) ---\n\n" +
      messageText;

    MailApp.sendEmail({
      to: TEACHER_ALERT_EMAIL,
      subject: subject,
      htmlBody: htmlBody,
      body: textBody
    });

    Logger.log("📧 WhatsApp kopma uyarısı e-posta olarak gönderildi: " + TEACHER_ALERT_EMAIL);
    return true;
  } catch (mailErr) {
    Logger.log("❌ Uyarı e-postası gönderilirken hata oluştu: " + mailErr.toString());
    return false;
  }
}

function sendDaily1600WhatsApp() {
  var todayStr = Utilities.formatDate(new Date(), "GMT+3", "yyyy-MM-dd");
  var messageText = getDailyMessageText(todayStr);

  try {
    Logger.log("⏰ Saat 16:00 WhatsApp Gönderimi Başladı: " + todayStr);

    // 1. Önce Green-API oturum durumunu kontrol et
    var stateUrl = GREEN_API_HOST + "/waInstance" + GREEN_API_INSTANCE_ID + "/getStateInstance/" + GREEN_API_TOKEN;
    var stateResp = UrlFetchApp.fetch(stateUrl, {
      method: "get",
      muteHttpExceptions: true
    });
    var stateCode = stateResp.getResponseCode();
    var stateBody = stateResp.getContentText();
    var stateParsed = null;
    try {
      stateParsed = JSON.parse(stateBody);
    } catch (_) {}

    if (stateCode < 200 || stateCode >= 300 || !stateParsed || stateParsed.stateInstance !== "authorized") {
      var disconnectReason = "WhatsApp oturumu kapalı / yetkisiz (HTTP " + stateCode + ", Durum: " + (stateParsed && stateParsed.stateInstance ? stateParsed.stateInstance : stateBody) + ")";
      Logger.log("⚠️ " + disconnectReason);
      var alerted = sendWhatsAppDisconnectAlertEmail(todayStr, disconnectReason, messageText);
      return {
        status: "error",
        error: disconnectReason,
        alertEmailSent: alerted,
        date: todayStr
      };
    }

    // 2. Oturum aktifse mesajı gruba gönder
    var greenUrl = GREEN_API_HOST + "/waInstance" + GREEN_API_INSTANCE_ID + "/sendMessage/" + GREEN_API_TOKEN;
    var greenPayload = {
      chatId: WHATSAPP_GRUP_ID,
      message: messageText
    };

    var greenResp = UrlFetchApp.fetch(greenUrl, {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify(greenPayload),
      muteHttpExceptions: true
    });

    var httpCode = greenResp.getResponseCode();
    var resultText = greenResp.getContentText();
    var resultParsed = null;
    try {
      resultParsed = JSON.parse(resultText);
    } catch (_) {}

    if (httpCode < 200 || httpCode >= 300 || !resultParsed || !resultParsed.idMessage) {
      var sendFailReason = "Green-API sendMessage başarısız (HTTP " + httpCode + "): " + resultText;
      Logger.log("❌ " + sendFailReason);
      var alertSent = sendWhatsAppDisconnectAlertEmail(todayStr, sendFailReason, messageText);
      return {
        status: "error",
        error: sendFailReason,
        alertEmailSent: alertSent,
        targetChatId: WHATSAPP_GRUP_ID,
        date: todayStr
      };
    }

    Logger.log("✅ Green-API Yanıtı: " + resultText);
    return { status: "success", response: resultText, idMessage: resultParsed.idMessage, targetChatId: WHATSAPP_GRUP_ID, date: todayStr };

  } catch (err) {
    Logger.log("❌ WhatsApp Gönderim Hatası: " + err.toString());
    var errAlertSent = sendWhatsAppDisconnectAlertEmail(todayStr, "Beklenmeyen betik hatası: " + err.toString(), messageText);
    return { status: "error", error: err.toString(), alertEmailSent: errAlertSent, date: todayStr };
  }
}

/**
 * Günün tarihine göre 237 günlük müfredattan Mete ve Ege'nin testlerini hazırlar
 */
function getDailyMessageText(dateStr) {
  var dInfo = GUNLUK_PROGRAM_LISTESI[dateStr];
  if (!dInfo) {
    // Takvim dışı günler için varsayılan mesaj
    return "📅 *GÜNLÜK ÇALIŞMA BİLDİRİMİ (Saat 16:00)*\n" +
           "🗓 *Tarih:* " + dateStr + "\n" +
           "👨‍🏫 *Öğretmen:* Müfit Hoca\n" +
           "━━━━━━━━━━━━━━━━━━━━━\n\n" +
           "Bugün için planlanmış resmi ödev testi bulunmamaktadır. Konu eksiklerinizi ve çözemediğiniz soruları tekrar edebilirsiniz.\n\n" +
           "🚀 İyi çalışmalar gençler!";
  }

  var isWeekend = dInfo.isWeekend;
  var dayNum = dInfo.day;
  var tests = dInfo.tests;

  var msg = "📅 *GÜNLÜK ÖDEV VE ÇALIŞMA BİLDİRİMİ (Saat 16:00)*\n" +
            "🗓 *Tarih:* " + dateStr + " (" + (isWeekend ? "Hafta Sonu • 2 Test" : "Hafta İçi • 1 Test") + ")\n" +
            "📌 *İlerleme:* Gün " + dayNum + " / 237\n" +
            "👨‍🏫 *Öğretmen:* Müfit Hoca\n" +
            "━━━━━━━━━━━━━━━━━━━━━\n\n" +
            "👨‍🎓🧑‍🎓 *METE VE EGE'NİN BUGÜNKÜ TEST GÖREVİ:*\n";

  for (var i = 0; i < tests.length; i++) {
    var t = tests[i];
    var slot = isWeekend ? (i === 0 ? "1. Test (Öğlen Öncesi)" : "2. Test (Öğleden Sonra)") : "Günün Testi";
    msg += "🔹 *" + slot + "*\n" +
           "   📚 Kitap: " + t.book + "\n" +
           "   📂 Konu: " + t.topic + "\n" +
           "   📝 Test: " + t.test + (t.pages ? " • Sayfa " + t.pages : "") + "\n" +
           "   ❓ Soru Sayısı: " + t.q + " Soru\n\n";
  }

  msg += "━━━━━━━━━━━━━━━━━━━━━\n" +
         "📸 *ÖNEMLİ KURAL & HATIRLATMA:*\n" +
         "• Testleri mutlaka süre tutarak ve dikkatinizi dağıtmadan çözünüz.\n" +
         "• Çözemediğiniz veya takıldığınız soruların fotoğrafını sisteme yükleyiniz (Sorular anında Müfit Hoca'nın Google Drive arşivine aktarılır).\n" +
         "• Test sonuçlarınızı çözdükten hemen sonra sisteme giriniz.\n\n" +
         "🚀 Başarılar Mete & Ege, iyi çalışmalar!";

  return msg;
}

// =========================================================================
// 2. GOOGLE DRIVE SORU FOTOĞRAFLARI ARŞİVİ (METE-EGE YAPILAMAYAN SORULAR)
// =========================================================================

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "ok",
    message: "Müfit Hoca Google Drive & WhatsApp Otomasyonu Aktif!",
    group: WHATSAPP_GRUP_ADI,
    folder: ROOT_FOLDER_NAME
  })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "Veri yok" })).setMimeType(ContentService.MimeType.JSON);
    }

    var data = JSON.parse(e.postData.contents);

    if (data.action === "ping") {
      return ContentService.createTextOutput(JSON.stringify({ status: "ok", message: "Bağlantı başarılı!" })).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === "upload_photo") {
      var studentName = data.studentName || "Öğrenci";
      var dateStr = data.date || Utilities.formatDate(new Date(), "GMT+3", "yyyy-MM-dd");
      var subject = data.subject || "Matematik";
      var testTitle = data.testTitle || "Test";
      var questionNo = data.questionNo || "Soru";
      var note = data.note || "";
      var imageBase64 = data.imageBase64 || "";

      var cleanBase64 = imageBase64;
      var mimeType = "image/jpeg";
      if (cleanBase64.indexOf("data:") === 0) {
        var parts = cleanBase64.split(",");
        cleanBase64 = parts[1];
        if (parts[0].indexOf("image/png") !== -1) mimeType = "image/png";
      }

      var decodedBytes = Utilities.base64Decode(cleanBase64);
      var safeStudent = String(studentName).replace(/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ_-]/g, "_");
      var safeSubject = String(subject).replace(/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ_-]/g, "_");
      var safeTest = String(testTitle).replace(/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ_-]/g, "_");
      var safeQuestion = String(questionNo).replace(/[^a-zA-Z0-9çğıöşüÇĞİÖŞÜ_-]/g, "_");
      var fileName = safeStudent + "_" + safeSubject + "_" + safeTest + "_" + safeQuestion + "_" + new Date().getTime() + ".jpg";

      var blob = Utilities.newBlob(decodedBytes, mimeType, fileName);

      // Ana Klasör ("mete-ege yapılamayan sorular")
      var rootFolder = getOrCreateFolder(DriveApp.getRootFolder(), ROOT_FOLDER_NAME);
      // Günün Klasörü (Örn: "2026-10-05")
      var dateFolder = getOrCreateFolder(rootFolder, dateStr);

      var file = dateFolder.createFile(blob);
      file.setDescription("Öğrenci: " + studentName + "\nDers: " + subject + "\nSoru: " + questionNo + (note ? "\nNot: " + note : ""));
      try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (_) {}

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        fileId: file.getId(),
        fileUrl: file.getUrl(),
        downloadUrl: file.getDownloadUrl(),
        folderPath: ROOT_FOLDER_NAME + "/" + dateStr
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === "trigger_whatsapp") {
      var res = sendDaily1600WhatsApp();
      return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === "save_db") {
      var rootFolder = getOrCreateFolder(DriveApp.getRootFolder(), ROOT_FOLDER_NAME);
      var files = rootFolder.getFilesByName("mete_ege_database.json");
      var dbFile;
      var dbContent = JSON.stringify(data.payload || data.db || {});
      if (files.hasNext()) {
        dbFile = files.next();
        dbFile.setContent(dbContent);
      } else {
        dbFile = rootFolder.createFile("mete_ege_database.json", dbContent, "application/json");
      }
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Veritabanı Google Drive'a başarıyla yedeklendi",
        fileId: dbFile.getId(),
        fileUrl: dbFile.getUrl()
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === "get_db") {
      var rootFolder = getOrCreateFolder(DriveApp.getRootFolder(), ROOT_FOLDER_NAME);
      var files = rootFolder.getFilesByName("mete_ege_database.json");
      if (files.hasNext()) {
        var dbFile = files.next();
        var content = dbFile.getBlob().getDataAsString();
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          payload: JSON.parse(content)
        })).setMimeType(ContentService.MimeType.JSON);
      } else {
        return ContentService.createTextOutput(JSON.stringify({
          status: "not_found",
          message: "Henüz kayıtlı veritabanı bulunamadı"
        })).setMimeType(ContentService.MimeType.JSON);
      }
    }

    if (data.action === "send_email" || data.action === "send_daily_email" || data.action === "send_weekly_email" || data.action === "test_email") {
      var recipients = data.to || data.recipients || "";
      var subject = data.subject || "Mete & Ege Matematik Bildirimi";
      var htmlBody = data.htmlBody || data.bodyHtml || "";
      var textBody = data.textBody || data.bodyText || "Mete & Ege Matematik bilgilendirme mesajıdır.";

      if (!recipients) {
        return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "Alıcı e-posta adresi (to/recipients) bulunamadı." })).setMimeType(ContentService.MimeType.JSON);
      }

      // MailApp.sendEmail natively supports comma-separated list of email addresses
      MailApp.sendEmail({
        to: recipients,
        subject: subject,
        htmlBody: htmlBody,
        body: textBody
      });

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "E-posta başarıyla gönderildi: " + recipients,
        recipients: recipients,
        subject: subject,
        sentAt: Utilities.formatDate(new Date(), "GMT+3", "yyyy-MM-dd HH:mm:ss")
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === "make_photos_public") {
      var res = fotograflariHerkeseAcikYap();
      return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === "get_photo_base64") {
      try {
        var file = DriveApp.getFileById(data.fileId);
        var bytes = file.getBlob().getBytes();
        var b64 = Utilities.base64Encode(bytes);
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          base64: "data:" + file.getBlob().getContentType() + ";base64," + b64
        })).setMimeType(ContentService.MimeType.JSON);
      } catch (err) {
        return ContentService.createTextOutput(JSON.stringify({ status: "error", error: err.toString() })).setMimeType(ContentService.MimeType.JSON);
      }
    }

    if (data.action === "setup_all_triggers") {
      tumOtomatikTetikleyicileriKur();
      var triggers = ScriptApp.getProjectTriggers();
      var trigInfo = triggers.map(function(t) { return t.getHandlerFunction(); });
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Tüm otomatik zamanlayıcılar başarıyla kuruldu!",
        installedTriggers: trigInfo
      })).setMimeType(ContentService.MimeType.JSON);
    }

    if (data.action === "list_triggers") {
      var triggers = ScriptApp.getProjectTriggers();
      var trigInfo = triggers.map(function(t) { return t.getHandlerFunction(); });
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        installedTriggers: trigInfo
      })).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "Bilinmeyen eylem" })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function getOrCreateFolder(parent, folderName) {
  var folders = parent.getFoldersByName(folderName);
  if (folders.hasNext()) return folders.next();
  return parent.createFolder(folderName);
}

// =========================================================================
// 3. 237 GÜNLÜK TÜM MÜFREDAT VE ÖDEV LİSTESİ (2026-10-05 -> 2027-05-29)
// =========================================================================
var GUNLUK_PROGRAM_LISTESI = {"2026-10-05": {"day": 1, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Sayılar (Öğreniyorum 1)", "pages": "7-8", "q": 12}]}, "2026-10-06": {"day": 2, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "1. Tema Temel Kabul Soruları (Hazırbulunuşluk) (Temel Kabul)", "pages": "6-7", "q": 12}]}, "2026-10-07": {"day": 3, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Sayılarda Dört İşlem - 1 (Öğreniyorum 2)", "pages": "9-10", "q": 12}]}, "2026-10-08": {"day": 4, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 1 (Test 1)", "pages": "8-9", "q": 12}]}, "2026-10-09": {"day": 5, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Sayılarda Dört İşlem - 2 (Öğreniyorum 3)", "pages": "11-12", "q": 12}]}, "2026-10-10": {"day": 6, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 2 (Test 2)", "pages": "9-10", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 3 (Test 3)", "pages": "10-11", "q": 12}]}, "2026-10-11": {"day": 7, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 4 (Test 4)", "pages": "11-12", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 5 (Test 5)", "pages": "12-13", "q": 12}]}, "2026-10-12": {"day": 8, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 6 (Test 6)", "pages": "13-14", "q": 12}]}, "2026-10-13": {"day": 9, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 7 (Test 7)", "pages": "14-15", "q": 12}]}, "2026-10-14": {"day": 10, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 8 (Test 8)", "pages": "15-16", "q": 12}]}, "2026-10-15": {"day": 11, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 9 (Test 9)", "pages": "16-17", "q": 12}]}, "2026-10-16": {"day": 12, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.1 Gerçek Sayıların Üslü Gösterimi ve İşlemler", "test": "Üslü Gösterim Test 10 (Test 10)", "pages": "17-18", "q": 12}]}, "2026-10-17": {"day": 13, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Sayılar (Öğreniyorum 4)", "pages": "13-14", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 11 (Test 11)", "pages": "21-22", "q": 12}]}, "2026-10-18": {"day": 14, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Sayılarda İşlemler - 1 (Öğreniyorum 5)", "pages": "15-16", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 12 (Test 12)", "pages": "22-23", "q": 12}]}, "2026-10-19": {"day": 15, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Sayılarda İşlemler - 2 (Öğreniyorum 6)", "pages": "17-18", "q": 12}]}, "2026-10-20": {"day": 16, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 13 (Test 13)", "pages": "23-24", "q": 12}]}, "2026-10-21": {"day": 17, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "İç İçe Kökler ve Köklü Sayılarda Sıralama (Öğreniyorum 7)", "pages": "19-20", "q": 12}]}, "2026-10-22": {"day": 18, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 14 (Test 14)", "pages": "24-25", "q": 12}]}, "2026-10-23": {"day": 19, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Üslü ve Köklü Sayılar - Test 1 (Pekiştiriyorum 1)", "pages": "21-22", "q": 12}]}, "2026-10-24": {"day": 20, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 15 (Test 15)", "pages": "25-26", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Üslü ve Köklü Sayılar - Test 2 (Pekiştiriyorum 2)", "pages": "23-24", "q": 12}]}, "2026-10-25": {"day": 21, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 16 (Test 16)", "pages": "26-27", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 17 (Test 17)", "pages": "27-28", "q": 12}]}, "2026-10-26": {"day": 22, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 18 (Test 18)", "pages": "28-29", "q": 12}]}, "2026-10-27": {"day": 23, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.2 Gerçek Sayıların Köklü Gösterimi ve İşlemler", "test": "Köklü Gösterim Test 19 (Test 19)", "pages": "29-30", "q": 12}]}, "2026-10-28": {"day": 24, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Kümelerde Temel Kavramlar (Öğreniyorum 8)", "pages": "26-27", "q": 12}]}, "2026-10-29": {"day": 25, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Gerçek Sayılarda Küme Test 1 (Test 20)", "pages": "34-35", "q": 12}]}, "2026-10-30": {"day": 26, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Kümelerde İşlemler (Öğreniyorum 9)", "pages": "28-29", "q": 12}]}, "2026-10-31": {"day": 27, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Gerçek Sayılarda Küme Test 2 (Test 21)", "pages": "35-36", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Gerçek Sayı Aralıkları (Öğreniyorum 10)", "pages": "30-31", "q": 12}]}, "2026-11-01": {"day": 28, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Gerçek Sayılarda Küme Test 3 (Test 22)", "pages": "36-37", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Aralıkların Mutlak Değer Gösterimi (Öğreniyorum 11)", "pages": "32-33", "q": 12}]}, "2026-11-02": {"day": 29, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Sayı Aralıkları Test 1 (Test 23)", "pages": "38-39", "q": 12}]}, "2026-11-03": {"day": 30, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Aralıklarda İşlemler - Test 1 (Pekiştiriyorum 3)", "pages": "34-35", "q": 12}]}, "2026-11-04": {"day": 31, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Sayı Aralıkları Test 2 (Test 24)", "pages": "39-40", "q": 12}]}, "2026-11-05": {"day": 32, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.3 Gerçek Sayı Aralıkları ve Kümeler", "test": "Aralıklarda İşlemler - Test 2 (Pekiştiriyorum 4)", "pages": "36-37", "q": 12}]}, "2026-11-06": {"day": 33, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sıralı Olma ve Sayı Belirleme (Öğreniyorum 12)", "pages": "39-40", "q": 12}]}, "2026-11-07": {"day": 34, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Mutlak Değerli Aralıklar Test 1 (Test 25)", "pages": "40-41", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Kapalılık Özelliği ve İspat Yöntemleri (Öğreniyorum 13)", "pages": "41-42", "q": 12}]}, "2026-11-08": {"day": 35, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Mutlak Değerli Aralıklar Test 2 (Test 26)", "pages": "41-42", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayılarda Sıralama Özellikleri - 1 (Öğreniyorum 14)", "pages": "43-44", "q": 12}]}, "2026-11-09": {"day": 36, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Mutlak Değerli Aralıklar Test 3 (Test 27)", "pages": "42-43", "q": 12}]}, "2026-11-10": {"day": 37, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayılarda Sıralama Özellikleri - 2 (Öğreniyorum 15)", "pages": "45-46", "q": 12}]}, "2026-11-11": {"day": 38, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Mutlak Değerli Aralıklar Test 4 (Test 28)", "pages": "43-44", "q": 12}]}, "2026-11-12": {"day": 39, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayılarda Sıralama Özellikleri - 3 (Öğreniyorum 16)", "pages": "47-48", "q": 12}]}, "2026-11-13": {"day": 40, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Mutlak Değerli Aralıklar Test 5 (Test 29)", "pages": "44-45", "q": 12}]}, "2026-11-14": {"day": 41, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayılarda Sıralama - Test 1 (Pekiştiriyorum 5)", "pages": "49-50", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayı Kümelerinde Sıralama Test 1 (Test 30)", "pages": "48-49", "q": 12}]}, "2026-11-15": {"day": 42, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayılarda Sıralama - Test 2 (Pekiştiriyorum 6)", "pages": "51-52", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayı Kümelerinde Sıralama Test 2 (Test 31)", "pages": "49-50", "q": 12}]}, "2026-11-16": {"day": 43, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayı Kümelerinde Sıralama Test 3 (Test 32)", "pages": "50-51", "q": 12}]}, "2026-11-17": {"day": 44, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.4 Sayı Kümelerinde Sıralama ve Özellikler", "test": "Sayı Kümelerinde Sıralama Test 4 (Test 33)", "pages": "51-52", "q": 12}]}, "2026-11-18": {"day": 45, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Önerme Kavramı (Öğreniyorum 17)", "pages": "54-55", "q": 12}]}, "2026-11-19": {"day": 46, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Önerme (Mantık) Test 1 (Test 34)", "pages": "54-55", "q": 12}]}, "2026-11-20": {"day": 47, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Önermelerin Sembolik Dille İfadesi (Öğreniyorum 18)", "pages": "56-57", "q": 12}]}, "2026-11-21": {"day": 48, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Önerme (Mantık) Test 2 (Test 35)", "pages": "55-56", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Sayı Kümelerinin İşlem Özellikleri (Öğreniyorum 19)", "pages": "58-59", "q": 12}]}, "2026-11-22": {"day": 49, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "İşlem Öncelikleri Test 1 (Test 36)", "pages": "56-57", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Tam Kare Özdeşlikleri - 1 (Öğreniyorum 20)", "pages": "60-61", "q": 12}]}, "2026-11-23": {"day": 50, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "İşlem Öncelikleri Test 2 (Test 37)", "pages": "57-58", "q": 12}]}, "2026-11-24": {"day": 51, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Tam Kare Özdeşlikleri - 2 (Öğreniyorum 21)", "pages": "62-63", "q": 12}]}, "2026-11-25": {"day": 52, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Özdeşlikler Test 1 (Test 38)", "pages": "58-59", "q": 12}]}, "2026-11-26": {"day": 53, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "İki Kare Farkı Özdeşliği (Öğreniyorum 22)", "pages": "64-65", "q": 12}]}, "2026-11-27": {"day": 54, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Özdeşlikler Test 2 (Test 39)", "pages": "59-60", "q": 12}]}, "2026-11-28": {"day": 55, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Özdeşlikler ve Önerme - Test 1 (Pekiştiriyorum 7)", "pages": "66-67", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Üslü Denklemler ve İç İçe Kökler Test 1 (Test 40)", "pages": "61-62", "q": 12}]}, "2026-11-29": {"day": 56, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Özdeşlikler ve Önerme - Test 2 (Pekiştiriyorum 8)", "pages": "68-69", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Üslü Denklemler ve İç İçe Kökler Test 2 (Test 41)", "pages": "63-64", "q": 12}]}, "2026-11-30": {"day": 57, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Üslü Denklemler ve İç İçe Kökler Test 3 (Test 42)", "pages": "65-66", "q": 12}]}, "2026-12-01": {"day": 58, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Üslü Denklemler ve İç İçe Kökler Test 4 (Test 43)", "pages": "67-68", "q": 12}]}, "2026-12-02": {"day": 59, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Üslü Denklemler ve İç İçe Kökler Test 5 (Test 44)", "pages": "69-70", "q": 12}]}, "2026-12-03": {"day": 60, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Üslü Denklemler ve İç İçe Kökler Test 6 (Test 45)", "pages": "71-72", "q": 12}]}, "2026-12-04": {"day": 61, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Üslü Denklemler ve İç İçe Kökler Test 7 (Test 46)", "pages": "73-74", "q": 12}]}, "2026-12-05": {"day": 62, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "1.5 Önerme, İşlem Özellikleri ve Özdeşlikler", "test": "Üslü Denklemler ve İç İçe Kökler Test 8 (Test 47)", "pages": "75-76", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.6 1. Tema Tarama Testleri", "test": "Sayılar Tema Tarama - Test 1 (Tema Tarama 1)", "pages": "70-71", "q": 12}]}, "2026-12-06": {"day": 63, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.6 1. Tema Tarama Testleri", "test": "Sayılar Tema Tarama - Test 2 (Tema Tarama 2)", "pages": "72-73", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "1.6 1. Tema Tarama Testleri", "test": "Sayılar Tema Tarama - Test 3 (Tema Tarama 3)", "pages": "74-75", "q": 12}]}, "2026-12-07": {"day": 64, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.6 1. Tema Tarama Testleri", "test": "Sayılar Tema Tarama - Test 4 (Tema Tarama 4)", "pages": "76-77", "q": 12}]}, "2026-12-08": {"day": 65, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "1.6 1. Tema Tarama Testleri", "test": "Sayılar Tema Tarama - Test 5 (Tema Tarama 5)", "pages": "78-79", "q": 12}]}, "2026-12-09": {"day": 66, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "f(x) = x ve f(x) = ax Doğrusal Referans Fonksiyonu (Öğreniyorum 1)", "pages": "86-87", "q": 12}]}, "2026-12-10": {"day": 67, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "2. Tema Temel Kabul Soruları (Hazırbulunuşluk) (Temel Kabul)", "pages": "82-83", "q": 12}]}, "2026-12-11": {"day": 68, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "f(x) = x + b Şeklinde Tanımlı Doğrusal Fonksiyonlar (Öğreniyorum 2)", "pages": "88-89", "q": 12}]}, "2026-12-12": {"day": 69, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Doğrusal Fonksiyonlar Test 1 (Test 1)", "pages": "84-85", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "f(x) = ax + b Şeklinde Tanımlı Doğrusal Fonksiyonlar (Öğreniyorum 3)", "pages": "90-91", "q": 12}]}, "2026-12-13": {"day": 70, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Doğrusal Fonksiyonlar Test 2 (Test 2)", "pages": "86-87", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "f(x) = a(x + r) + k Şeklinde Doğrusal Fonksiyonlar (Öğreniyorum 4)", "pages": "92-93", "q": 12}]}, "2026-12-14": {"day": 71, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Doğrusal Fonksiyonlar Test 3 (Test 3)", "pages": "88-89", "q": 12}]}, "2026-12-15": {"day": 72, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Sabit Fonksiyon (Öğreniyorum 5)", "pages": "94-95", "q": 12}]}, "2026-12-16": {"day": 73, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Doğrusal Fonksiyonlar Test 4 (Test 4)", "pages": "90-91", "q": 12}]}, "2026-12-17": {"day": 74, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Fonksiyonların Parçalı Gösterimi - 1 (Öğreniyorum 6)", "pages": "96-97", "q": 12}]}, "2026-12-18": {"day": 75, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Parçalı ve Sabit Fonksiyon Test 1 (Test 5)", "pages": "93-94", "q": 12}]}, "2026-12-19": {"day": 76, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Fonksiyonların Parçalı Gösterimi - 2 (Öğreniyorum 7)", "pages": "98-99", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Parçalı ve Sabit Fonksiyon Test 2 (Test 6)", "pages": "95-96", "q": 12}]}, "2026-12-20": {"day": 77, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Doğrusal Fonksiyonlar ve Nitel Özellikleri (Pekiştiriyorum 1)", "pages": "100-101", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Parçalı ve Sabit Fonksiyon Test 3 (Test 7)", "pages": "97-98", "q": 12}]}, "2026-12-21": {"day": 78, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Parçalı ve Sabit Fonksiyon Test 4 (Test 8)", "pages": "99-100", "q": 12}]}, "2026-12-22": {"day": 79, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Parçalı ve Sabit Fonksiyon Test 5 (Test 9)", "pages": "101-102", "q": 12}]}, "2026-12-23": {"day": 80, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Parçalı ve Sabit Fonksiyon Test 6 (Test 10)", "pages": "103-104", "q": 12}]}, "2026-12-24": {"day": 81, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Fonksiyonlarda Dönüşümler Test 1 (Test 11)", "pages": "105-106", "q": 12}]}, "2026-12-25": {"day": 82, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Fonksiyonlarda Dönüşümler Test 2 (Test 12)", "pages": "107-108", "q": 12}]}, "2026-12-26": {"day": 83, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.1 Doğrusal Fonksiyonlar, Parçalı ve Sabit Fonksiyon", "test": "Fonksiyonlarda Dönüşümler Test 3 (Test 13)", "pages": "109-110", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "|x| Temel Mutlak Değer Fonksiyonu (Öğreniyorum 8)", "pages": "103-104", "q": 12}]}, "2026-12-27": {"day": 84, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "Mutlak Değerli Fonksiyonlar Test 1 (Test 14)", "pages": "112-113", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "f(x) = |ax + b| Şeklinde Mutlak Değer Fonksiyonu (Öğreniyorum 9)", "pages": "105-106", "q": 12}]}, "2026-12-28": {"day": 85, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "Mutlak Değerli Fonksiyonlar Test 2 (Test 15)", "pages": "114-115", "q": 12}]}, "2026-12-29": {"day": 86, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "f(x) = |ax + b| ± c Mutlak Değer Fonksiyonu (Öğreniyorum 10)", "pages": "107-108", "q": 12}]}, "2026-12-30": {"day": 87, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "Mutlak Değerli Fonksiyonlar Test 3 (Test 16)", "pages": "116-117", "q": 12}]}, "2026-12-31": {"day": 88, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "Mutlak Değer Fonksiyonları ve Nitel Özellikleri (Pekiştiriyorum 2)", "pages": "109-110", "q": 12}]}, "2027-01-01": {"day": 89, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "Mutlak Değerli Fonksiyonlar Test 4 (Test 17)", "pages": "118-119", "q": 12}]}, "2027-01-02": {"day": 90, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.2 Mutlak Değer Fonksiyonları", "test": "Mutlak Değerli Fonksiyonlar Test 5 (Test 18)", "pages": "120-121", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Birinci Dereceden Bir Bilinmeyenli Denklemler (Öğreniyorum 11)", "pages": "112-113", "q": 12}]}, "2027-01-03": {"day": 91, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Fonksiyonlarda Eşitsizlikler Test 1 (Test 19)", "pages": "123-124", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Birinci Dereceden Bir Bilinmeyenli Eşitsizlikler (Öğreniyorum 12)", "pages": "114-115", "q": 12}]}, "2027-01-04": {"day": 92, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Fonksiyonlarda Eşitsizlikler Test 2 (Test 20)", "pages": "125-126", "q": 12}]}, "2027-01-05": {"day": 93, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Denklem ve Eşitsizlik Problemleri - 1 (Öğreniyorum 13)", "pages": "116-117", "q": 12}]}, "2027-01-06": {"day": 94, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Fonksiyonlarda Eşitsizlikler Test 3 (Test 21)", "pages": "127-128", "q": 12}]}, "2027-01-07": {"day": 95, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Denklem ve Eşitsizlik Problemleri - 2 (Öğreniyorum 14)", "pages": "118-119", "q": 12}]}, "2027-01-08": {"day": 96, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Fonksiyonlarda Eşitsizlikler Test 4 (Test 22)", "pages": "129-130", "q": 12}]}, "2027-01-09": {"day": 97, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Denklem ve Eşitsizlik Problemleri - 3 (Öğreniyorum 15)", "pages": "120-121", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Fonksiyonlarda Eşitsizlikler Test 5 (Test 23)", "pages": "131-132", "q": 12}]}, "2027-01-10": {"day": 98, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Mutlak Değerli Denklemler (Öğreniyorum 16)", "pages": "122-123", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Fonksiyonlarda Eşitsizlikler Test 6 (Test 24)", "pages": "133-134", "q": 12}]}, "2027-01-11": {"day": 99, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Mutlak Değer Eşitsizlikler - 1 (Öğreniyorum 17)", "pages": "124-125", "q": 12}]}, "2027-01-12": {"day": 100, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Fonksiyonlarda Eşitsizlikler Test 7 (Test 25)", "pages": "135-136", "q": 12}]}, "2027-01-13": {"day": 101, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Mutlak Değerli Eşitsizlikler - 2 (Öğreniyorum 18)", "pages": "126-127", "q": 12}]}, "2027-01-14": {"day": 102, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.3 Denklem ve Eşitsizlikler", "test": "Denklem ve Eşitsizlikler Testi (Pekiştiriyorum 3)", "pages": "128-129", "q": 12}]}, "2027-01-15": {"day": 103, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.4 2. Tema Tarama Testleri", "test": "Nicelikler Tema Tarama - Test 1 (Tema Tarama 1)", "pages": "130-131", "q": 12}]}, "2027-01-16": {"day": 104, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "2.4 2. Tema Tarama Testleri", "test": "Nicelikler Tema Tarama - Test 2 (Tema Tarama 2)", "pages": "132-134", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar - Bölüm 1 (Öğreniyorum 1)", "pages": "139-140", "q": 12}]}, "2027-01-17": {"day": 105, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "3. Tema Temel Kabul Soruları (Hazırbulunuşluk) (Temel Kabul)", "pages": "140-142", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar - Bölüm 2 (Öğreniyorum 2)", "pages": "141-142", "q": 12}]}, "2027-01-18": {"day": 106, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 1 (Test 1)", "pages": "143-144", "q": 12}]}, "2027-01-19": {"day": 107, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar - Bölüm 3 (Öğreniyorum 3)", "pages": "143-144", "q": 12}]}, "2027-01-20": {"day": 108, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 2 (Test 2)", "pages": "144-145", "q": 12}]}, "2027-01-21": {"day": 109, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar - Bölüm 4 (Öğreniyorum 4)", "pages": "145-146", "q": 12}]}, "2027-01-22": {"day": 110, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 3 (Test 3)", "pages": "145-146", "q": 12}]}, "2027-01-23": {"day": 111, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar - Bölüm 5 (Öğreniyorum 5)", "pages": "147-148", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 4 (Test 4)", "pages": "146-147", "q": 12}]}, "2027-01-24": {"day": 112, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar - Bölüm 6 (Öğreniyorum 6)", "pages": "149-150", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 5 (Test 5)", "pages": "147-148", "q": 12}]}, "2027-01-25": {"day": 113, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar - Test 1 (Pekiştiriyorum 1)", "pages": "151-152", "q": 12}]}, "2027-01-26": {"day": 114, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 6 (Test 6)", "pages": "148-149", "q": 12}]}, "2027-01-27": {"day": 115, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar - Test 2 (Pekiştiriyorum 2)", "pages": "153-154", "q": 12}]}, "2027-01-28": {"day": 116, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 7 (Test 7)", "pages": "149-150", "q": 12}]}, "2027-01-29": {"day": 117, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 8 (Test 8)", "pages": "150-151", "q": 12}]}, "2027-01-30": {"day": 118, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.1 Üçgende Açılar", "test": "Üçgende Açılar Test 9 (Test 9)", "pages": "151-152", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "3.2 Üçgende Açı - Kenar İlişkileri", "test": "Açı - Kenar Özellikleri - 1 (Öğreniyorum 7)", "pages": "156-157", "q": 12}]}, "2027-01-31": {"day": 119, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.2 Üçgende Açı - Kenar İlişkileri", "test": "Açı-Kenar Bağıntıları Test 1 (Test 10)", "pages": "158-159", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "3.2 Üçgende Açı - Kenar İlişkileri", "test": "Açı - Kenar Özellikleri - 2 (Öğreniyorum 8)", "pages": "158-159", "q": 12}]}, "2027-02-01": {"day": 120, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.2 Üçgende Açı - Kenar İlişkileri", "test": "Açı-Kenar Bağıntıları Test 2 (Test 11)", "pages": "159-160", "q": 12}]}, "2027-02-02": {"day": 121, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "3.2 Üçgende Açı - Kenar İlişkileri", "test": "Açı-Kenar İlişkileri Testi (Pekiştiriyorum 3)", "pages": "160-161", "q": 12}]}, "2027-02-03": {"day": 122, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.2 Üçgende Açı - Kenar İlişkileri", "test": "Açı-Kenar Bağıntıları Test 3 (Test 12)", "pages": "160-161", "q": 12}]}, "2027-02-04": {"day": 123, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.2 Üçgende Açı - Kenar İlişkileri", "test": "Açı-Kenar Bağıntıları Test 4 (Test 13)", "pages": "161-162", "q": 12}]}, "2027-02-05": {"day": 124, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "3.2 Üçgende Açı - Kenar İlişkileri", "test": "Açı-Kenar Bağıntıları Test 5 (Test 14)", "pages": "162-163", "q": 12}]}, "2027-02-06": {"day": 125, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.1 Geometrik Dönüşümler", "test": "Yansıma Dönüşümü (Öğreniyorum 1)", "pages": "165-166", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "4.1 Geometrik Dönüşümler", "test": "Dönüşüm Geometrisi Test 1 (Test 1)", "pages": "168-170", "q": 12}]}, "2027-02-07": {"day": 126, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.1 Geometrik Dönüşümler", "test": "Öteleme Dönüşümü (Öğreniyorum 2)", "pages": "167-168", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "4.1 Geometrik Dönüşümler", "test": "Dönme Dönüşümü (Öğreniyorum 3)", "pages": "169-170", "q": 12}]}, "2027-02-08": {"day": 127, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.1 Geometrik Dönüşümler", "test": "Dönüşümler Geometri Testi (Pekiştiriyorum 1)", "pages": "171-172", "q": 12}]}, "2027-02-09": {"day": 128, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Üçgenlerin Eşliği - 1 (Öğreniyorum 4)", "pages": "174-175", "q": 12}]}, "2027-02-10": {"day": 129, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Eş Üçgenler Test 1 (Test 2)", "pages": "171-172", "q": 12}]}, "2027-02-11": {"day": 130, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Üçgenlerin Eşliği - 2 (Öğreniyorum 5)", "pages": "176-177", "q": 12}]}, "2027-02-12": {"day": 131, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Eş Üçgenler Test 2 (Test 3)", "pages": "172-173", "q": 12}]}, "2027-02-13": {"day": 132, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Üçgenlerin Benzerliği (Öğreniyorum 6)", "pages": "179-180", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 1 (Test 4)", "pages": "174-175", "q": 12}]}, "2027-02-14": {"day": 133, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Tales Teoremleri - 1 (Öğreniyorum 7)", "pages": "181-182", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 2 (Test 5)", "pages": "175-176", "q": 12}]}, "2027-02-15": {"day": 134, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Tales Teoremleri - 2 (Öğreniyorum 8)", "pages": "183-184", "q": 12}]}, "2027-02-16": {"day": 135, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 3 (Test 6)", "pages": "176-177", "q": 12}]}, "2027-02-17": {"day": 136, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Üçgenlerde Benzerlik - Test 1 (Pekiştiriyorum 2)", "pages": "185-186", "q": 12}]}, "2027-02-18": {"day": 137, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 4 (Test 7)", "pages": "177-178", "q": 12}]}, "2027-02-19": {"day": 138, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Üçgenlerde Benzerlik - Test 2 (Pekiştiriyorum 3)", "pages": "187-188", "q": 12}]}, "2027-02-20": {"day": 139, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 5 (Test 8)", "pages": "178-179", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Üçgenlerde Benzerlik - Test 3 (Pekiştiriyorum 4)", "pages": "189-190", "q": 12}]}, "2027-02-21": {"day": 140, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 6 (Test 9)", "pages": "179-180", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 7 (Test 10)", "pages": "180-181", "q": 12}]}, "2027-02-22": {"day": 141, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 8 (Test 11)", "pages": "181-182", "q": 12}]}, "2027-02-23": {"day": 142, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 9 (Test 12)", "pages": "182-183", "q": 12}]}, "2027-02-24": {"day": 143, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 10 (Test 13)", "pages": "183-184", "q": 12}]}, "2027-02-25": {"day": 144, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 11 (Test 14)", "pages": "184-185", "q": 12}]}, "2027-02-26": {"day": 145, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 12 (Test 15)", "pages": "185-186", "q": 12}]}, "2027-02-27": {"day": 146, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.2 Üçgenlerin Eşliği ve Benzerliği (Tales)", "test": "Benzer Üçgenler Test 13 (Test 16)", "pages": "186-187", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Öklid Teoremleri - 1 (Öğreniyorum 9)", "pages": "192-193", "q": 12}]}, "2027-02-28": {"day": 147, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Öklid Bağıntısı Test 1 (Test 17)", "pages": "193-194", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Öklid Teoremleri - 2 (Öğreniyorum 10)", "pages": "194-195", "q": 12}]}, "2027-03-01": {"day": 148, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Öklid Bağıntısı Test 2 (Test 18)", "pages": "194-195", "q": 12}]}, "2027-03-02": {"day": 149, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Teoremi - 1 (Öğreniyorum 11)", "pages": "196-197", "q": 12}]}, "2027-03-03": {"day": 150, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Öklid Bağıntısı Test 3 (Test 19)", "pages": "195-196", "q": 12}]}, "2027-03-04": {"day": 151, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Teoremi - 2 (Öğreniyorum 12)", "pages": "198-199", "q": 12}]}, "2027-03-05": {"day": 152, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Bağıntısı Test 1 (Test 20)", "pages": "197-198", "q": 12}]}, "2027-03-06": {"day": 153, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Teoremi - 3 (Öğreniyorum 13)", "pages": "200-201", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Bağıntısı Test 2 (Test 21)", "pages": "198-199", "q": 12}]}, "2027-03-07": {"day": 154, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Eşitsizliği (Öğreniyorum 14)", "pages": "202-203", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Bağıntısı Test 3 (Test 22)", "pages": "199-200", "q": 12}]}, "2027-03-08": {"day": 155, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Özel Açılı Üçgenler (Öğreniyorum 15)", "pages": "204-205", "q": 12}]}, "2027-03-09": {"day": 156, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Bağıntısı Test 4 (Test 23)", "pages": "200-201", "q": 12}]}, "2027-03-10": {"day": 157, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Öklid ve Pisagor - Test 1 (Pekiştiriyorum 5)", "pages": "206-207", "q": 12}]}, "2027-03-11": {"day": 158, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Bağıntısı Test 5 (Test 24)", "pages": "201-202", "q": 12}]}, "2027-03-12": {"day": 159, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Öklid ve Pisagor - Test 2 (Pekiştiriyorum 6)", "pages": "208-209", "q": 12}]}, "2027-03-13": {"day": 160, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Bağıntısı Test 6 (Test 25)", "pages": "202-203", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Öklid ve Pisagor - Test 3 (Pekiştiriyorum 7)", "pages": "210-211", "q": 12}]}, "2027-03-14": {"day": 161, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Bağıntısı Test 7 (Test 26)", "pages": "203-204", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Pisagor Bağıntısı Test 8 (Test 27)", "pages": "204-205", "q": 12}]}, "2027-03-15": {"day": 162, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Açı-Kenar Bağıntıları Test 1 (Test 28)", "pages": "207-208", "q": 12}]}, "2027-03-16": {"day": 163, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "Açı-Kenar Bağıntıları Test 2 (Test 29)", "pages": "208-209", "q": 12}]}, "2027-03-17": {"day": 164, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "İkizkenar ve Eşkenar Üçgende Öklid-Pisagor Test 1 (Test 30)", "pages": "209-210", "q": 12}]}, "2027-03-18": {"day": 165, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "İkizkenar ve Eşkenar Üçgende Öklid-Pisagor Test 2 (Test 31)", "pages": "211-212", "q": 12}]}, "2027-03-19": {"day": 166, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "İkizkenar ve Eşkenar Üçgende Öklid-Pisagor Test 3 (Test 32)", "pages": "213-214", "q": 12}]}, "2027-03-20": {"day": 167, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "İkizkenar ve Eşkenar Üçgende Öklid-Pisagor Test 4 (Test 33)", "pages": "215-216", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "İkizkenar ve Eşkenar Üçgende Öklid-Pisagor Test 5 (Test 34)", "pages": "217-218", "q": 12}]}, "2027-03-21": {"day": 168, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "4.3 Öklid ve Pisagor Teoremleri", "test": "İkizkenar ve Eşkenar Üçgende Öklid-Pisagor Test 6 (Test 35)", "pages": "219-220", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "4.4 4. Tema Tarama Testleri", "test": "Eşlik ve Benzerlik Tarama - Test 1 (Tema Tarama 1)", "pages": "212-213", "q": 12}]}, "2027-03-22": {"day": 169, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.4 4. Tema Tarama Testleri", "test": "Eşlik ve Benzerlik Tarama - Test 2 (Tema Tarama 2)", "pages": "214-215", "q": 12}]}, "2027-03-23": {"day": 170, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.4 4. Tema Tarama Testleri", "test": "Eşlik ve Benzerlik Tarama - Test 3 (Tema Tarama 3)", "pages": "216-217", "q": 12}]}, "2027-03-24": {"day": 171, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.4 4. Tema Tarama Testleri", "test": "Eşlik ve Benzerlik Tarama - Test 4 (Tema Tarama 4)", "pages": "218-219", "q": 12}]}, "2027-03-25": {"day": 172, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.4 4. Tema Tarama Testleri", "test": "Eşlik ve Benzerlik Tarama - Test 5 (Tema Tarama 5)", "pages": "220-221", "q": 12}]}, "2027-03-26": {"day": 173, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.4 4. Tema Tarama Testleri", "test": "Eşlik ve Benzerlik Tarama - Test 6 (Tema Tarama 6)", "pages": "222-223", "q": 12}]}, "2027-03-27": {"day": 174, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "4.4 4. Tema Tarama Testleri", "test": "Eşlik ve Benzerlik Tarama - Test 7 (Tema Tarama 7)", "pages": "224-225", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "4.4 4. Tema Tarama Testleri", "test": "Eşlik ve Benzerlik Tarama - Test 8 (Tema Tarama 8)", "pages": "226-227", "q": 12}]}, "2027-03-28": {"day": 175, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Algoritma Temelli Problem Çözümü (Öğreniyorum 1)", "pages": "233-234", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "5. Tema Temel Kabul Soruları (Hazırbulunuşluk) (Temel Kabul)", "pages": "224-225", "q": 12}]}, "2027-03-29": {"day": 176, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Şifreleme (Öğreniyorum 2)", "pages": "235-236", "q": 12}]}, "2027-03-30": {"day": 177, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Algoritmik Problem Çözme Test 1 (Test 1)", "pages": "226-227", "q": 12}]}, "2027-03-31": {"day": 178, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Çizge Kuramı (Graf Teorisi) (Öğreniyorum 3)", "pages": "237-238", "q": 12}]}, "2027-04-01": {"day": 179, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Algoritmik Problem Çözme Test 2 (Test 2)", "pages": "228-229", "q": 12}]}, "2027-04-02": {"day": 180, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Algoritmik Problem Çözme Test 3 (Test 3)", "pages": "230-231", "q": 12}]}, "2027-04-03": {"day": 181, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Algoritmik Problem Çözme Test 4 (Test 4)", "pages": "232-233", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Algoritmik Problem Çözme Test 5 (Test 5)", "pages": "234-235", "q": 12}]}, "2027-04-04": {"day": 182, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Algoritmik Problem Çözme Test 6 (Test 6)", "pages": "236-237", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Çizge Kuramı Test 1 (Test 7)", "pages": "238-239", "q": 12}]}, "2027-04-05": {"day": 183, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Çizge Kuramı Test 2 (Test 8)", "pages": "240-241", "q": 12}]}, "2027-04-06": {"day": 184, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.1 Algoritmik Problem Çözme ve Çizge Kuramı", "test": "Çizge Kuramı Test 3 (Test 9)", "pages": "242-243", "q": 12}]}, "2027-04-07": {"day": 185, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları ve Niceleyiciler - 1 (Öğreniyorum 4)", "pages": "239-240", "q": 12}]}, "2027-04-08": {"day": 186, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları Test 1 (Test 10)", "pages": "246-247", "q": 12}]}, "2027-04-09": {"day": 187, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları ve Niceleyiciler - 2 (Öğreniyorum 5)", "pages": "241-242", "q": 12}]}, "2027-04-10": {"day": 188, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları Test 2 (Test 11)", "pages": "247-248", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları Test 3 (Test 12)", "pages": "248-249", "q": 12}]}, "2027-04-11": {"day": 189, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları Test 4 (Test 13)", "pages": "249-250", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları Test 5 (Test 14)", "pages": "250-251", "q": 12}]}, "2027-04-12": {"day": 190, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları Test 6 (Test 15)", "pages": "251-252", "q": 12}]}, "2027-04-13": {"day": 191, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları Test 7 (Test 16)", "pages": "252-253", "q": 12}]}, "2027-04-14": {"day": 192, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "5.2 Mantık Bağlaçları ve Niceleyiciler", "test": "Mantık Bağlaçları Test 8 (Test 17)", "pages": "253-254", "q": 12}]}, "2027-04-15": {"day": 193, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.3 5. Tema Tarama Testleri", "test": "Algoritma ve Bilişim Tarama - Test 1 (Tema Tarama 1)", "pages": "243-244", "q": 12}]}, "2027-04-16": {"day": 194, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.3 5. Tema Tarama Testleri", "test": "Algoritma ve Bilişim Tarama - Test 2 (Tema Tarama 2)", "pages": "245-246", "q": 12}]}, "2027-04-17": {"day": 195, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.3 5. Tema Tarama Testleri", "test": "Algoritma ve Bilişim Tarama - Test 3 (Tema Tarama 3)", "pages": "247-248", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "5.3 5. Tema Tarama Testleri", "test": "Algoritma ve Bilişim Tarama - Test 4 (Tema Tarama 4)", "pages": "249-250", "q": 12}]}, "2027-04-18": {"day": 196, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "5.3 5. Tema Tarama Testleri", "test": "Algoritma ve Bilişim Tarama - Test 5 (Tema Tarama 5)", "pages": "251-252", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "5.3 5. Tema Tarama Testleri", "test": "Algoritma ve Bilişim Tarama - Test 6 (Tema Tarama 6)", "pages": "253-254", "q": 12}]}, "2027-04-19": {"day": 197, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları", "test": "İstatistiksel Araştırma Süreçleri - Test 1 (Öğreniyorum 1)", "pages": "260-261", "q": 12}]}, "2027-04-20": {"day": 198, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "6. Tema Temel Kabul Soruları (Hazırbulunuşluk) (Temel Kabul)", "pages": "262-263", "q": 12}]}, "2027-04-21": {"day": 199, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları", "test": "İstatistiksel Araştırma Süreçleri - Test 2 (Öğreniyorum 2)", "pages": "262-263", "q": 12}]}, "2027-04-22": {"day": 200, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 1 (Test 1)", "pages": "264-265", "q": 12}]}, "2027-04-23": {"day": 201, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları", "test": "İstatistiksel Araştırma Süreçleri - Test 3 (Öğreniyorum 3)", "pages": "264-265", "q": 12}]}, "2027-04-24": {"day": 202, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 2 (Test 2)", "pages": "265-266", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları", "test": "İstatistiksel Araştırma Süreçleri - Test 4 (Öğreniyorum 4)", "pages": "266-267", "q": 12}]}, "2027-04-25": {"day": 203, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 3 (Test 3)", "pages": "266-267", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları", "test": "İstatistiksel Araştırma Süreçleri - Test 5 (Öğreniyorum 5)", "pages": "268-269", "q": 12}]}, "2027-04-26": {"day": 204, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 4 (Test 4)", "pages": "267-268", "q": 12}]}, "2027-04-27": {"day": 205, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları", "test": "İstatistiksel Araştırma Süreçleri - Test 6 (Öğreniyorum 6)", "pages": "270-271", "q": 12}]}, "2027-04-28": {"day": 206, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 5 (Test 5)", "pages": "268-269", "q": 12}]}, "2027-04-29": {"day": 207, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları", "test": "İstatistiksel Araştırma Süreçleri - Test 7 (Öğreniyorum 7)", "pages": "272-273", "q": 12}]}, "2027-04-30": {"day": 208, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 6 (Test 6)", "pages": "269-270", "q": 12}]}, "2027-05-01": {"day": 209, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 7 (Test 7)", "pages": "270-271", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 8 (Test 8)", "pages": "271-272", "q": 12}]}, "2027-05-02": {"day": 210, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 9 (Test 9)", "pages": "272-273", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 10 (Test 10)", "pages": "273-274", "q": 12}]}, "2027-05-03": {"day": 211, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 11 (Test 11)", "pages": "274-275", "q": 12}]}, "2027-05-04": {"day": 212, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 12 (Test 12)", "pages": "275-276", "q": 12}]}, "2027-05-05": {"day": 213, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 13 (Test 13)", "pages": "276-277", "q": 12}]}, "2027-05-06": {"day": 214, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 14 (Test 14)", "pages": "277-278", "q": 12}]}, "2027-05-07": {"day": 215, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 15 (Test 15)", "pages": "278-279", "q": 12}]}, "2027-05-08": {"day": 216, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 16 (Test 16)", "pages": "279-280", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 17 (Test 17)", "pages": "280-281", "q": 12}]}, "2027-05-09": {"day": 217, "isWeekend": true, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 18 (Test 18)", "pages": "281-282", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 19 (Test 19)", "pages": "282-283", "q": 12}]}, "2027-05-10": {"day": 218, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 20 (Test 20)", "pages": "283-284", "q": 12}]}, "2027-05-11": {"day": 219, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 21 (Test 21)", "pages": "284-285", "q": 12}]}, "2027-05-12": {"day": 220, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 22 (Test 22)", "pages": "285-286", "q": 12}]}, "2027-05-13": {"day": 221, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 23 (Test 23)", "pages": "286-287", "q": 12}]}, "2027-05-14": {"day": 222, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "6.1 Tek Nicel Değişkenli Veri Dağılımları ve Süreç Testleri", "test": "İstatistiksel Süreç & Beceri Testi 24 (Test 24)", "pages": "287-288", "q": 12}]}, "2027-05-15": {"day": 223, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "6.2 6. Tema Tarama Testleri", "test": "İstatistik Tarama - Test 1 (Tema Tarama 1)", "pages": "274-275", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "6.2 6. Tema Tarama Testleri", "test": "İstatistik Tarama - Test 2 (Tema Tarama 2)", "pages": "276-277", "q": 12}]}, "2027-05-16": {"day": 224, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "6.2 6. Tema Tarama Testleri", "test": "İstatistik Tarama - Test 3 (Tema Tarama 3)", "pages": "278-279", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Veriden Olasılığı - Test 1 (Öğreniyorum 1)", "pages": "285-286", "q": 12}]}, "2027-05-17": {"day": 225, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "7. Tema Temel Kabul Soruları (Hazırbulunuşluk) (Temel Kabul)", "pages": "308-309", "q": 12}]}, "2027-05-18": {"day": 226, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Veriden Olasılığı - Test 2 (Öğreniyorum 2)", "pages": "287-288", "q": 12}]}, "2027-05-19": {"day": 227, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 1 (Test 1)", "pages": "310-311", "q": 12}]}, "2027-05-20": {"day": 228, "isWeekend": false, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Veriden Olasılığı - Test 3 (Öğreniyorum 3)", "pages": "289-290", "q": 12}]}, "2027-05-21": {"day": 229, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 2 (Test 2)", "pages": "311-312", "q": 12}]}, "2027-05-22": {"day": 230, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Veriden Olasılığı - Test 4 (Öğreniyorum 4)", "pages": "291-292", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 3 (Test 3)", "pages": "312-313", "q": 12}]}, "2027-05-23": {"day": 231, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Veriden Olasılığı - Test 5 (Öğreniyorum 5)", "pages": "293-294", "q": 12}, {"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 4 (Test 4)", "pages": "313-314", "q": 12}]}, "2027-05-24": {"day": 232, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 5 (Test 5)", "pages": "314-315", "q": 12}]}, "2027-05-25": {"day": 233, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 6 (Test 6)", "pages": "315-316", "q": 12}]}, "2027-05-26": {"day": 234, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 7 (Test 7)", "pages": "316-317", "q": 12}]}, "2027-05-27": {"day": 235, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 8 (Test 8)", "pages": "317-318", "q": 12}]}, "2027-05-28": {"day": 236, "isWeekend": false, "tests": [{"book": "Orijinal 9. Sınıf", "topic": "7.1 Gözleme Dayalı Tahmin ve Olasılık", "test": "Olasılık Test 9 (Test 9)", "pages": "318-319", "q": 12}]}, "2027-05-29": {"day": 237, "isWeekend": true, "tests": [{"book": "ÇAP Plus 9. Sınıf", "topic": "7.2 7. Tema Tarama Testleri", "test": "Veriden Olasılığa Tarama - Test 1 (Tema Tarama 1)", "pages": "295-296", "q": 12}, {"book": "ÇAP Plus 9. Sınıf", "topic": "7.2 7. Tema Tarama Testleri", "test": "Veriden Olasılığa Tarama - Test 2 (Tema Tarama 2)", "pages": "297-298", "q": 12}]}};
