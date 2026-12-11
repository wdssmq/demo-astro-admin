export const categories = [
  { id: 1, name: "默认分类", alias: "default", order: 1, count: 128, url: "#" },
  { id: 2, name: "前端开发", alias: "frontend", order: 2, count: 96, url: "#" },
  { id: 3, name: "后端笔记", alias: "backend", order: 3, count: 74, url: "#" },
  { id: 4, name: "随笔", alias: "essay", order: 4, count: 51, url: "#" },
  { id: 5, name: "资源分享", alias: "share", order: 5, count: 33, url: "#" },
];

export const articles = [
  { id: 1024, title: "Z-BlogPHP 1.8 正式版更新说明", category: "默认分类", author: "拓源主题", date: "2026-12-10 09:32", comments: 12, status: "公开", top: true },
  { id: 1023, title: "Astro 静态后台原型的设计与实现", category: "前端开发", author: "沉冰浮水", date: "2026-12-08 14:20", comments: 8, status: "公开", top: false },
  { id: 1022, title: "PHP 8.4 环境下的兼容性记录", category: "后端笔记", author: "拓源主题", date: "2026-12-05 11:07", comments: 3, status: "草稿", top: false },
  { id: 1021, title: "写给新手的模板变量速查表", category: "资源分享", author: "橙色阳光", date: "2026-12-01 18:45", comments: 21, status: "公开", top: false },
  { id: 1020, title: "周末随笔：关于工具链的取舍", category: "随笔", author: "沉冰浮水", date: "2026-11-28 20:11", comments: 5, status: "公开", top: false },
  { id: 1019, title: "后台主题夜间模式适配记录", category: "前端开发", author: "拓源主题", date: "2026-11-26 10:03", comments: 2, status: "审核", top: false },
  { id: 1018, title: "站点迁移与数据备份实践", category: "后端笔记", author: "未寒", date: "2026-11-22 16:38", comments: 9, status: "公开", top: false },
  { id: 1017, title: "常见问题整理（持续更新）", category: "默认分类", author: "拓源主题", date: "2026-11-18 08:52", comments: 17, status: "公开", top: false },
];

export const pages = [
  { id: 32, title: "关于本站", author: "拓源主题", date: "2026-11-12 10:00", comments: 0, status: "公开" },
  { id: 31, title: "友情链接", author: "拓源主题", date: "2026-11-08 15:30", comments: 4, status: "公开" },
  { id: 30, title: "留言板", author: "沉冰浮水", date: "2026-10-29 09:12", comments: 26, status: "公开" },
  { id: 29, title: "服务条款", author: "拓源主题", date: "2026-10-20 17:44", comments: 0, status: "草稿" },
  { id: 28, title: "隐私保护说明", author: "拓源主题", date: "2026-10-18 11:21", comments: 1, status: "公开" },
  { id: 27, title: "站点地图", author: "拓源主题", date: "2026-10-02 08:05", comments: 0, status: "公开" },
];

export const tags = [
  { id: 86, name: "Z-BlogPHP", alias: "zblogphp", intro: "程序使用与开发相关" },
  { id: 85, name: "Astro", alias: "astro", intro: "静态站点构建记录" },
  { id: 84, name: "前端", alias: "frontend", intro: "界面、样式与交互" },
  { id: 83, name: "PHP", alias: "php", intro: "语言版本与运行环境" },
  { id: 82, name: "模板", alias: "template", intro: "后台主题与模板变量" },
  { id: 81, name: "随笔", alias: "essay", intro: "日常记录与想法" },
  { id: 80, name: "工具", alias: "tools", intro: "效率工具推荐" },
  { id: 79, name: "资源", alias: "resource", intro: "资料整理与分享" },
];

export const comments = [
  { id: 512, parent: 0, author: "ice", email: "ice@example.com", content: "这篇更新说明写得很清楚，升级过程很顺利。", post: 1024, date: "2026-12-10 12:14", checked: true },
  { id: 511, parent: 0, author: "唐朝", email: "tang@example.com", content: "夜间模式的配色能不能再柔和一点？", post: 1023, date: "2026-12-09 21:03", checked: true },
  { id: 510, parent: 511, author: "拓源主题", email: "admin@example.com", content: "下个版本会调整对比度，感谢反馈。", post: 1023, date: "2026-12-09 22:18", checked: true },
  { id: 509, parent: 0, author: "花晨月夕", email: "kfuu@example.com", content: "请问模板变量在哪里可以查完整列表？", post: 1021, date: "2026-12-07 09:45", checked: false },
  { id: 508, parent: 0, author: "zx.asd", email: "zx@example.com", content: "收藏了，期待后续文章。", post: 1020, date: "2026-12-04 16:22", checked: true },
  { id: 507, parent: 0, author: "zsx", email: "zsx@example.com", content: "备份实践那篇很有帮助。", post: 1018, date: "2026-11-30 13:57", checked: true },
  { id: 506, parent: 0, author: "游客", email: "guest@example.com", content: "链接失效了，麻烦看一下。", post: 1017, date: "2026-11-27 08:31", checked: false },
  { id: 505, parent: 0, author: "橙色阳光", email: "sun@example.com", content: "工具链取舍那段很认同。", post: 1017, date: "2026-11-25 19:40", checked: true },
];

export const uploads = [
  { id: 96, name: "dashboard-preview.png", author: "拓源主题", date: "2026-12-10 09:40", size: "248 KB", type: "image/png" },
  { id: 95, name: "backend-toyean.css", author: "拓源主题", date: "2026-12-08 15:12", size: "54 KB", type: "text/css" },
  { id: 94, name: "logo-light.svg", author: "沉冰浮水", date: "2026-12-05 11:26", size: "3 KB", type: "image/svg+xml" },
  { id: 93, name: "release-notes.pdf", author: "拓源主题", date: "2026-12-01 10:08", size: "1.2 MB", type: "application/pdf" },
  { id: 92, name: "site-backup.zip", author: "拓源主题", date: "2026-11-28 20:02", size: "18.6 MB", type: "application/zip" },
  { id: 91, name: "avatar.jpg", author: "橙色阳光", date: "2026-11-22 14:35", size: "46 KB", type: "image/jpeg" },
  { id: 90, name: "cheatsheet.md", author: "未寒", date: "2026-11-18 08:48", size: "12 KB", type: "text/markdown" },
  { id: 89, name: "appcentre-icon.svg", author: "拓源主题", date: "2026-11-12 16:19", size: "2 KB", type: "image/svg+xml" },
];

export const members = [
  { id: 1, level: "管理员", name: "拓源主题", alias: "admin", articles: 382, pages: 12, comments: 96, uploads: 88, status: "正常", god: true },
  { id: 2, level: "网站编辑", name: "沉冰浮水", alias: "wdssmq", articles: 216, pages: 6, comments: 54, uploads: 31, status: "正常", god: false },
  { id: 3, level: "作者", name: "橙色阳光", alias: "inull", articles: 128, pages: 2, comments: 21, uploads: 14, status: "正常", god: false },
  { id: 4, level: "协作者", name: "未寒", alias: "imzhou", articles: 74, pages: 1, comments: 12, uploads: 8, status: "正常", god: false },
  { id: 5, level: "评论者", name: "花晨月夕", alias: "kfuu", articles: 0, pages: 0, comments: 36, uploads: 0, status: "审核", god: false },
  { id: 6, level: "评论者", name: "游客", alias: "guest", articles: 0, pages: 0, comments: 3, uploads: 0, status: "禁止", god: false },
];

export const modules = [
  { id: 1, name: "最新文章", fileName: "post", source: "system", type: "ul", sidebar: "side1", count: 10 },
  { id: 2, name: "随机文章", fileName: "random", source: "system", type: "ul", sidebar: "side1", count: 8 },
  { id: 3, name: "最近评论", fileName: "comment", source: "system", type: "ul", sidebar: "side1", count: 8 },
  { id: 4, name: "分类目录", fileName: "catalog", source: "system", type: "ul", sidebar: "side2", count: 5 },
  { id: 5, name: "标签云", fileName: "tag", source: "system", type: "ul", sidebar: "side2", count: 20 },
  { id: 6, name: "友情链接", fileName: "link", source: "user", type: "ul", sidebar: "side2", count: 12 },
  { id: 7, name: "文章归档", fileName: "archives", source: "system", type: "ul", sidebar: "side3", count: 12 },
  { id: 8, name: "关于作者", fileName: "author", source: "theme", type: "div", sidebar: "side3", count: 1 },
];

export const themes = [
  { id: "tpure", name: "tpure", author: "拓源主题", version: "6.6", description: "简洁响应式的 Z-BlogPHP 前台主题", styles: ["style", "dark", "blue"], active: true, currentStyle: "style" },
  { id: "default", name: "default", author: "Z-BlogPHP", version: "1.8", description: "系统默认主题", styles: ["style"], active: false, currentStyle: "style" },
  { id: "baidu_news", name: "baidu_news", author: "Z-BlogPHP", version: "1.5", description: "资讯风格主题", styles: ["style", "red"], active: false, currentStyle: "style" },
  { id: "toyean_pro", name: "toyean_pro", author: "拓源主题", version: "2.1", description: "付费增强主题，含多种布局", styles: ["style", "card", "list"], active: false, currentStyle: "card" },
];

export const plugins = [
  { id: "AppCentre", name: "应用中心", version: "2.85", author: "Z-BlogPHP", date: "2026-11-20", note: "在线安装与更新应用", enabled: true, manage: true },
  { id: "UEditor", name: "UEditor 编辑器", version: "1.4", author: "Z-BlogPHP", date: "2025-08-12", note: "富文本编辑器", enabled: true, manage: false },
  { id: "AiChat", name: "AI 写作助手", version: "0.9", author: "拓源主题", date: "2026-12-02", note: "文章创作辅助", enabled: true, manage: true },
  { id: "CachedImage", name: "图片缓存", version: "1.2", author: "未寒", date: "2025-11-06", note: "远程图片本地化", enabled: false, manage: false },
  { id: "Sitemap", name: "站点地图", version: "2.0", author: "橙色阳光", date: "2026-01-18", note: "自动生成 sitemap.xml", enabled: true, manage: true },
  { id: "Statistic", name: "访问统计", version: "1.6", author: "zsx", date: "2025-06-30", note: "基础访问数据记录", enabled: false, manage: false },
  { id: "CommentNotify", name: "评论通知", version: "1.1", author: "沉冰浮水", date: "2026-03-14", note: "新评论邮件提醒", enabled: true, manage: true },
  { id: "BackupDb", name: "数据库备份", version: "1.3", author: "Z-BlogPHP", date: "2025-09-22", note: "定时备份数据库", enabled: false, manage: false },
];

export const apps = [
  { name: "AI 写作助手", author: "拓源主题", version: "0.9", note: "在文章编辑页生成标题与正文草稿", installed: true, icon: "ico-newpost" },
  { name: "图床管理", author: "沉冰浮水", version: "1.4", note: "集中管理远程图片资源", installed: true, icon: "ico-file" },
  { name: "SEO 优化", author: "橙色阳光", version: "2.2", note: "自动生成 meta 与结构化数据", installed: false, icon: "ico-setting" },
  { name: "访问统计", author: "zsx", version: "1.6", note: "轻量访问数据与来源分析", installed: false, icon: "ico-view" },
  { name: "表单助手", author: "未寒", version: "1.0", note: "留言与自定义表单管理", installed: false, icon: "ico-cmt" },
  { name: "站点备份", author: "Z-BlogPHP", version: "1.3", note: "一键备份站点与数据库", installed: true, icon: "ico-page" },
];

export const articleStatuses = ["公开", "草稿", "审核", "私人", "加锁"];
export const memberLevels = ["管理员", "网站编辑", "作者", "协作者", "评论者", "游客"];
export const memberStatuses = ["正常", "审核", "禁止"];
export const templates = ["index", "single", "page", "category", "tag"];
export const categoryOptions = categories.map((item) => item.name);

export const settingTabs = [
  {
    id: "basic_setting",
    label: "基本设置",
    fields: [
      { label: "站点地址", name: "ZC_BLOG_HOST", type: "text", value: "http://localhost/zbp18/", readonly: true },
      { label: "站点名称", name: "ZC_BLOG_NAME", type: "text", value: "Z-BlogPHP 测试站" },
      { label: "站点副标题", name: "ZC_BLOG_SUBNAME", type: "text", value: "Astro 后台原型演示" },
      { label: "版权信息", name: "ZC_BLOG_COPYRIGHT", type: "textarea", value: "© 2026 Z-BlogPHP 测试站" },
    ],
  },
  {
    id: "global_setting",
    label: "全局设置",
    fields: [
      { label: "时区", name: "ZC_TIME_ZONE_NAME", type: "select", value: "Asia/Shanghai", options: ["Asia/Shanghai", "UTC", "America/New_York"] },
      { label: "语言包", name: "ZC_BLOG_LANGUAGEPACK", type: "select", value: "zh-cn", options: ["zh-cn", "en-us", "zh-tw"] },
      { label: "访客 IP 来源", name: "ZC_USING_CDN_GUESTIP_TYPE", type: "select", value: "默认", options: ["默认", "CDN 头部", "代理头部"] },
      { label: "调试模式", name: "ZC_DEBUG_MODE", type: "checkbox", value: 1 },
      { label: "调试警告", name: "ZC_DEBUG_MODE_WARNING", type: "checkbox", value: 0 },
      { label: "附加安全校验", name: "ZC_ADDITIONAL_SECURITY", type: "checkbox", value: 1 },
      { label: "XML-RPC", name: "ZC_XMLRPC_ENABLE", type: "checkbox", value: 0 },
      { label: "关闭站点", name: "ZC_CLOSE_SITE", type: "checkbox", value: 0 },
    ],
  },
  {
    id: "page_setting",
    label: "页面设置",
    fields: [
      { label: "每页文章数", name: "ZC_DISPLAY_COUNT", type: "text", value: "10" },
      { label: "页码显示数", name: "ZC_PAGEBAR_COUNT", type: "text", value: "7" },
      { label: "搜索每页数", name: "ZC_SEARCH_COUNT", type: "text", value: "10" },
      { label: "显示子分类", name: "ZC_DISPLAY_SUBCATEGORYS", type: "checkbox", value: 1 },
      { label: "代码高亮", name: "ZC_SYNTAXHIGHLIGHTER_ENABLE", type: "checkbox", value: 1 },
    ],
  },
  {
    id: "comment_setting",
    label: "评论设置",
    fields: [
      { label: "每页评论数", name: "ZC_COMMENTS_DISPLAY_COUNT", type: "text", value: "20" },
      { label: "关闭评论", name: "ZC_COMMENT_TURNOFF", type: "checkbox", value: 0 },
      { label: "评论审核", name: "ZC_COMMENT_AUDIT", type: "checkbox", value: 1 },
      { label: "评论倒序", name: "ZC_COMMENT_REVERSE_ORDER", type: "checkbox", value: 0 },
      { label: "评论验证码", name: "ZC_COMMENT_VERIFY_ENABLE", type: "checkbox", value: 1 },
    ],
  },
  {
    id: "backend_setting",
    label: "后台设置",
    fields: [
      { label: "允许上传类型", name: "ZC_UPLOAD_FILETYPE", type: "text", value: "jpg,png,gif,svg,pdf,zip" },
      { label: "上传大小限制", name: "ZC_UPLOAD_FILESIZE", type: "text", value: "10485760" },
      { label: "后台每页数量", name: "ZC_MANAGE_COUNT", type: "text", value: "20" },
      { label: "后台主题", name: "ZC_BACKEND_ID", type: "select", value: "backend-toyean", options: ["backend-toyean", "backend-default"] },
      { label: "摘要取正文", name: "ZC_ARTICLE_INTRO_WITH_TEXT", type: "checkbox", value: 1 },
      { label: "允许批量删除", name: "ZC_POST_BATCH_DELETE", type: "checkbox", value: 1 },
      { label: "删除用户连带数据", name: "ZC_DELMEMBER_WITH_ALLDATA", type: "checkbox", value: 0 },
      { label: "旧版分类展示", name: "ZC_CATEGORY_MANAGE_LEGACY_DISPLAY", type: "checkbox", value: 0 },
      { label: "登录验证码", name: "ZC_LOGIN_VERIFY_ENABLE", type: "checkbox", value: 1 },
    ],
  },
  {
    id: "api_setting",
    label: "API 设置",
    fields: [
      { label: "启用 API", name: "ZC_API_ENABLE", type: "checkbox", value: 1 },
      { label: "启用限流", name: "ZC_API_THROTTLE_ENABLE", type: "checkbox", value: 0 },
      { label: "每分钟请求上限", name: "ZC_API_THROTTLE_MAX_REQS_PER_MIN", type: "text", value: "120" },
      { label: "API 每页数量", name: "ZC_API_DISPLAY_COUNT", type: "text", value: "10" },
    ],
  },
  {
    id: "ai_setting",
    label: "AI 设置",
    fields: [
      { label: "文本接口地址", name: "ZC_TEXT_AI_API_URL", type: "text", value: "https://api.example.com/v1/chat/completions" },
      { label: "文本接口密钥", name: "ZC_TEXT_AI_API_KEY", type: "text", value: "sk-********" },
      { label: "文本模型", name: "ZC_TEXT_AI_API_MODEL", type: "text", value: "gpt-4o-mini" },
      { label: "图片接口地址", name: "ZC_IMAGE_AI_API_URL", type: "text", value: "" },
      { label: "图片接口密钥", name: "ZC_IMAGE_AI_API_KEY", type: "text", value: "" },
      { label: "图片模型", name: "ZC_IMAGE_AI_API_MODEL", type: "text", value: "" },
      { label: "视频接口地址", name: "ZC_VIDEO_AI_API_URL", type: "text", value: "" },
      { label: "视频接口密钥", name: "ZC_VIDEO_AI_API_KEY", type: "text", value: "" },
      { label: "视频模型", name: "ZC_VIDEO_AI_API_MODEL", type: "text", value: "" },
    ],
  },
];

export const articleDraft = {
  id: 1024,
  type: "article",
  title: "Z-BlogPHP 1.8 正式版更新说明",
  alias: "zblogphp-18-release",
  tags: "Z-BlogPHP, 模板, 前端",
  content: "<p>本次更新带来了后台主题适配、编辑器增强与一系列细节修复。</p><p>建议所有用户在备份后升级。</p>",
  intro: "Z-BlogPHP 1.8 正式版更新内容一览。",
  category: "默认分类",
  status: "公开",
  template: "index",
  author: "拓源主题",
  date: "2026-12-10 09:32:00",
  top: "0",
  lock: "0",
};

export const categoryDraft = {
  id: 2,
  name: "前端开发",
  alias: "frontend",
  order: 2,
  parent: "默认分类",
  template: "category",
  logTemplate: "index",
  intro: "记录界面、样式与交互相关的开发笔记。",
  addNavbar: 1,
};

export const tagDraft = {
  id: 86,
  name: "Z-BlogPHP",
  alias: "zblogphp",
  template: "tag",
  intro: "程序使用与开发相关。",
  addNavbar: 0,
};

export const memberDraft = {
  id: 2,
  level: "网站编辑",
  status: "正常",
  name: "沉冰浮水",
  password: "",
  email: "wdssmq@qq.com",
  alias: "wdssmq",
  homePage: "https://www.wdssmq.com/",
  intro: "沉冰浮水，Z-BlogPHP 社区成员。",
  template: "author",
  avatar: "/assets/images/userimg.jpg",
};

export const moduleDraft = {
  id: 1,
  name: "最新文章",
  source: "system",
  fileName: "post",
  htmlId: "divPost",
  type: "ul",
  hideTitle: 0,
  noRefresh: 0,
  customContent: 0,
  maxLi: 10,
  links: [
    { href: "#", text: "Z-BlogPHP 1.8 正式版更新说明", target: "_self" },
    { href: "#", text: "Astro 静态后台原型的设计与实现", target: "_self" },
    { href: "#", text: "PHP 8.4 环境下的兼容性记录", target: "_blank" },
  ],
};
