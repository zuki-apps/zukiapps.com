/**
 * Short legal copy that is the same for every app except its name.
 * Keeps search results and small labels in the page language.
 */
type LegalCopy = {
  terms: string;
  deleteAccountTitle: string;
  deleteAccount: string;
  deleteDataTitle: string;
  deleteData: string;
  dsa: string;
  website: string;
  applications: string;
  fullManual: string;
};

const COPY: Record<string, LegalCopy> = {
  en: {
    terms: 'Terms of Service for {app}. Read the terms and conditions for using the app.',
    deleteAccountTitle: 'How to Delete Your {app} Account',
    deleteAccount: 'How to delete your {app} account, what gets deleted, and how long it takes.',
    deleteDataTitle: 'Delete Data - {app}',
    deleteData: 'How to delete your data in {app}: step-by-step instructions and what gets removed.',
    dsa: 'Digital Services Act (DSA) Compliance - Zuki Apps. Information about trader identification, consumer rights, and EU compliance.',
    website: 'Website',
    applications: 'Applications',
    fullManual: 'Full user manual on the app page',
  },
  he: {
    terms: 'תנאי השימוש של {app}. קראו את התנאים וההגבלות לשימוש באפליקציה.',
    deleteAccountTitle: 'מחיקת חשבון - {app}',
    deleteAccount: 'איך מוחקים את חשבון {app}, מה נמחק וכמה זמן זה לוקח.',
    deleteDataTitle: 'מחיקת נתונים - {app}',
    deleteData: 'איך מוחקים את הנתונים שלכם ב-{app}: הוראות שלב אחר שלב ומה נמחק.',
    dsa: 'ציות לחוק שירותים דיגיטליים (DSA) - Zuki Apps. מידע על זיהוי סוחר, זכויות צרכן וציות לחוקי האיחוד האירופי.',
    website: 'אתר אינטרנט',
    applications: 'אפליקציות',
    fullManual: 'מדריך משתמש מלא בעמוד האפליקציה',
  },
  ar: {
    terms: 'شروط الخدمة لتطبيق {app}. اقرأ الشروط والأحكام الخاصة باستخدام التطبيق.',
    deleteAccountTitle: 'كيفية حذف حسابك في {app}',
    deleteAccount: 'كيفية حذف حسابك في {app}، وما الذي يُحذف، وكم يستغرق ذلك.',
    deleteDataTitle: 'حذف البيانات - {app}',
    deleteData: 'كيفية حذف بياناتك في {app}: تعليمات خطوة بخطوة وما الذي تتم إزالته.',
    dsa: 'الامتثال لقانون الخدمات الرقمية (DSA) - Zuki Apps. معلومات عن هوية التاجر وحقوق المستهلك والامتثال لقوانين الاتحاد الأوروبي.',
    website: 'الموقع الإلكتروني',
    applications: 'التطبيقات',
    fullManual: 'دليل المستخدم الكامل في صفحة التطبيق',
  },
  de: {
    terms: 'Nutzungsbedingungen für {app}. Lies die Bedingungen für die Nutzung der App.',
    deleteAccountTitle: '{app}-Konto löschen',
    deleteAccount: 'So löschst du dein {app}-Konto, was dabei gelöscht wird und wie lange es dauert.',
    deleteDataTitle: 'Daten löschen - {app}',
    deleteData: 'So löschst du deine Daten in {app}: Schritt-für-Schritt-Anleitung und was entfernt wird.',
    dsa: 'Gesetz über digitale Dienste (DSA) - Zuki Apps. Informationen zur Händleridentifikation, zu Verbraucherrechten und zur EU-Konformität.',
    website: 'Website',
    applications: 'Apps',
    fullManual: 'Vollständiges Handbuch auf der App-Seite',
  },
  es: {
    terms: 'Términos del servicio de {app}. Lee los términos y condiciones de uso de la app.',
    deleteAccountTitle: 'Cómo eliminar tu cuenta de {app}',
    deleteAccount: 'Cómo eliminar tu cuenta de {app}, qué se borra y cuánto tarda.',
    deleteDataTitle: 'Eliminar datos - {app}',
    deleteData: 'Cómo eliminar tus datos en {app}: instrucciones paso a paso y qué se borra.',
    dsa: 'Cumplimiento de la Ley de Servicios Digitales (DSA) - Zuki Apps. Identificación del comerciante, derechos del consumidor y normativa de la UE.',
    website: 'Sitio web',
    applications: 'Aplicaciones',
    fullManual: 'Manual completo en la página de la app',
  },
  fr: {
    terms: "Conditions d'utilisation de {app}. Lisez les conditions qui s'appliquent à l'utilisation de l'application.",
    deleteAccountTitle: 'Supprimer votre compte {app}',
    deleteAccount: 'Comment supprimer votre compte {app}, ce qui est effacé et combien de temps cela prend.',
    deleteDataTitle: 'Supprimer les données - {app}',
    deleteData: 'Comment supprimer vos données dans {app} : instructions étape par étape et éléments effacés.',
    dsa: "Conformité au règlement sur les services numériques (DSA) - Zuki Apps. Identification du professionnel, droits des consommateurs et conformité européenne.",
    website: 'Site web',
    applications: 'Applications',
    fullManual: "Manuel complet sur la page de l'application",
  },
  it: {
    terms: "Termini di servizio di {app}. Leggi i termini e le condizioni per l'uso dell'app.",
    deleteAccountTitle: 'Come eliminare il tuo account {app}',
    deleteAccount: 'Come eliminare il tuo account {app}, cosa viene cancellato e quanto tempo richiede.',
    deleteDataTitle: 'Eliminare i dati - {app}',
    deleteData: 'Come eliminare i tuoi dati in {app}: istruzioni passo passo e cosa viene rimosso.',
    dsa: "Conformità alla legge sui servizi digitali (DSA) - Zuki Apps. Identificazione dell'operatore, diritti dei consumatori e conformità UE.",
    website: 'Sito web',
    applications: 'App',
    fullManual: "Manuale completo nella pagina dell'app",
  },
  pt: {
    terms: 'Termos de serviço do {app}. Leia os termos e condições de uso do app.',
    deleteAccountTitle: 'Como excluir sua conta do {app}',
    deleteAccount: 'Como excluir sua conta do {app}, o que é apagado e quanto tempo leva.',
    deleteDataTitle: 'Excluir dados - {app}',
    deleteData: 'Como excluir seus dados no {app}: instruções passo a passo e o que é removido.',
    dsa: 'Conformidade com a Lei dos Serviços Digitais (DSA) - Zuki Apps. Identificação do comerciante, direitos do consumidor e conformidade com a UE.',
    website: 'Site',
    applications: 'Aplicativos',
    fullManual: 'Manual completo na página do app',
  },
  ru: {
    terms: 'Условия использования {app}. Ознакомьтесь с правилами и условиями использования приложения.',
    deleteAccountTitle: 'Как удалить аккаунт {app}',
    deleteAccount: 'Как удалить аккаунт {app}, что будет удалено и сколько времени это займёт.',
    deleteDataTitle: 'Удаление данных - {app}',
    deleteData: 'Как удалить свои данные в {app}: пошаговая инструкция и что именно удаляется.',
    dsa: 'Соблюдение Закона о цифровых услугах (DSA) - Zuki Apps. Сведения о продавце, права потребителей и соответствие нормам ЕС.',
    website: 'Сайт',
    applications: 'Приложения',
    fullManual: 'Полное руководство на странице приложения',
  },
  ja: {
    terms: '{app} の利用規約です。アプリのご利用条件をご確認ください。',
    deleteAccountTitle: '{app} アカウントの削除方法',
    deleteAccount: '{app} アカウントの削除方法、削除される内容、完了までの期間をご案内します。',
    deleteDataTitle: 'データの削除 - {app}',
    deleteData: '{app} のデータを削除する手順と、削除される内容をご案内します。',
    dsa: 'デジタルサービス法(DSA)への対応 - Zuki Apps。事業者情報、消費者の権利、EU 法令への準拠についてご案内します。',
    website: 'ウェブサイト',
    applications: 'アプリ',
    fullManual: 'アプリページの詳しい使い方ガイド',
  },
  ko: {
    terms: '{app} 서비스 약관입니다. 앱 이용 조건을 확인하세요.',
    deleteAccountTitle: '{app} 계정 삭제 방법',
    deleteAccount: '{app} 계정 삭제 방법과 삭제되는 데이터, 소요 기간을 안내합니다.',
    deleteDataTitle: '데이터 삭제 - {app}',
    deleteData: '{app}에서 데이터를 삭제하는 단계별 방법과 삭제되는 항목을 안내합니다.',
    dsa: '디지털 서비스법(DSA) 준수 - Zuki Apps. 판매자 정보, 소비자 권리, EU 규정 준수 안내입니다.',
    website: '웹사이트',
    applications: '앱',
    fullManual: '앱 페이지의 전체 사용 설명서',
  },
  zh: {
    terms: '{app} 服务条款。请阅读使用本应用的条款和条件。',
    deleteAccountTitle: '如何删除 {app} 账户',
    deleteAccount: '如何删除 {app} 账户、会删除哪些内容以及需要多长时间。',
    deleteDataTitle: '删除数据 - {app}',
    deleteData: '如何删除 {app} 中的数据:分步说明以及会移除的内容。',
    dsa: '《数字服务法》(DSA) 合规 - Zuki Apps。经营者信息、消费者权利和欧盟合规说明。',
    website: '网站',
    applications: '应用',
    fullManual: '应用页面上的完整使用手册',
  },
};

export function legalCopy(locale: string, key: keyof LegalCopy, app = ''): string {
  return (COPY[locale] ?? COPY.en)[key].replaceAll('{app}', app);
}
