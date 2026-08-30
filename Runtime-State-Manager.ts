export const RuntimeStateManager = {
  state: { phase: null, modules: {}, workflows: {} },

  setPhase(phase) {
    this.state.phase = phase;
  },

  updateModule(id, status) {
    this.state.modules[id] = status;
  },

  updateWorkflow(id, status) {
    this.state.workflows[id] = status;
  }
};
