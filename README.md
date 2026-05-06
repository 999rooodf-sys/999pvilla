# 999.Rod Hotel Villa OS v14 接口修复完整版

这版基于我们之前完善的 UI 版本，合并 Codex 修复后的 Cloudflare Pages Functions 接口。

## 重点修复
- 修复 `POST /api/orders` 405 问题。
- `/functions/api/orders.js` 使用统一 `onRequest` 入口，支持 GET / POST / OPTIONS。
- `/functions/api/orders/[id].js` 使用统一 `onRequest` 入口，支持 PUT / DELETE / OPTIONS。
- 新增 `functions/api/_shared.js`，统一 CORS、D1 获取、建表、迁移、字段转换。
- D1 表会自动兼容旧结构，并允许 guest_name / check_in / check_out 为空。
- 保存订单只强制要求 platform 平台来源。
- 前端错误提示包含 HTTP 状态、请求方式、接口路径和后端原因。

## 保留功能
- 首页收益定价系统。
- 订单登记。
- 订单中心。
- 系统后台。
- 管理员编辑订单。
- D1 云同步。
- 手机端布局优化。

## Cloudflare Pages 上传注意
上传解压后的根目录，必须看到：

```txt
index.html
styles.css
scripts.js
functions/
  api/
    _shared.js
    health.js
    orders.js
    orders/
      [id].js
      clear.js
```

D1 绑定变量名仍然是：`DB`
