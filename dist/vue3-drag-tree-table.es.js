import { openBlock as c, createElementBlock as f, normalizeStyle as S, normalizeClass as k, renderSlot as _, Fragment as w, renderList as C, resolveComponent as b, createElementVNode as v, createBlock as x, withCtx as p, createVNode as W, withDirectives as I, withModifiers as M, vModelCheckbox as q, createCommentVNode as H, toDisplayString as F, createStaticVNode as P, createSlots as K, vShow as N } from "vue";
const D = (t, n) => {
  const e = t.__vccOpts || t;
  for (const [o, r] of n)
    e[o] = r;
  return e;
}, R = {
  name: "column",
  props: {
    width: Number,
    field: String,
    label: String,
    flex: Number,
    border: [String, Boolean]
  },
  data() {
    return {
      open: !1
    };
  },
  mounted() {
  }
};
function U(t, n, e, o, r, s) {
  return e.flex ? (c(), f("div", {
    key: 0,
    class: k(["tree-column", { border: e.border !== void 0 }]),
    style: S({ width: e.width + "px", flex: e.flex })
  }, [
    _(t.$slots, "default")
  ], 6)) : (c(), f("div", {
    key: 1,
    class: k(["tree-column", { border: e.border !== void 0 }]),
    style: S({ width: e.width + "px" })
  }, [
    _(t.$slots, "default")
  ], 6));
}
const O = /* @__PURE__ */ D(R, [["render", U]]), V = {
  name: "space",
  props: ["depth"],
  computed: {
    spaces() {
      const t = [];
      for (let n = 0; n < this.depth; n++)
        t.push("");
      return t;
    }
  }
}, G = { class: "space-container" };
function J(t, n, e, o, r, s) {
  return c(), f("span", G, [
    (c(!0), f(w, null, C(s.spaces, (l, i) => (c(), f("span", {
      class: "space",
      key: i
    }))), 128))
  ]);
}
const X = /* @__PURE__ */ D(V, [["render", J]]), Z = {
  name: "row",
  props: {
    model: Object,
    depth: [String, Number],
    columns: Array,
    isdraggable: {
      type: Boolean,
      default: !0
    },
    border: [String, Boolean],
    custom_field: Object,
    onCheck: Function,
    isContainChildren: {
      type: Boolean,
      default: !1
    }
  },
  data() {
    return {
      open: !1,
      visibility: "visible"
    };
  },
  components: {
    column: O,
    space: X
  },
  computed: {
    isFolder() {
      return this.model[this.custom_field.lists] && this.model[this.custom_field.lists].length;
    }
  },
  methods: {
    toggle() {
      this.isFolder && (this.model[this.custom_field.open] = !this.model[this.custom_field.open], this.$forceUpdate());
    },
    dragstart(t) {
      navigator.userAgent.indexOf("Firefox") >= 0 && t.dataTransfer.setData("Text", this.id), window.dragId = t.target.children[0].getAttribute("tree-id"), window.dragPId = t.target.children[0].getAttribute("tree-p-id"), window.dragParentNode = t.target, t.target.style.opacity = 0.2;
    },
    dragend(t) {
      t.target.style.opacity = 1;
    },
    setAllCheckData(t, n) {
      const e = this.custom_field.lists;
      for (let r = 0; r < t.length; r++) {
        var o = t[r];
        o.checked = n, o[e] && o[e].length && this.setAllCheckData(o[e], n);
      }
    },
    onCheckboxClick(t, n) {
      n[this.custom_field.lists] && this.isContainChildren ? this.setAllCheckData([n], !!t.target.checked) : n.checked = !!t.target.checked, this.onCheck && this.onCheck();
    }
  }
}, Q = ["draggable"], j = ["data-level", "tree-id", "tree-p-id"], $ = { key: 0 }, ee = {
  key: 1,
  class: "zip-icon arrow-transparent"
}, te = ["innerHTML"], ne = ["innerHTML"], se = { key: 1 }, oe = ["name"], ie = { key: 2 }, le = { key: 0 }, re = ["onClick"], de = ["innerHTML"], ae = { key: 1 }, ce = { key: 3 }, he = { key: 4 }, ue = ["innerHTML"], fe = { key: 1 };
function ge(t, n, e, o, r, s) {
  const l = b("space"), i = b("column"), d = b("row", !0);
  return c(), f("div", {
    class: "tree-block",
    draggable: !!e.isdraggable,
    onDragstart: n[3] || (n[3] = (a) => s.dragstart(a)),
    onDragend: n[4] || (n[4] = (a) => s.dragend(a))
  }, [
    v("div", {
      class: k(["tree-row", { "highlight-row": e.model.highlight == !0 }]),
      onClick: n[2] || (n[2] = (...a) => s.toggle && s.toggle(...a)),
      "data-level": e.depth,
      "tree-id": e.model[e.custom_field.id],
      "tree-p-id": e.model[e.custom_field.parent_id],
      style: S({ backgroundColor: e.model.backgroundColor })
    }, [
      (c(!0), f(w, null, C(e.columns, (a, u) => (c(), x(i, {
        class: k(["align-" + a.align, "colIndex" + u]),
        field: a.field,
        width: a.width,
        flex: a.flex,
        border: e.border,
        key: u
      }, {
        default: p(() => [
          a.type === "selection" ? (c(), f("span", $, [
            W(l, { depth: e.depth }, null, 8, ["depth"]),
            e.model[e.custom_field.lists] && e.model[e.custom_field.lists].length ? (c(), f("span", {
              key: 0,
              class: k(["zip-icon", [e.model[e.custom_field.open] ? "arrow-bottom" : "arrow-right"]])
            }, null, 2)) : (c(), f("span", ee)),
            a.formatter ? (c(), f("span", {
              key: 2,
              innerHTML: a.formatter(e.model)
            }, null, 8, te)) : a.field ? (c(), f("span", {
              key: 3,
              innerHTML: e.model[a.field]
            }, null, 8, ne)) : _(t.$slots, "selection", {
              key: 4,
              row: e.model
            })
          ])) : a.type === "checkbox" ? (c(), f("span", se, [
            e.model.isShowCheckbox !== !1 ? I((c(), f("input", {
              key: 0,
              type: "checkbox",
              name: e.model[e.custom_field.id],
              "onUpdate:modelValue": n[0] || (n[0] = (h) => e.model[e.custom_field.checked] = h),
              class: "checkbox action-item",
              onClick: n[1] || (n[1] = M((h) => s.onCheckboxClick(h, e.model), ["stop"]))
            }, null, 8, oe)), [
              [q, e.model[e.custom_field.checked]]
            ]) : H("", !0)
          ])) : a.type === "action" ? (c(), f("span", ie, [
            a.actions ? (c(), f("span", le, [
              (c(!0), f(w, null, C(a.actions, (h, g) => (c(), f("a", {
                class: "action-item",
                key: g,
                type: "text",
                size: "small",
                onClick: M((m) => h.onclick(e.model), ["stop", "prevent"])
              }, [
                v("i", {
                  class: k(h.icon),
                  innerHTML: h.formatter(e.model)
                }, null, 10, de)
              ], 8, re))), 128))
            ])) : (c(), f("span", ae, [
              _(t.$slots, "action", { row: e.model })
            ]))
          ])) : a.type ? (c(), f("span", ce, [
            _(t.$slots, a.type, { row: e.model })
          ])) : (c(), f("span", he, [
            a.formatter ? (c(), f("span", {
              key: 0,
              innerHTML: a.formatter(e.model)
            }, null, 8, ue)) : (c(), f("span", fe, F(e.model[a.field]), 1))
          ]))
        ]),
        _: 2
      }, 1032, ["class", "field", "width", "flex", "border"]))), 128)),
      n[5] || (n[5] = P('<div class="hover-model" style="display:none;"><div class="hover-block prev-block"><i class="el-icon-caret-top"></i></div><div class="hover-block center-block"><i class="el-icon-caret-right"></i></div><div class="hover-block next-block"><i class="el-icon-caret-bottom"></i></div></div>', 1))
    ], 14, j),
    s.isFolder ? (c(!0), f(w, { key: 0 }, C(e.model[e.custom_field.lists], (a, u) => I((c(), x(d, {
      model: a,
      columns: e.columns,
      key: u,
      isdraggable: e.isdraggable,
      border: e.border,
      depth: e.depth * 1 + 1,
      custom_field: e.custom_field,
      onCheck: e.onCheck,
      isContainChildren: e.isContainChildren
    }, K({
      selection: p(({ row: h }) => [
        _(t.$slots, "selection", { row: h })
      ]),
      _: 2
    }, [
      C(e.columns, (h, g) => ({
        name: h.type,
        fn: p(({ row: m }) => [
          _(t.$slots, h.type, { row: m })
        ])
      }))
    ]), 1032, ["model", "columns", "isdraggable", "border", "depth", "custom_field", "onCheck", "isContainChildren"])), [
      [N, e.model[e.custom_field.open]]
    ])), 128)) : H("", !0)
  ], 40, Q);
}
const me = /* @__PURE__ */ D(Z, [["render", ge]]), y = {
  getElementTop(t, n) {
    let e = n.querySelector(".drag-tree-table-body").scrollTop;
    for (var o = t.offsetTop - e, r = t.offsetParent; r !== null; )
      o += r.offsetTop, r = r.offsetParent;
    return o;
  },
  getElementLeft(t) {
    for (var n = t.offsetLeft, e = t.offsetParent; e !== null; )
      n += e.offsetLeft, e = e.offsetParent;
    return n;
  },
  deepClone(t) {
    if (!t)
      return t;
    var n, e, o;
    n = Array.isArray(t) ? [] : {};
    for (o in t)
      e = t[o], n[o] = typeof e == "object" ? y.deepClone(e) : e;
    return n;
  },
  clearHoverStatus() {
    var t = document.querySelectorAll(".tree-row");
    for (let n = 0; n < t.length; n++) {
      const e = t[n], o = e.children[e.children.length - 1];
      o.style.display = "none", o.children[0].style.opacity = 0.1, o.children[1].style.opacity = 0.1, o.children[2].style.opacity = 0.1;
    }
  }
}, ye = {
  name: "dragTreeTable",
  emits: ["drag"],
  components: {
    row: me,
    column: O,
    space: X
  },
  computed: {
    bodyStyle() {
      return {
        overflow: this.fixed ? "auto" : "hidden",
        height: this.fixed ? (this.height || 400) + "px" : "auto"
      };
    }
  },
  props: {
    isdraggable: {
      type: Boolean,
      default: !0
    },
    data: Object,
    onDrag: {
      type: Function,
      default: () => {
      }
    },
    fixed: [String, Boolean],
    height: [String, Number],
    border: [String, Boolean],
    onlySameLevelCanDrag: [String, Boolean],
    hightRowChange: [String, Boolean],
    resize: [String, Boolean],
    beforeDragOver: Function
  },
  data() {
    return {
      dragX: 0,
      dragY: 0,
      dragId: "",
      targetId: "",
      whereInsert: "",
      isDraing: !1,
      custom_field: {
        id: "id",
        parent_id: "parent_id",
        order: "order",
        lists: "lists",
        open: "open",
        checked: "checked",
        highlight: "highlight"
      },
      onCheckChange: null,
      isContainChildren: !1,
      mouse: {
        status: 0,
        startX: 0,
        curColWidth: 0,
        curIndex: 0
      }
    };
  },
  methods: {
    draging(t) {
      t.preventDefault(), t.dataTransfer.dropEffect = "move", this.isDraing = !0, !(t.pageX == this.dragX && t.pageY == this.dragY) && (this.dragX = t.pageX, this.dragY = t.clientY, this.filter(t.pageX, t.clientY), t.clientY < 100 ? window.scrollTo(0, scrollY - 6) : t.clientY > document.body.clientHeight - 160 && window.scrollTo(0, scrollY + 6));
    },
    drop(t) {
      y.clearHoverStatus(), this.resetTreeData(), this.isDraing = !1, this.targetId !== void 0 && this.hightRowChange && this.$nextTick(() => {
        var n = document.querySelector("[tree-id='" + window.dragId + "']");
        n && (n.style.backgroundColor = "rgba(64,158,255,0.5)", setTimeout(() => {
          n.style.backgroundColor = "rgba(64,158,255,0)";
        }, 2e3));
      });
    },
    // 查找匹配的行，处理拖拽样式
    filter(t, n) {
      var e = document.querySelectorAll(".tree-row");
      if (this.targetId = void 0, !window.dragParentNode)
        return;
      const o = window.dragParentNode.getBoundingClientRect(), r = o.left + window.dragParentNode.clientWidth, s = o.top + window.dragParentNode.clientHeight;
      if (t >= o.left && t <= r && n >= o.top && n <= s)
        return;
      let l, i, d = "";
      for (let h = 0; h < e.length; h++) {
        const g = e[h], m = g.getBoundingClientRect(), B = m.left, A = m.top, E = g.clientWidth, Y = g.clientHeight;
        if (t > B && t < B + E && n > A && n < A + Y) {
          const L = n - A, z = g.getAttribute("tree-p-id");
          if (this.onlySameLevelCanDrag && z !== window.dragPId)
            return;
          i = g.getAttribute("tree-id"), l = g.children[g.children.length - 1];
          var a = g.offsetHeight;
          if (L / a > 3 / 4)
            d = "bottom";
          else if (L / a > 1 / 4) {
            if (this.onlySameLevelCanDrag)
              return;
            d = "center";
          } else
            d = "top";
          break;
        }
      }
      if (i === void 0) {
        y.clearHoverStatus();
        return;
      }
      let u = !0;
      if (this.beforeDragOver) {
        const h = this.getItemById(this.data.lists, window.dragId), g = this.getItemById(this.data.lists, i);
        u = this.beforeDragOver(h, g, d);
      }
      u != !1 && (l.style.display = "block", d == "bottom" ? l.children[2].style.opacity !== "0.5" && (y.clearHoverStatus(), l.children[2].style.opacity = 0.5) : d == "center" ? l.children[1].style.opacity !== "0.5" && (y.clearHoverStatus(), l.children[1].style.opacity = 0.5) : l.children[0].style.opacity !== "0.5" && (y.clearHoverStatus(), l.children[0].style.opacity = 0.5), this.targetId = i, this.whereInsert = d);
    },
    resetTreeData() {
      if (this.targetId === void 0) return;
      const t = this.custom_field.lists, n = this.custom_field.parent_id, e = this.custom_field.id, o = [], r = this.data.lists, s = this;
      let l = null, i = null;
      function d(a, u) {
        for (let g = 0; g < a.length; g++) {
          const m = a[g];
          var h = y.deepClone(m);
          h[t] = [], s.targetId == m[e] ? (l = s.getItemById(s.data.lists, window.dragId), i = s.getItemById(s.data.lists, s.targetId), s.whereInsert === "top" ? (l[n] = m[n], u.push(l), u.push(h)) : s.whereInsert === "center" ? (l[n] = m[e], h.open = !0, h[t].push(l), u.push(h)) : (l[n] = m[n], u.push(h), u.push(l))) : window.dragId != m[e] && u.push(h), m[t] && m[t].length && d(m[t], h[t]);
        }
      }
      d(r, o), this.resetOrder(o), this.onDrag(o, l, i, s.whereInsert), this.$emit("drag", o, l, i, s.whereInsert);
    },
    // 重置所有数据的顺序order
    resetOrder(t) {
      const n = this.custom_field.lists;
      for (var e = 0; e < t.length; e++)
        t[e][this.custom_field.order] = e, t[e][n] && t[e][n].length && this.resetOrder(t[e][n]);
    },
    // 根据id获取当前行
    getItemById(t, n) {
      var e = null;
      const o = this.custom_field.lists, r = this.custom_field.id;
      function s(l) {
        for (let d = 0; d < l.length; d++) {
          var i = l[d];
          if (i[r] == n) {
            e = JSON.parse(JSON.stringify(i));
            break;
          } else i[o] && i[o].length && s(i[o]);
        }
      }
      return s(t), e;
    },
    // 对外暴漏
    DelById(t) {
      const n = this.custom_field.lists, e = this.custom_field.order, o = this.custom_field.id, r = [], s = this.data.lists;
      function l(i, d) {
        let a = 0;
        for (let h = 0; h < i.length; h++) {
          const g = i[h];
          if (g[o] != t) {
            var u = y.deepClone(g);
            u[e] = a, u[n] = [], d.push(u), a++, g[n] && g[n].length && l(g[n], u[n]);
          }
        }
      }
      return l(s, r), r;
    },
    // 递归设置属性,只允许设置组件内置属性
    deepSetAttr(t, n, e, o) {
      const r = this.custom_field.lists;
      for (var s = 0; s < e.length; s++)
        o !== void 0 ? o.includes(e[s][this.custom_field.id]) && (e[s][this.custom_field[t]] = n) : e[s][this.custom_field[t]] = n, e[s][r] && e[s][r].length && this.deepSetAttr(t, n, e[s][r], o);
    },
    ZipAll(t, n = !0) {
      let e = y.deepClone(this.data.lists);
      this.deepSetAttr("open", !1, e), this.data.lists = e;
    },
    OpenAll(t, n = !0) {
      let e = y.deepClone(this.data.lists);
      this.deepSetAttr("open", !0, e), this.data.lists = e;
    },
    GetLevelById(t) {
      var n = this.$refs.table.querySelector('[tree-id="' + t + '"]'), e = n.getAttribute("data-level") * 1;
      return e;
    },
    HighlightRow(t, n = !0, e = !1) {
      let o = y.deepClone(this.data.lists), r = [t];
      e == !0 && (r = r.concat(this.GetChildIds(t, !0))), this.deepSetAttr("highlight", n, o, r), this.data.lists = o;
    },
    AddRow(t, n) {
      const e = y.deepClone(this.data.lists);
      var o = this;
      function r(s) {
        const l = o.custom_field.lists;
        for (var i = 0; i < s.length; i++) {
          if (s[i][o.custom_field.id] == t) {
            s[i][o.custom_field.open] = !0;
            var d = Object.assign({}, n);
            d[o.custom_field.parent_id] = t, s[i][l] ? (d[o.custom_field.order] = s[i][l].length, s[i][l].push(d)) : (s[i][l] = [], d[o.custom_field.order] = 0, s[i][l].push(d));
          }
          s[i][l] && s[i][l].length && r(s[i][l]);
        }
      }
      r(e), this.data.lists = e;
    },
    EditRow(t, n) {
      const e = y.deepClone(this.data.lists);
      var o = this;
      function r(s) {
        const l = o.custom_field.lists;
        for (var i = 0; i < s.length; i++) {
          if (s[i][o.custom_field.id] == t) {
            var d = Object.assign({}, s[i], n);
            s[i] = d;
          }
          s[i][l] && s[i][l].length && r(s[i][l]);
        }
      }
      r(e), this.data.lists = e;
    },
    GetChildIds(t, n = !0) {
      let e = [];
      const o = this;
      function r(s, l) {
        const i = o.custom_field.lists;
        for (var d = 0; d < s.length; d++) {
          let a = "", u = s[d][o.custom_field.parent_id];
          l == u ? (a = s[d][o.custom_field.id], e.push(a)) : a = l, (n == !0 || l == a) && s[d][i] && s[d][i].length && r(s[d][i], a);
        }
      }
      return r(this.data.lists, t), e;
    },
    // 全选按钮事件
    onCheckAll(t, n) {
      this.setAllCheckData(this.data.lists, !!t.target.checked);
      const e = this.getCheckedList(this.data.lists);
      n && n(e);
    },
    // 单个CheckBox勾选触发
    onSingleCheckChange() {
      const t = this.getCheckedList(this.data.lists);
      this.onCheckChange && this.onCheckChange(t);
    },
    // 根据flag批量处理数据
    setAllCheckData(t, n) {
      const e = this.custom_field.lists;
      for (let r = 0; r < t.length; r++) {
        var o = t[r];
        o.checked = n, o[e] && o[e].length && this.setAllCheckData(o[e], n);
      }
    },
    // 获取所有选中的行
    getCheckedList(t) {
      const n = this.custom_field.lists;
      var e = [];
      const o = y.deepClone(t);
      function r(s) {
        for (let i = 0; i < s.length; i++) {
          var l = s[i];
          l.checked && l.isShowCheckbox != !1 && e.push(l), l[n] && l[n].length && r(l[n]);
        }
      }
      return r(o), e;
    },
    mousedown(t, n) {
      const e = n.target.getBoundingClientRect().x, o = n.target.parentElement.offsetWidth;
      this.mouse = {
        status: 1,
        startX: e,
        curIndex: t,
        curColWidth: o
      };
    },
    onMouseUp(t) {
      if (this.mouse.status) {
        const e = t.clientX;
        var n = document.querySelector(".drag-line");
        n.style.left = "-10000px", this.mouse.status = 0;
        const o = this.mouse.curColWidth, r = e - this.mouse.startX, s = o + r, l = document.querySelectorAll(".colIndex" + this.mouse.curIndex);
        for (let i = 0; i < l.length; i++) {
          const d = l[i];
          d.style.width = s + "px";
        }
        this.data.columns[this.mouse.curIndex].width = s;
      }
    },
    onMouseMove(t) {
      if (this.mouse.status) {
        const e = t.clientX, o = document.querySelector(".drag-tree-table").getBoundingClientRect().left;
        var n = document.querySelector(".drag-line");
        n.style.left = e - o + "px";
      }
    }
  },
  mounted() {
    document.body.ondrop = function(t) {
      t.preventDefault(), t.stopPropagation();
    }, this.data.custom_field && (this.custom_field = Object.assign({}, this.custom_field, this.data.custom_field)), setTimeout(() => {
      this.data.columns.map((t) => {
        t.type == "checkbox" && (this.onCheckChange = t.onChange, this.isContainChildren = t.isContainChildren);
      });
    }, 100), window.addEventListener("mouseup", this.onMouseUp), window.addEventListener("mousemove", this.onMouseMove);
  },
  beforeUnmount() {
    window.removeEventListener("mouseup", this.onMouseUp), window.removeEventListener("mousemove", this.onMouseMove);
  }
}, _e = { class: "drag-tree-table-header" }, ke = ["onClick"], Ce = ["innerHTML"], ve = ["onMousedown"];
function we(t, n, e, o, r, s) {
  const l = b("column"), i = b("row");
  return c(), f("div", {
    class: k(["drag-tree-table", { border: !!e.border }]),
    ref: "table"
  }, [
    v("div", _e, [
      (c(!0), f(w, null, C(e.data.columns, (d, a) => (c(), x(l, {
        width: d.width,
        flex: d.flex,
        border: e.border || e.resize,
        class: k(["align-" + d.titleAlign, "colIndex" + a]),
        key: a
      }, {
        default: p(() => [
          d.type == "checkbox" ? (c(), f("input", {
            key: 0,
            class: "checkbox",
            type: "checkbox",
            onClick: (u) => s.onCheckAll(u, d.onChange)
          }, null, 8, ke)) : (c(), f("span", {
            key: 1,
            innerHTML: d.title
          }, null, 8, Ce)),
          I(v("div", {
            class: "resize-line",
            onMousedown: (u) => s.mousedown(a, u)
          }, null, 40, ve), [
            [N, !!e.resize]
          ])
        ]),
        _: 2
      }, 1032, ["width", "flex", "border", "class"]))), 128))
    ]),
    v("div", {
      class: k(["drag-tree-table-body", r.isDraing ? "is-draging" : ""]),
      style: S(s.bodyStyle),
      onDragover: n[0] || (n[0] = (...d) => s.draging && s.draging(...d)),
      onDragend: n[1] || (n[1] = (...d) => s.drop && s.drop(...d))
    }, [
      (c(!0), f(w, null, C(e.data.lists, (d, a) => (c(), x(i, {
        depth: "0",
        columns: e.data.columns,
        isdraggable: e.isdraggable,
        model: d,
        custom_field: r.custom_field,
        onCheck: s.onSingleCheckChange,
        border: e.border || e.resize,
        isContainChildren: r.isContainChildren,
        key: a
      }, K({
        selection: p(({ row: u }) => [
          _(t.$slots, "selection", { row: u })
        ]),
        _: 2
      }, [
        C(e.data.columns, (u, h) => ({
          name: u.type,
          fn: p(({ row: g }) => [
            _(t.$slots, u.type, { row: g })
          ])
        }))
      ]), 1032, ["columns", "isdraggable", "model", "custom_field", "onCheck", "border", "isContainChildren"]))), 128))
    ], 38),
    n[2] || (n[2] = v("div", { class: "drag-line" }, null, -1))
  ], 2);
}
const T = /* @__PURE__ */ D(ye, [["render", we]]);
T.install = (t) => {
  t.component(T.name, T);
};
export {
  T as default
};
