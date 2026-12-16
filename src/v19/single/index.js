import singleInstructions from "declarative-instructions-single";
import guardSingleStep from "./guard/index.js";
import runStep from "json-renderers-run-instructions-steps-single";

const runSingle = (key, state, showLog = false) => {
    const step = singleInstructions[key];
    if (!step) {
        throw new Error(`Single instruction not found: ${key}`);
    }

    return runStep(guardSingleStep(key, step), state, showLog);
};

export default runSingle;