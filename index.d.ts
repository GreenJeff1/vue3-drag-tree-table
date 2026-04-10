import type { App, DefineComponent } from "vue";

declare const DragTreeTable: DefineComponent<Record<string, unknown>, Record<string, unknown>, any> & {
  install: (app: App) => void;
};

export default DragTreeTable;
