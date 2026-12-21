// Make the standalone playground usable offline, including the renderer and worker.
export default {
  build: { rolldownOptions: { output: { codeSplitting: false } } },
};
