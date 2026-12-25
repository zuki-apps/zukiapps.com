/** Invite page copy, shared by the Pages Function and the Next.js fallback page. */
export const INVITE_COPY = {
  en: { title: 'List invitation', body: 'You have been invited to join a shopping list in ZuList!', list: 'List', open: 'Open ZuList', opening: 'Opening the app…', noApp: "Don't have the app?", appStore: 'Download on the App Store', googlePlay: 'Get it on Google Play' },
  he: { title: 'הזמנה לרשימה', body: 'הוזמנתם להצטרף לרשימת קניות ב-ZuList!', list: 'רשימה', open: 'פתיחת ZuList', opening: 'האפליקציה נפתחת…', noApp: 'אין לכם את האפליקציה?', appStore: 'הורדה מ-App Store', googlePlay: 'הורדה מ-Google Play' },
  ar: { title: 'دعوة إلى قائمة', body: 'تمت دعوتك للانضمام إلى قائمة تسوق في ZuList!', list: 'القائمة', open: 'فتح ZuList', opening: 'جارٍ فتح التطبيق…', noApp: 'ليس لديك التطبيق؟', appStore: 'التنزيل من App Store', googlePlay: 'التنزيل من Google Play' },
  de: { title: 'Einladung zu einer Liste', body: 'Du wurdest zu einer Einkaufsliste in ZuList eingeladen!', list: 'Liste', open: 'ZuList öffnen', opening: 'App wird geöffnet…', noApp: 'Du hast die App noch nicht?', appStore: 'Im App Store laden', googlePlay: 'Bei Google Play laden' },
  es: { title: 'Invitación a una lista', body: '¡Te han invitado a unirte a una lista de la compra en ZuList!', list: 'Lista', open: 'Abrir ZuList', opening: 'Abriendo la app…', noApp: '¿No tienes la app?', appStore: 'Descargar en App Store', googlePlay: 'Descargar en Google Play' },
  it: { title: 'Invito a una lista', body: 'Sei stato invitato a unirti a una lista della spesa in ZuList!', list: 'Lista', open: 'Apri ZuList', opening: "Apertura dell'app…", noApp: "Non hai l'app?", appStore: 'Scarica da App Store', googlePlay: 'Scarica da Google Play' },
  pt: { title: 'Convite para uma lista', body: 'Você recebeu um convite para participar de uma lista de compras no ZuList!', list: 'Lista', open: 'Abrir o ZuList', opening: 'Abrindo o app…', noApp: 'Não tem o app?', appStore: 'Baixar na App Store', googlePlay: 'Baixar no Google Play' },
  ru: { title: 'Приглашение в список', body: 'Вас пригласили в список покупок в ZuList!', list: 'Список', open: 'Открыть ZuList', opening: 'Открываем приложение…', noApp: 'Нет приложения?', appStore: 'Загрузить в App Store', googlePlay: 'Скачать в Google Play' },
  fr: { title: 'Invitation à une liste', body: 'Vous êtes invité à rejoindre une liste de courses dans ZuList !', list: 'Liste', open: 'Ouvrir ZuList', opening: "Ouverture de l'application…", noApp: "Vous n'avez pas l'application ?", appStore: "Télécharger dans l'App Store", googlePlay: 'Télécharger sur Google Play' },
  ja: { title: 'リストへの招待', body: 'ZuList の買い物リストに招待されました。', list: 'リスト', open: 'ZuList を開く', opening: 'アプリを開いています…', noApp: 'アプリをお持ちでない場合', appStore: 'App Store からダウンロード', googlePlay: 'Google Play で入手' },
  ko: { title: '목록 초대', body: 'ZuList 쇼핑 목록에 초대되었습니다!', list: '목록', open: 'ZuList 열기', opening: '앱을 여는 중…', noApp: '앱이 없으신가요?', appStore: 'App Store에서 다운로드', googlePlay: 'Google Play에서 다운로드' },
  zh: { title: '清单邀请', body: '您受邀加入 ZuList 中的一个购物清单!', list: '清单', open: '打开 ZuList', opening: '正在打开应用…', noApp: '还没有安装应用?', appStore: '在 App Store 下载', googlePlay: '在 Google Play 下载' },
};

export const INVITE_APP_STORE_URL = 'https://apps.apple.com/app/zulist/id6753878439';
export const INVITE_GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.zuki.apps.zulist';

export function isRtlLocale(locale) {
  return locale === 'he' || locale === 'ar';
}

/** Locale prefix of the URL first, then the browser's languages in order of preference, then English. */
export function pickInviteLocale(pathLocale, acceptLanguage) {
  const known = (code) => Object.prototype.hasOwnProperty.call(INVITE_COPY, code);
  if (pathLocale && known(pathLocale)) return pathLocale;
  const wanted = String(acceptLanguage ?? '')
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
      const code = tag.split('-')[0];
      // Old browsers and Android report Hebrew as "iw".
      return { code: code === 'iw' ? 'he' : code, q: q ? Number(q.slice(2)) || 0 : 1 };
    })
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q);
  return wanted.find(({ code }) => known(code))?.code ?? 'en';
}
