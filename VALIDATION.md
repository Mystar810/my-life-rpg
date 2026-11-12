# v0.4 验证记录

- 主脚本通过 `node --check`。
- 4.0 结构回归脚本通过，覆盖默认任务筛选、日程排序及 07:00 分界、未排期顺延、成长图标、龙与宝箱、rewardId、月热力图、四象限、自定义成就、上期对比和趋势切换。
- Service Worker 缓存升级为 `my-life-rpg-v4`，并包含 `v4.css`。
- 保持 `myLifeRpgV1` 存档键；4.0 只新增 `customAchievements`、`achievementHistory` 和 `schemaVersion: 4`。
- 已完成 ZIP 完整性检查。

本运行环境阻止 Chromium 创建本地进程套接字，因此未执行自动截图。发布前建议在手机和电脑各打开一次，重点核对日程长列表、四象限和旧存档云同步。
