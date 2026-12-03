import columns from "./columns.json" with { type: "json" };
import data from "./data.json" with { type: "json" };

import spec from "https://keshavsoft.github.io/declarative-spec/json/v8/spec.json" with { type: "json" };
import instructions from "https://keshavsoft.github.io/declarative-instructions-single/json/v6/instructions.json" with { type: "json" };

import "../../../../docs/dist/v16/min.js";

const targetHtmlId = "dom-render-container";

const start = () => {
    try {
        console.log("spec : ", spec);

        const localBase = structuredClone(spec?.headerBase);

        const result = window.ks.jsonRenderers.runInstructions.steps.runInstructions({
            instructions: [
                { type: "single", key: "buildHeaderNavItems" }
            ],
            base: localBase,
            data: { items: columns, data },
            showLog: false
        });
        console.log("result : ", result);

        window.ks.jsonToDom.appendToDom({
            jsonSpec: result,
            targetHtmlId, appendPosition: "replace", showLog: false
        });
    } catch (err) {
        console.error("V7 Table error:", err);
        const container = document.getElementById(targetHtmlId);
        if (container) {
            container.innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
        }
    }
};

start();
