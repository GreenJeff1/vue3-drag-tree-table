import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import DragTreeTable from "../src/lib/dragTreeTable.vue";

const createData = () => ({
  columns: [
    { type: "selection", title: "名称", field: "name", width: 240, align: "left" }
  ],
  lists: [
    {
      id: 1,
      parent_id: 0,
      order: 0,
      open: true,
      name: "root",
      lists: [
        {
          id: 2,
          parent_id: 1,
          order: 0,
          open: true,
          name: "child",
          lists: []
        }
      ]
    }
  ]
});

describe("dragTreeTable (Vue 3)", () => {
  it("renders row content", () => {
    const wrapper = mount(DragTreeTable, {
      props: {
        data: createData()
      }
    });

    expect(wrapper.html()).toContain("root");
    expect(wrapper.html()).toContain("child");
  });

  it("emits drag event through drop flow", async () => {
    const onDrag = vi.fn();
    const data = createData();
    const wrapper = mount(DragTreeTable, {
      props: {
        data,
        onDrag
      }
    });

    wrapper.vm.targetId = 1;
    wrapper.vm.whereInsert = "bottom";
    window.dragId = 2;
    window.dragParentNode = wrapper.find(".tree-block").element;
    await wrapper.vm.drop(new Event("dragend"));

    expect(onDrag).toHaveBeenCalled();
    expect(wrapper.emitted("drag")).toBeTruthy();
  });
});
