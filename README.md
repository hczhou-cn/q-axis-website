# 质枢智造（Q-AXIS Industrial）企业宣传官网

面向先进制造业客户打造的企业级 Web 宣传主页，用于承载公司整体品牌形象与多产品矩阵，并重点展示与直连同目录下的旗舰产品 **QMS-DMS 质量体系文件文控系统**。

## 快速启动

```bash
cd company-website
pnpm install
pnpm dev
```

启动后访问：`http://localhost:5180`

## 构建生产版本

```bash
pnpm build
pnpm preview
```

## 快速定制您的公司品牌与产品信息

所有品牌名称、英文标识、联系方式、产品矩阵数据与 QMS-DMS 跳转地址均集中配置于：
- `src/data/siteConfig.ts`

修改 `BRAND_CONFIG` 与 `PRODUCT_MATRIX` 即可在 10 秒内替换为正式注册的公司名称、Logo 文案、电话/邮箱以及后续新增的工业软件产品。
