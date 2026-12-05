# 10:00 后补抓（Asia/Shanghai）

抓取时间：2026-12-05 10:01:01–10:01:14（Asia/Shanghai）。

## 与开赛前字节对比
- rules API /api/content: pre 26163 1471471add2dfc1c / post 26163 1471471add2dfc1c → 相同
- event home: pre 24342 05558b9c613d6487 / post 24342 05558b9c613d6487 → 相同
- app.js?v=55: pre 51912 d17d278f52a3eb4f / post 51912 d17d278f52a3eb4f → 相同

## /api/content
- meta.updatedAt pre=2026-12-04T16:16:27.199306Z post=2026-12-04T16:16:27.199306Z
- contentRevision pre=2026-11-05-benefits-token-mobile post=2026-11-05-benefits-token-mobile
- announcement: 报名通道 11 月 5 日正式开启｜湾区共创季等你入局
- support.apiNote post=''
- phases[1] submission status=待开放 startAt=2026-12-05T10:00:00+08:00 endAt=2026-12-07T10:00:00+08:00
- phases[1] ctaUrl=https://www.zhihu.com/hackathon?activity_code=zhihu_hackathon_2026_p3
- FAQ count=11
- 相对开赛前 JSON 差异条数: 0

## 规则站 HTML
- 新出现的 href/src/url: 无
- title: ['<title>知乎黑客松 S3 · 湾区共创季</title>']

## 提交页壳（需登录，以下仅为静态/内嵌线索）
- size=30459 title=['<title data-rh="true">知乎 - 知乎</title>']
- kw 作品提交: 0
- kw 创建队伍: 0
- kw App ID: 0
- kw App Key: 0
- kw OAuth: 0
- kw 计划书: 0
- kw 体验链接: 0
- kw 演示视频: 0
- kw 赛道: 0
- kw activity_code: 2
- kw login: 6
- urls sample:
   https://static.zhihu.com/heifetz/chunks/main-hackathon-routes.62bdd4981bd4ec4318d4.js
   https://static.zhihu.com/heifetz/main-hackathon-routes.216a26f4.79341ab8db16f2b04076.css

## 官方 Skill zip
- size=145646
- files=30
   zhihu/SKILL.md
   zhihu/manifest.json
   zhihu/references/hackathon.md
- zip manifest: {"package": "zhihu-cli-skill", "version": "0.8.0", "skill": "zhihu", "cli": {"min_version": "0.7.0", "update_manifest_url": "https://developer-cdn.zhihu.com/zhihu-cli/releases/stable/manifest.json", "platforms": ["darwin-arm64", "darwin-amd64", "windows-amd64", "linux-amd64", "linux-arm64"]}}
- cdn manifest.json keys: ['schema_version', 'generated_at', 'cli', 'skill']
- cdn manifest excerpt: {"schema_version": 1, "generated_at": "2026-12-03T09:12:28Z", "cli": {"latest_version": "0.7.0", "artifacts": {"darwin-amd64": {"url": "https://developer-cdn.zhihu.com/zhihu-cli/releases/stable/cli/0.7.0/zhihu-cli-0.7.0-darwin-amd64.tar.gz", "sha256": "186b484289b6c39ee3a12a5b48166442a09e631c777c566c340c4c5c962c66cc", "size": 3183651}, "darwin-arm64": {"url": "https://developer-cdn.zhihu.com/zhihu-cli/releases/stable/cli/0.7.0/zhihu-cli-0.7.0-darwin-arm64.tar.gz", "sha256": "f5b66f3e8dc20484833d18f3913b0dce4e39498e4a5adbd6bab0b966a6707fde", "size": 2944530}, "linux-amd64": {"url": "https://developer-cdn.zhihu.com/zhihu-cli/releases/stable/cli/0.7.0/zhihu-cli-0.7.0-linux-amd64.tar.gz", "sha256": "969e433d42cd6c6132628da417a335d6590f54703932621911532893b18bbcaa", "size": 3315502}, "linux-arm

## 直播/开幕式关键词扫描（postopen 文本）
- api-content.json: 开幕式×1, 直播×1, 视频号×1, 腾讯会议×1

## 仍需登录才能看到的内容
- 飞书技术指南 / Token 领取 / S3 开发者手册：HTTP 302 → accounts.feishu.cn 登录页，正文不可读。
- 提交页、报名页、AiWorks 项目广场、开放平台 profile/docs：返回知乎 SPA 壳，无表单字段、无工程包格式、无 OAuth App ID/Key。
- 公开页面在开赛后 1 分钟内未新增直播链接或新的提交字段说明。

## 官方 Skill 已升级到 0.8.0（重要）

稳定通道 zip（https://developer-cdn.zhihu.com/zhihu-cli/releases/stable/skill/zhihu-cli-skill.zip）现为 `zhihu-cli-skill` **0.8.0**，CLI 最低版本 0.7.0。CDN manifest `generated_at=2026-12-03T09:12:28Z`（北京时间 2026-12-03 17:12:28）。仓库里的 `reference/zhihu-cli-skill/` 仍是 0.7.5。

相对 0.7.5：
- **新增** `references/ai-works.md`、`ai-works-http.md`、`ai-works-dependencies.md`（源码包格式与部署约束的完整 API/流程）
- 变更：`SKILL.md`、`references/cli.md`、`scripts/run.sh`、`scripts/setup.sh`、`manifest.json`
- `hackathon.md` / `hackathon-oauth.md` / HTTP 开放接口文档 **未改**

完整 diff 与文件副本在 `docs/official/skill-0.8.0/`。
