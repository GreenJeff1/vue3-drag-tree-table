# vue3-drag-tree-table

Vue 3 版本的可拖拽树形表格组件，支持拖拽排序、固定表头、列宽调整、checkbox、多插槽自定义等能力。

![drag-tree-table](imgs/demo.gif)

## 致谢

本项目基于 [mafengwo/vue-drag-tree-table](https://github.com/mafengwo/vue-drag-tree-table) 迁移与增强，文档结构和示例说明参考了原项目，并补充了 Vue 3 使用方式。  
感谢原作者 `yangjinkai` 以及所有贡献者。

## 安装

```bash
npm i vue3-drag-tree-table
```

## 快速开始

```vue
<template>
  <dragTreeTable
    :data="treeData"
    :onDrag="onTreeDataChange"
    border
    fixed
    resize
  />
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

## Vue 3 注册方式

### 全局注册

```js
import { createApp } from "vue";
import App from "./App.vue";
import DragTreeTable from "vue3-drag-tree-table";

createApp(App).use(DragTreeTable).mount("#app");
```

### 局部注册

```js
import DragTreeTable from "vue3-drag-tree-table";

export default {
  components: {
    DragTreeTable
  }
};
```

## Props 参数

### 动态参数

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `Object` | - | 表格数据源（必须） |
| `onDrag` | `Function` | `() => {}` | 拖拽完成后的回调 |
| `isdraggable` | `Boolean` | `true` | 是否开启拖拽 |
| `beforeDragOver` | `Function` | - | 拖拽悬停拦截 `(curRow, targetRow, whereInsert) => boolean` |

### 静态参数

| 参数 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `fixed` | `Boolean \| String` | `false` | 固定表头 |
| `height` | `Number \| String` | `400` | 固定表头时的表体高度 |
| `border` | `Boolean \| String` | `false` | 显示边框 |
| `resize` | `Boolean \| String` | `false` | 支持列宽拖拽 |
| `onlySameLevelCanDrag` | `Boolean \| String` | `false` | 只允许同级拖拽，不改变层级 |
| `hightRowChange` | `Boolean \| String` | `false` | 拖拽后高亮变更行 |

## 事件

组件会触发 `drag` 事件：

```vue
<dragTreeTable
  :data="treeData"
  :onDrag="onTreeDataChange"
  @drag="onDragEvent"
/>
```

```js
methods: {
  onDragEvent(newList, curDragItem, targetItem, whereInsert) {
    console.log(newList, curDragItem, targetItem, whereInsert);
  }
}
```

## 插槽

支持按列 `type` 定义同名插槽，例如：

```vue
<dragTreeTable :data="treeData">
  <template #selection="{ row }">
    <b>{{ row.name }}</b>
  </template>

  <template #action="{ row }">
    <button @click="editRow(row)">编辑</button>
  </template>
</dragTreeTable>
```

## 组件实例方法

通过 `ref` 可调用下列方法：

| 方法 | 参数 | 说明 |
| --- | --- | --- |
| `DelById` | `id` | 删除指定行，返回新列表（需自行回写） |
| `ZipAll` | - | 折叠全部 |
| `OpenAll` | - | 展开全部 |
| `GetLevelById` | `id` | 获取行层级 |
| `HighlightRow` | `id, isHighlight = true, deep = false` | 高亮指定行（可递归子级） |
| `AddRow` | `parentId, rowData` | 在指定父节点下新增行 |
| `EditRow` | `id, patchData` | 编辑指定行 |
| `GetChildIds` | `id, deep = true` | 获取子节点 id 列表 |

## 数据结构

`data` 为对象，包含：

- `columns: []` 表头配置
- `lists: []` 树形数据
- `custom_field: {}` 自定义字段映射（可选）

### columns 配置

| 字段 | 必填 | 默认 | 可选值/类型 | 说明 |
| --- | --- | --- | --- | --- |
| `type` | 否 | `default` | `selection` `checkbox` `action` 或自定义 | 列类型 |
| `title` | 是 | - | `String` | 表头标题 |
| `field` | 否 | - | `String` | 单元格取值字段 |
| `width` | 否 | - | `Number` | 列宽 |
| `align` | 否 | `left` | `left` `center` `right` | 单元格对齐 |
| `titleAlign` | 否 | 跟随 `align` | `left` `center` `right` | 表头对齐 |
| `flex` | 否 | - | `Number` | 剩余空间自适应 |
| `formatter` | 否 | - | `Function` | 自定义内容渲染（返回 HTML 字符串） |
| `actions` | 否 | - | `Array` | `type=action` 时的按钮配置 |

### columns 示例

```js
[
  {
    type: "selection",
    title: "菜单名称",
    field: "name",
    width: 220,
    align: "left",
    formatter: (item) => `<a>${item.name}</a>`
  },
  {
    type: "checkbox",
    title: "链接",
    field: "uri",
    width: 220,
    align: "center",
    isContainChildren: true,
    onChange: (selectRows) => {
      console.log(selectRows);
    }
  },
  {
    type: "action",
    title: "操作",
    width: 280,
    align: "center",
    actions: [
      {
        text: "编辑",
        onclick: (row) => console.log("edit", row),
        formatter: () => "<i>编辑</i>"
      },
      {
        text: "删除",
        onclick: (row) => console.log("delete", row),
        formatter: () => "<i>删除</i>"
      }
    ]
  }
]
```

### lists 配置

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `String \| Number` | 唯一标识 |
| `parent_id` | `String \| Number` | 父节点 id |
| `order` | `Number` | 排序号（拖拽后会重算） |
| `name` | `String` | 默认显示字段 |
| `open` | `Boolean` | 是否展开（默认收起） |
| `lists` | `Array` | 子节点 |
| `isShowCheckbox` | `Boolean` | 控制当前行是否显示 checkbox |
| `backgroundColor` | `String` | 行背景色 |
| `highlight` | `Boolean` | 是否高亮 |

### lists 示例

```js
[
  {
    id: 40,
    parent_id: 0,
    order: 0,
    name: "动物类",
    uri: "/animal",
    open: true,
    lists: []
  },
  {
    id: 5,
    parent_id: 0,
    order: 1,
    name: "昆虫类",
    uri: "/insect",
    open: true,
    isShowCheckbox: false,
    lists: [
      {
        id: 12,
        parent_id: 5,
        order: 0,
        name: "蚂蚁",
        uri: "/insect/ant",
        lists: []
      }
    ]
  }
]
```

### custom_field（字段映射）

如果后端字段命名不同，可以映射：

```js
custom_field: {
  id: "id",
  order: "sort",
  lists: "children",
  parent_id: "parent_id"
}
```

## 迁移说明（Vue 2 -> Vue 3）

- 包名从 `drag-tree-table` 改为 `vue3-drag-tree-table`
- 安装方式改为 `createApp(...).use(...)`
- 示例工程迁移到 `vue-router@4`
- 内部移除 Vue 2 专属 API，适配 Vue 3 响应式

## 本地开发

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

## 更新日志

见 [CHANGELOG.md](CHANGELOG.md)。
