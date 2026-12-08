import runStep from "./runStep/index.js";

const runStepsInOrder = (steps, state, showLog = false) => {
    for (const step of steps) {
        runStep(step, state, showLog);
    }

    return state;
};

export default runStepsInOrder;
