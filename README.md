# vue3-drag-tree-table

基于 Vue 3 的可拖拽树形表格组件，支持：

- 拖拽排序（支持同级/跨级控制）
- 固定表头
- 列宽拖拽调整
- checkbox 多选
- 自定义单元格和操作列
- 行高亮和行级扩展方法

## 致谢

本项目由 [`mafengwo/vue-drag-tree-table`](https://github.com/mafengwo/vue-drag-tree-table) 演进而来，感谢原作者 `yangjinkai` 的开源工作与设计思路。

## 安装

```bash
npm i vue3-drag-tree-table
```

## Vue 3 使用方式

### 全局注册

```js
import { createApp } from "vue";
import App from "./App.vue";
import DragTreeTable from "vue3-drag-tree-table";

createApp(App).use(DragTreeTable).mount("#app");
```

### 局部注册

```vue
<template>
  <dragTreeTable :data="treeData" :onDrag="onTreeDataChange" border fixed />
</template>

<script>
import DragTreeTable from "vue3-drag-tree-table";

export default {
  components: { DragTreeTable },
  data() {
    return {
      treeData: {
        columns: [],
        lists: []
      }
    };
  },
  methods: {
    onTreeDataChange(list) {
      this.treeData.lists = list;
    }
  }
};
</script>
```

## 参数

动态参数：

- `data`: 表格数据源
- `onDrag`: 拖拽完成回调
- `isdraggable`: 是否开启拖拽（默认 `true`）
- `beforeDragOver`: 拖拽悬停时的拦截函数

静态参数：

- `fixed`: 固定表头
- `height`: 表格高度（`fixed` 开启时生效）
- `border`: 是否显示边框
- `resize`: 是否允许列宽调整
- `onlySameLevelCanDrag`: 仅允许同级拖拽
- `hightRowChange`: 拖拽后高亮变更行

## 组件实例方法

通过 `ref` 获取组件实例可使用以下方法：

- `DelById(id)`
- `ZipAll()`
- `OpenAll()`
- `GetLevelById(id)`
- `HighlightRow(id, isHighlight, deep)`
- `AddRow(parentId, rowData)`
- `EditRow(id, patchData)`
- `GetChildIds(id, deep)`

## 数据结构

`data` 接受一个对象，包含：

- `columns`: 表头配置数组
- `lists`: 树形数据数组
- `custom_field`: 自定义字段映射（可选）

`custom_field` 支持字段：

```js
{
  id: "id",
  order: "order",
  lists: "lists",
  parent_id: "parent_id"
}
```

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 测试

```bash
npm run test
```
