# 更新日志
从2.0.7开始，所有的版本更新将会列在这里

## [3.0.0] - 2026-04-09
### Added
- 新增 Vue 3 版本包 `vue3-drag-tree-table`
- 新增 Vite 构建与开发环境
- 新增基础类型声明 `index.d.ts`
- 新增 Vitest 测试入口（可扩展）

### Changed
- 组件安装方式升级为 Vue 3 `app.use(...)`
- 示例工程升级到 `vue-router@4`
- 文档重写并补充 Vue 3 用法与发布说明

### Fixed
- 移除 Vue 2 专属 `$set`，改为 Vue 3 兼容的数据更新方式
- 修复拖拽过程中潜在的空引用问题
- 增加全局事件解绑，避免重复挂载导致的监听器泄漏

### Thanks
- 感谢原项目作者 `yangjinkai` 及贡献者


## [2.0.7] - 2019-11-26
### Added
- beforeDragOver方法，动态控制某些行是否可以拖拽，使用方法参见[这里](https://www.mofazhuan.com/2019/11/15/vue-drag-tree-table%20Demo/#%E5%8A%A8%E6%80%81%E6%8E%A7%E5%88%B6%E6%98%AF%E5%90%A6%E5%8F%AF%E4%BB%A5%E6%8B%96%E6%8B%BD-DEMO 'vue-drag-tree-table')
- backgroundColor控制行的背景色

### Changed
- 
### Removed
- 

## [2.0.8] - 2019-11-29
### Added

### Changed
- 
### Removed
- 
### Fixed
修复了父容器定高出现滚动调导致拖拽错位问题，建议升级

## [2.1.0] - 2020-1-5
### Added
增加了AddRow,EditRow等本地增加修改数据方法
### Changed
- 
### Removed
- 
### Fixed
-

## [2.2.0] - 2021-03-15
### Added
- 详见PR，支持slot插槽 https://github.com/mafengwo/vue-drag-tree-table/pull/72

### Changed
- 
### Removed
- 
