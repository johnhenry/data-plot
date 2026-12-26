// Type-checked (never run) by `npm test`: global.mjs is the only import, so
// its own declaration has to exist and bring in the elements' types.
import * as everything from "@johnhenry/data-plot/global.mjs";

const plot = document.querySelector("data-plot");
if (plot) plot.src = "#rain";
void everything;
void import("@johnhenry/data-plot/global.mjs");
