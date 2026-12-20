function authorizeNotifications() {
  MailApp.getRemainingDailyQuota();
}

function doPost(event) {
  const settings = PropertiesService.getScriptProperties().getProperties();
  const request = JSON.parse(event.postData.contents);
  if (!settings.NOTIFICATION_SECRET || request.secret !== settings.NOTIFICATION_SECRET) {
    throw new Error('Unauthorized');
  }

  const labels = { sample: 'サンプル請求', contact: 'お問い合わせ', purchase: '注文' };
  if (!Object.prototype.hasOwnProperty.call(labels, request.kind)) {
    throw new Error('Invalid request');
  }

  const label = labels[request.kind];
  MailApp.sendEmail({
    to: settings.NOTIFICATION_RECIPIENT,
    subject: '【O premium】' + label + 'が入りました',
    body: label + 'を受け付けました。スプレッドシートをご確認ください。\n\n' + settings.RECEPTION_SHEET_URL,
  });
  return ContentService.createTextOutput('sent');
}
