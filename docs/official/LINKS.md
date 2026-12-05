# 知乎黑客松 S3 官方入口与抓取记录（开赛前快照）

抓取时间：2026-12-05 09:34–09:37（Asia/Shanghai）。权威数据源为规则站 `/api/content`（`updatedAt` 2026-12-04T16:16:27.199306Z，即北京时间 2026-12-05 00:16:27）。页面多为 JS 渲染，以下「需登录」页未能读到表单字段或正文。

## 公开官方入口

- 规则站 / 赛事指南：https://hackathon-s3.event.zhihu.com/
- 规则站数据 API：https://hackathon-s3.event.zhihu.com/api/content
- 报名（已于 12-04 23:59 关闭）：https://www.zhihu.com/hackathon/register?activity_code=zhihu_hackathon_2026_p3
- 组队 + 作品提交（同一页，需知乎登录）：https://www.zhihu.com/hackathon?activity_code=zhihu_hackathon_2026_p3
- 看山工作台 Token 登记：$800，登录知乎后登记，约 24 小时开通：https://kstation-token.event.zhihu.com/
- 官方 Skill 下载：https://developer-cdn.zhihu.com/zhihu-cli/releases/stable/skill/zhihu-cli-skill.zip （仓库已存 v0.7.5）
- 刘看山素材包：https://zhstatic.zhihu.com/skill/application/beb7-261112/kanshan_material.zip
- 三视图（站内静态）：https://hackathon-s3.event.zhihu.com/assets/kanshan-three-views.zip
- 开放平台：https://developer.zhihu.com/
- Access Secret / 用量：https://developer.zhihu.com/profile
- 文档中心：https://developer.zhihu.com/docs
- AiWorks 项目广场：https://www.zhihu.com/project-square
- CloudBase：https://tcb.cloud.tencent.com/
- 赛事联系邮箱：hackathon@zhihu.com
- 开放平台邮箱：openplatform@zhihu.com
- 官方话题：https://www.zhihu.com/topic/2030375518797653433
- 官方小助手二维码：https://hackathon-s3.event.zhihu.com/assets/official-assistant-qr.png

## 需飞书登录（本机 curl 均 302 到 login.feishu.cn，随后超时，正文不可读）

- 技术指南（必读）：https://rcnmkynuc7as.feishu.cn/wiki/WrJswoU8EiFbkzkzSuWcl9iDnom
- Token 领取 / 创作支持：https://pcnsiq9mmnww.feishu.cn/wiki/KLxLwLugqiSqWIk0ekjcDMQhn0c
- S3 开发者手册（含刘看山附件）：https://pcnsiq9mmnww.feishu.cn/wiki/W1DVwHiJSigXq1k6ys7cHTuOnBe

## 需知乎登录 / JS 渲染（拿到的是壳页面，无提交表单字段、无工程包格式）

- 组队与提交页、AiWorks 项目广场、开放平台 profile/docs

## 开幕式 / 直播

公开规则站、`/api/content` 与 `app.js?v=55` 中均未发现直播、视频号、腾讯会议或回放链接。官方 Skill 仍写「线上开幕式、API 使用讲解及作品提交开启：12 月 5 日 10:00」。直播入口可能只在官方社群 / 小助手通知中，需用户在群里确认。

## 本目录文件

- `api-content-2026-12-05-preopen.json` 开赛前直播 API
- `live-api-extract-preopen.txt` FAQ / 权益 / 组队条文摘录
- `diff-vs-archive-2026-11-25.txt` 相对仓库 `reference/rules-site-content.json` 的变更
- `event-home-preopen.html` 规则站 HTML 壳
- `kstation-token-visible-preopen.txt` Token 页可见文案
- `postopen-refetch.md` 10:00 后补抓（若已生成）

## 10:00 后补抓
见 `postopen-refetch.md` 与 `api-content-2026-12-05-postopen.json`（2026-12-05 10:01 Asia/Shanghai）。
