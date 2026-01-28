// ========================================
// Staff Support Application - Mock Data
// ========================================

// スタッフデータ
const staffData = [
  { id: 1, name: '山田', initial: '山', role: 'storeManager' },
  { id: 2, name: '佐藤', initial: '佐', role: 'staff' },
  { id: 3, name: '鈴木', initial: '鈴', role: 'staff' },
  { id: 4, name: '田中', initial: '田', role: 'admin' },
  { id: 5, name: '伊藤', initial: '伊', role: 'manager' },
  { id: 6, name: '渡辺', initial: '渡', role: 'staff' },
];

// 現在のユーザー（デモ用）
const currentUser = staffData[0];

// アプリ設定（管理者が変更可能）
const appSettings = {
  companyLogoUrl: '../images/company-logo.png',  // 会社ロゴ画像のURL
  companyName: 'サロン'  // 会社名（将来的に使用）
};

// お知らせデータ
const announcementsData = [
  {
    id: 1,
    title: '年末年始の営業時間について',
    body: '年末年始の営業時間が変更となります。\n\n12月30日（火）〜 1月3日（土）は休業とさせていただきます。\n1月4日（日）より通常営業となります。\n\nお客様へのご案内は各自お願いいたします。',
    importance: 'high',
    authorId: 4,
    createdAt: '2026-01-15T10:00:00',
    readBy: [1, 2, 3],
    isDeleted: false
  },
  {
    id: 2,
    title: '新メニュー「リラックスヘッドスパ」導入のお知らせ',
    body: '2月1日より新メニュー「リラックスヘッドスパ」を導入します。\n\n施術時間：30分\n価格：¥4,500\n\nマニュアルは別途アップロードいたしますので、事前に確認をお願いします。',
    importance: 'medium',
    authorId: 1,
    createdAt: '2026-01-14T14:30:00',
    readBy: [2, 5],
    isDeleted: false
  },
  {
    id: 3,
    title: '備品の補充について',
    body: 'シャンプー、コンディショナーの在庫が少なくなっています。\n\n発注済みですが、届くまで節約してお使いください。\n\n届き次第、改めてお知らせします。',
    importance: 'low',
    authorId: 2,
    createdAt: '2026-01-13T09:15:00',
    readBy: [1, 3, 4, 5, 6],
    isDeleted: false
  },
  {
    id: 4,
    title: '接客マナー研修のお知らせ',
    body: '来月、接客マナー研修を実施します。\n\n日時：2月15日（日）10:00〜12:00\n場所：本店ミーティングルーム\n\n全員参加でお願いします。',
    importance: 'medium',
    authorId: 4,
    createdAt: '2026-01-12T16:00:00',
    readBy: [1, 2],
    isDeleted: false
  },
  {
    id: 5,
    title: '駐車場利用ルールの再確認',
    body: '駐車場の利用について改めてお願いです。\n\nスタッフは必ず奥の駐車スペースを使用し、お客様用のスペースには駐車しないようにしてください。\n\nよろしくお願いします。',
    importance: 'low',
    authorId: 1,
    createdAt: '2026-01-10T11:00:00',
    readBy: [2, 3, 4, 5, 6],
    isDeleted: false
  }
];

// マニュアルカテゴリー（マニュアルグループを刷新）
const manualCategories = [
  { id: 1, name: '施術・トーク', color: 'group-1', order: 1, cssClass: 'category-section--treatment' },
  { id: 2, name: '日常業務', color: 'group-2', order: 2, cssClass: 'category-section--daily' },
  { id: 3, name: 'オープン・締め', color: 'group-3', order: 3, cssClass: 'category-section--openclose' }
];

// マニュアルデータ
const manualsData = [
  // 施術・トーク
  {
    id: 1,
    title: 'カット施術の基本',
    subtitle: 'カウンセリングから仕上げまでの流れ',
    thumbnail: null,
    body: 'カット施術の基本的な流れと注意点について説明します。\n\n1. カウンセリング\n- お客様の希望を丁寧に聞く\n- 髪質・クセを確認\n\n2. シャンプー\n- 温度確認を必ず行う\n\n3. カット\n- ブロッキングは丁寧に\n\n4. 仕上げ\n- スタイリング方法をお伝えする',
    categoryId: 1,
    orderInCategory: 1,
    lastUpdatedAt: '2025-11-20T10:00:00',
    isDeleted: false
  },
  {
    id: 2,
    title: 'カラーリング手順',
    subtitle: '薬剤の配合・塗布・時間管理',
    thumbnail: null,
    body: 'カラーリングの手順と薬剤の取り扱いについて。\n\n【事前準備】\n- アレルギーチェック確認\n- 保護クリーム塗布\n\n【施術】\n- 薬剤配合は正確に\n- 塗布は根元から\n- 時間管理を徹底',
    categoryId: 1,
    orderInCategory: 2,
    lastUpdatedAt: '2025-12-05T14:30:00',
    isDeleted: false
  },
  {
    id: 3,
    title: 'お客様への声かけ例',
    subtitle: '来店時・施術中・お見送りの定型フレーズ',
    thumbnail: null,
    body: '場面ごとの声かけ例をまとめました。\n\n【来店時】\n「いらっしゃいませ、ご予約の○○様でしょうか」\n\n【施術中】\n「力加減はいかがですか？」\n「温度は大丈夫ですか？」\n\n【お見送り】\n「ありがとうございました、またお待ちしております」',
    categoryId: 1,
    orderInCategory: 3,
    lastUpdatedAt: '2025-10-15T09:00:00',
    isDeleted: false
  },

  // 日常業務
  {
    id: 4,
    title: '電話対応マニュアル',
    subtitle: '受電・予約受付の基本ルール',
    thumbnail: null,
    body: '電話対応の基本ルール。\n\n【受電時】\n「お電話ありがとうございます、○○サロンです」\n\n【予約受付】\n- お名前\n- ご希望日時\n- メニュー\n- 連絡先\n\nを必ず確認',
    categoryId: 2,
    orderInCategory: 1,
    lastUpdatedAt: '2025-09-10T11:00:00',
    isDeleted: false
  },
  {
    id: 5,
    title: '予約システム操作方法',
    subtitle: '新規・変更・キャンセルの手順',
    thumbnail: null,
    body: '予約システムの基本操作について。\n\n新規予約：画面右上の「+」ボタン\n予約変更：該当枠をタップ→編集\n予約キャンセル：該当枠をタップ→削除',
    categoryId: 2,
    orderInCategory: 2,
    lastUpdatedAt: '2026-01-08T16:00:00',
    isDeleted: false
  },
  {
    id: 6,
    title: '清掃チェックリスト',
    subtitle: '毎日確認する清掃項目一覧',
    thumbnail: null,
    body: '日々の清掃項目。\n\n□ フロア掃除\n□ 鏡の拭き掃除\n□ シャンプー台清掃\n□ トイレ清掃\n□ ゴミ回収\n□ タオル交換',
    categoryId: 2,
    orderInCategory: 3,
    lastUpdatedAt: '2025-08-22T10:30:00',
    isDeleted: false
  },

  // オープン・締め
  {
    id: 7,
    title: 'オープン作業手順',
    subtitle: '開店前にやることリスト',
    thumbnail: null,
    body: '開店前の作業手順。\n\n1. 解錠・照明ON\n2. 空調ON\n3. 清掃確認\n4. タオル・備品確認\n5. 予約確認\n6. レジ開け',
    categoryId: 3,
    orderInCategory: 1,
    lastUpdatedAt: '2025-07-15T08:00:00',
    isDeleted: false
  },
  {
    id: 8,
    title: '締め作業手順',
    subtitle: '閉店後にやることリスト',
    thumbnail: null,
    body: '閉店後の作業手順。\n\n1. レジ締め\n2. 売上記録\n3. 清掃（フロア・トイレ）\n4. 電源OFF確認\n5. 戸締り確認\n6. 施錠',
    categoryId: 3,
    orderInCategory: 2,
    lastUpdatedAt: '2025-07-15T08:00:00',
    isDeleted: false
  },
  {
    id: 9,
    title: 'レジ操作マニュアル',
    subtitle: '開け作業・締め作業の手順',
    thumbnail: null,
    body: 'レジの基本操作。\n\n【開け作業】\n- 釣り銭確認\n- レジ起動\n\n【締め作業】\n- 集計出力\n- 現金確認\n- 売上報告入力',
    categoryId: 3,
    orderInCategory: 3,
    lastUpdatedAt: '2025-12-01T15:00:00',
    isDeleted: false
  }
];


// 在庫カテゴリー
const inventoryCategories = [
  { id: 1, name: 'ヘアケア', order: 1 },
  { id: 2, name: 'カラー剤', order: 2 },
  { id: 3, name: 'タオル・クロス', order: 3 },
  { id: 4, name: '消耗品', order: 4 }
];

// 在庫データ
const inventoryData = [
  {
    id: 1,
    name: 'シャンプー（業務用）',
    categoryId: 1,
    orderInCategory: 1,
    count: 3,
    unit: '本',
    thresholdLow: 5,
    thresholdCritical: 2,
    orderQuantity: 10,
    orderStatus: 'arrived',
    orderStatusUpdatedAt: null,
    isDeleted: false
  },
  {
    id: 2,
    name: 'コンディショナー（業務用）',
    categoryId: 1,
    orderInCategory: 2,
    count: 4,
    unit: '本',
    thresholdLow: 5,
    thresholdCritical: 2,
    orderQuantity: 10,
    orderStatus: 'ordering',
    orderStatusUpdatedAt: '1/14',
    isDeleted: false
  },
  {
    id: 3,
    name: 'カラー剤 ブラウン系',
    categoryId: 2,
    orderInCategory: 1,
    count: 8,
    unit: '本',
    thresholdLow: 5,
    thresholdCritical: 3,
    orderQuantity: 15,
    orderStatus: 'arrived',
    orderStatusUpdatedAt: null,
    isDeleted: false
  },
  {
    id: 4,
    name: 'カラー剤 アッシュ系',
    categoryId: 2,
    orderInCategory: 2,
    count: 2,
    unit: '本',
    thresholdLow: 5,
    thresholdCritical: 3,
    orderQuantity: 15,
    orderStatus: 'ordering',
    orderStatusUpdatedAt: '1/15',
    isDeleted: false
  },
  {
    id: 5,
    name: 'フェイスタオル',
    categoryId: 3,
    orderInCategory: 1,
    count: 50,
    unit: '枚',
    thresholdLow: 30,
    thresholdCritical: 20,
    orderQuantity: 50,
    orderStatus: 'arrived',
    orderStatusUpdatedAt: null,
    isDeleted: false
  },
  {
    id: 6,
    name: 'カットクロス',
    categoryId: 3,
    orderInCategory: 2,
    count: 8,
    unit: '枚',
    thresholdLow: 5,
    thresholdCritical: 3,
    orderQuantity: 10,
    orderStatus: 'arrived',
    orderStatusUpdatedAt: null,
    isDeleted: false
  },
  {
    id: 7,
    name: 'ゴム手袋（M）',
    categoryId: 4,
    orderInCategory: 1,
    count: 15,
    unit: '箱',
    thresholdLow: 10,
    thresholdCritical: 5,
    orderQuantity: 20,
    orderStatus: 'arrived',
    orderStatusUpdatedAt: null,
    isDeleted: false
  },
  {
    id: 8,
    name: 'ゴム手袋（L）',
    categoryId: 4,
    orderInCategory: 2,
    count: 4,
    unit: '箱',
    thresholdLow: 10,
    thresholdCritical: 5,
    orderQuantity: 20,
    orderStatus: 'arrived',
    orderStatusUpdatedAt: null,
    isDeleted: false
  },
  {
    id: 9,
    name: 'ティッシュペーパー',
    categoryId: 4,
    orderInCategory: 3,
    count: 20,
    unit: '箱',
    thresholdLow: 15,
    thresholdCritical: 10,
    orderQuantity: 30,
    orderStatus: 'arrived',
    orderStatusUpdatedAt: null,
    isDeleted: false
  },
  {
    id: 10,
    name: 'アルミホイル',
    categoryId: 4,
    orderInCategory: 4,
    count: 6,
    unit: 'ロール',
    thresholdLow: 5,
    thresholdCritical: 3,
    orderQuantity: 10,
    orderStatus: 'arrived',
    orderStatusUpdatedAt: null,
    isDeleted: false
  }
];

// われわれページ用データ
const aboutData = {
  message: 'わたしたちは、お客様一人ひとりの「なりたい」を叶えるパートナーです。\n\n技術だけでなく、心からのおもてなしで、サロンを訪れるすべての方に特別な時間を提供します。',
  goals: '1. お客様の期待を超える体験を提供する\n2. チームで学び、成長し続ける\n3. 安心して働ける環境をつくる',
  roles: [
    { id: 1, name: '店舗運営', assigneeId: 1, description: '' },
    { id: 2, name: '在庫管理', assigneeId: 2, description: '発注タイミングを意識' },
    { id: 3, name: '予約管理', assigneeId: 3, description: '' },
    { id: 4, name: '研修担当', assigneeId: 4, description: '新人フォローを中心に' },
    { id: 5, name: '清掃担当', assigneeId: 5, description: '' },
    { id: 6, name: 'SNS運用', assigneeId: 6, description: '週1回以上の投稿目標' }
  ]
};

// ヘルパー関数
function getStaffById(id) {
  return staffData.find(s => s.id === id);
}

function getAnnouncementById(id) {
  return announcementsData.find(a => a.id === id && !a.isDeleted);
}

function getManualById(id) {
  return manualsData.find(m => m.id === id && !m.isDeleted);
}

function getAllManuals() {
  return manualsData
    .filter(m => !m.isDeleted)
    .sort((a, b) => {
      const catA = manualCategories.find(c => c.id === a.categoryId);
      const catB = manualCategories.find(c => c.id === b.categoryId);
      const catOrderA = catA ? catA.order : 999;
      const catOrderB = catB ? catB.order : 999;
      if (catOrderA !== catOrderB) return catOrderA - catOrderB;
      return (a.orderInCategory || 0) - (b.orderInCategory || 0);
    });
}

function getManualCategories() {
  return manualCategories
    .slice()
    .sort((a, b) => a.order - b.order);
}

function getManualsByCategory() {
  const categories = getManualCategories();
  return categories.map(cat => ({
    ...cat,
    items: manualsData
      .filter(m => !m.isDeleted && m.categoryId === cat.id)
      .sort((a, b) => (a.orderInCategory || 0) - (b.orderInCategory || 0))
  }));
}

function getInventoryStatus(item) {
  if (item.count <= item.thresholdCritical) return 'critical';
  if (item.count <= item.thresholdLow) return 'low';
  return 'ok';
}

function getAllInventory() {
  return inventoryData
    .filter(i => !i.isDeleted)
    .sort((a, b) => {
      // Sort by category order first, then by order within category
      const catA = inventoryCategories.find(c => c.id === a.categoryId);
      const catB = inventoryCategories.find(c => c.id === b.categoryId);
      const catOrderA = catA ? catA.order : 999;
      const catOrderB = catB ? catB.order : 999;
      if (catOrderA !== catOrderB) return catOrderA - catOrderB;
      return (a.orderInCategory || 0) - (b.orderInCategory || 0);
    });
}

function getInventoryByCategory() {
  const categories = inventoryCategories
    .slice()
    .sort((a, b) => a.order - b.order);

  return categories.map(cat => ({
    ...cat,
    items: inventoryData
      .filter(i => !i.isDeleted && i.categoryId === cat.id)
      .sort((a, b) => (a.orderInCategory || 0) - (b.orderInCategory || 0))
  }));
}

function getAllCategories() {
  return inventoryCategories
    .slice()
    .sort((a, b) => a.order - b.order);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${month}月${day}日`;
}

// ページ別編集権限データ
const pagePermissions = {
  announcements: {
    allowedUsers: [],      // 個人指定: ユーザーIDの配列
    allowedRoles: ['all']  // グループ指定: 'all', 'manager', 'staff', 'poster'
  },
  manuals: {
    allowedUsers: [],
    allowedRoles: ['manager']
  },
  inventory: {
    allowedUsers: [],
    allowedRoles: ['all']
  },
  about: {
    allowedUsers: [],
    allowedRoles: []  // 管理者のみ（デフォルト）
  }
};

// 権限チェック関数
function hasEditPermission(pageName, userId = currentUser.id) {
  const user = staffData.find(s => s.id === userId);
  if (!user) return false;

  // 管理者は常に全権限
  if (user.role === 'admin') return true;

  // 店長・マネージャーも全権限
  if (user.role === 'manager') return true;

  const perm = pagePermissions[pageName];
  if (!perm) return false;

  // 個人指定で許可されているか
  if (perm.allowedUsers.includes(userId)) return true;

  // グループ指定で許可されているか
  if (perm.allowedRoles.includes('all')) return true;
  if (perm.allowedRoles.includes(user.role)) return true;

  return false;
}

// お知らせ個別の編集権限チェック（投稿者チェック含む）
function hasAnnouncementEditPermission(announcement, userId = currentUser.id) {
  const user = staffData.find(s => s.id === userId);
  if (!user) return false;

  // 管理者・店長は常に全権限
  if (user.role === 'admin' || user.role === 'manager') return true;

  const perm = pagePermissions.announcements;
  if (!perm) return false;

  // 個人指定で許可されているか
  if (perm.allowedUsers.includes(userId)) return true;

  // グループ指定で許可されているか
  if (perm.allowedRoles.includes('all')) return true;
  if (perm.allowedRoles.includes(user.role)) return true;

  // 投稿者権限チェック: 投稿者本人のみ自分の投稿を編集可能
  if (perm.allowedRoles.includes('poster') && announcement.authorId === userId) return true;

  return false;
}

// 権限設定を更新
function updatePagePermission(pageName, allowedUsers, allowedRoles) {
  if (pagePermissions[pageName]) {
    pagePermissions[pageName].allowedUsers = allowedUsers || [];
    pagePermissions[pageName].allowedRoles = allowedRoles || [];
  }
}

// 全スタッフを取得
function getAllStaff() {
  return staffData.slice();
}

// データをグローバルに公開
window.AppData = {
  staff: staffData,
  currentUser,
  settings: appSettings,
  announcements: announcementsData,
  manualCategories,
  manuals: manualsData,
  inventoryCategories,
  inventory: inventoryData,
  about: aboutData,
  pagePermissions,
  helpers: {
    getStaffById,
    getAnnouncementById,
    getManualById,
    getAllManuals,
    getManualCategories,
    getManualsByCategory,
    getInventoryStatus,
    getAllInventory,
    getInventoryByCategory,
    getAllCategories,
    formatDate,
    hasEditPermission,
    hasAnnouncementEditPermission,
    updatePagePermission,
    getAllStaff
  }
};
