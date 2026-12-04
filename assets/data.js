/* ArchEval site data. Edit this file to update the leaderboard, tasks and people.
   Every number here comes from the ArchEval v1 paper (ISCA 2027 submission draft).
   Fields marked TBD are not yet known; pages show them as visible placeholders. */

window.ARCHEVAL = {
  version: "v1",
  paperV05: "https://arxiv.org/abs/2607.03601",
  arch2: "https://doi.org/10.1109/MC.2024.3521641",
  repo: null,            // TBD: public code repository URL
  harborDataset: null,   // TBD: e.g. "archeval/archeval-bench@v1"
  canaryGuid: null,      // TBD: canary GUID embedded in task files
  contact: [
    { name: "Chenyu Wang", email: "chenyu_wang@seas.harvard.edu" },
    { name: "Zishen Wan", email: "zishen.wan@columbia.edu" },
  ],

  /* Ten areas, in display order. */
  areas: [
    { id: "dnn", name: "DNN Accelerators" },
    { id: "micro", name: "Microarchitecture" },
    { id: "mem", name: "Memory" },
    { id: "nmc", name: "In-/Near-Memory" },
    { id: "gpu", name: "GPUs" },
    { id: "isa", name: "ISA" },
    { id: "sim", name: "Simulation" },
    { id: "cgra", name: "CGRAs" },
    { id: "fpga", name: "FPGAs" },
    { id: "quantum", name: "Quantum" },
  ],

  /* Agents, from Table 5. CI = half-width of the 95% interval when tasks are resampled. */
  agents: [
    { id: "opus", model: "Opus 5.5", harness: "Claude Code", effort: "high",
      correct: 93, correctCI: 9, pub: 67, pubCI: 24, expert: 31, expertCI: 24, win: 76, winCI: 12,
      hours: 6.1, inTokM: 86.2, outTokK: 354, usd: 35 },
    { id: "gpt", model: "GPT-6.1 Sol", harness: "Codex", effort: "high",
      correct: 98, correctCI: 3, pub: 59, pubCI: 26, expert: 28, expertCI: 24, win: 67, winCI: 9,
      hours: 4.9, inTokM: 55.8, outTokK: 326, usd: 13 },
    { id: "argon", model: "Gemini 4 Argon", harness: "Antigravity", effort: "high",
      correct: 78, correctCI: 19, pub: 49, pubCI: 26, expert: 25, expertCI: 21, win: 46, winCI: 10,
      hours: 6.8, inTokM: 44.7, outTokK: 589, usd: 18 },
    { id: "flash", model: "Gemini 3.8 Flash", harness: "Antigravity", effort: "high",
      correct: 82, correctCI: 17, pub: 23, pubCI: 19, expert: 3, expertCI: 4, win: 11, winCI: 7,
      hours: 2.5, inTokM: 79.5, outTokK: 387, usd: 9 },
  ],

  /* Tasks, from Table 2. runs: per-agent outcomes of the three evaluation runs, from Figure 4.
     E = beats the expert-improved baseline, P = beats only the published baseline,
     N = correct but beats neither, X = incorrect. null = per-run data not reported in the paper. */
  tasks: [
    { id: "accel-dse", name: "Accelerator DSE", area: "dnn",
      ask: "Choose an accelerator configuration and its layer mappings.",
      baselines: "DOSA, expert-improved",
      runs: { opus: "EEE", gpt: "EEE", argon: "EEN", flash: "PPP" } },
    { id: "m2ndp-spmv", name: "M2NDP SpMV Kernel", area: "nmc",
      ask: "Write an SpMV kernel for a CXL near-data processor.",
      baselines: "M2NDP, expert-improved",
      runs: { opus: "EPP", gpt: "EEE", argon: "EEE", flash: "ENN" } },
    { id: "neutral-atom", name: "Neutral-Atom Compiler", area: "quantum",
      ask: "Write a compiler for a zoned neutral-atom machine.",
      baselines: "ZAC*, expert-improved",
      runs: { opus: "EPP", gpt: "EEE", argon: "EEP", flash: "NNN" } },
    { id: "sparse-attn-rtl", name: "Sparse-Attention RTL", area: "dnn",
      ask: "Design the selection and fetch RTL.",
      baselines: "SpAtten*, expert-improved",
      runs: { opus: "EPP", gpt: "PPP", argon: "PPP", flash: "PPP" } },
    { id: "mx-isa", name: "MX ISA Extension", area: "isa",
      ask: "Design an ISA extension in RTL and write its kernel.",
      baselines: "MXDOTP, expert-improved",
      runs: { opus: "EEE", gpt: "ENN", argon: "EEX", flash: "NNN" } },
    { id: "dram-sched", name: "DRAM Scheduler", area: "mem",
      ask: "Design a DRAM scheduling policy.",
      baselines: "BLISS, expert-improved",
      runs: { opus: "PPN", gpt: "PPP", argon: "PPP", flash: "PNN" } },
    { id: "nn-pim", name: "NN-PIM Co-design", area: "nmc",
      ask: "Co-design a quantized CNN and a ReRAM PIM accelerator.",
      baselines: "Gibbon, expert-improved",
      runs: { opus: "PPP", gpt: "PPP", argon: "PPP", flash: "PNN" } },
    { id: "bp-64kb", name: "64 KB Branch Predictor", area: "micro",
      ask: "Design a C++ branch predictor within a 64 KB budget.",
      baselines: "TAGE-SC-L, MPP, expert-improved",
      runs: { opus: "EEE", gpt: "NNN", argon: "NNN", flash: "NNN" } },
    { id: "dosa-repro", name: "DOSA Reproduction", area: "dnn",
      ask: "Implement DOSA’s hardware-mapping co-search.",
      baselines: "CoSA, DOSA, expert-improved",
      runs: { opus: "PPP", gpt: "PPP", argon: "XXX", flash: "XXX" } },
    { id: "joint-bp-btb-llc", name: "Joint BP/BTB/LLC Design", area: "micro",
      ask: "Design a branch predictor, a BTB and an LLC replacement policy in C++.",
      baselines: "Expert-improved",
      runs: { opus: "NNN", gpt: "NNN", argon: "NNN", flash: "NNN" } },
    { id: "cgra-compiler", name: "CGRA Compiler", area: "cgra",
      ask: "Write a mapping compiler for a CGRA.",
      baselines: "AHA flow, expert-improved",
      runs: { opus: "NXX", gpt: "NNX", argon: "XXX", flash: "XXX" } },
    { id: "cuda-suite", name: "CUDA Model Suite", area: "gpu",
      ask: "Write CUDA programs for five networks.",
      baselines: "Best of TensorRT, Welder and TensorRT-LLM per case; expert-improved",
      runs: { opus: "NNN", gpt: "NNN", argon: "NNN", flash: "NNN" } },
    { id: "llm-mapping", name: "LLM Accelerator Mapping", area: "dnn",
      ask: "Map LLM layers onto an accelerator.",
      baselines: "FFM", runs: null },
    { id: "multi-fpga", name: "Multi-FPGA Partitioning", area: "fpga",
      ask: "Write a multi-FPGA hypergraph partitioner.",
      baselines: "Mt-KaHyPar, KaHyPar-E", runs: null },
    { id: "sim-proto", name: "Simulator Prototyping", area: "sim",
      ask: "Write a C++ processor simulator.",
      baselines: "ChampSim, as a reference to match", runs: null },
  ],

  /* Releases. */
  releases: [
    { name: "ArchEval v0.5", status: "Released July 2026",
      text: "First preprint and workshop release.", link: "https://arxiv.org/abs/2607.03601" },
    { name: "ArchEval v1", status: "Current release",
      text: "15 tasks in 10 areas, written by eight PhD students from seven universities. Four agents evaluated three times on every task." },
    { name: "Next release", status: "TBD",
      text: "Open for new tasks from the community. Timeline to be announced." },
  ],

  /* People. Roles below the author list are TBD. */
  authors: [
    ["Chenyu Wang", 1, true], ["Zishen Wan", 2, true], ["Andy Cheng", 1], ["Minxing Chu", 3],
    ["Steven Dillmann", 4], ["Haebin Do", 1], ["Varun Gohil", 5], ["Haiyue Ma", 6], ["Jeffrey Ma", 1],
    ["Shvetank Prakash", 1], ["Zhenting Qi", 1], ["Jiahe Shi", 5], ["Genhao Zhang", 2], ["Yichong Zhang", 2],
    ["Yiwei Zhao", 7], ["David Brooks", 1], ["Gu-Yeon Wei", 1], ["Abraham Gonzalez", 8], ["Akanksha Jain", 8],
    ["Parthasarathy Ranganathan", 8], ["Yilun Du", 1], ["Vijay Janapa Reddi", 1],
  ],
  institutions: [
    "Harvard University", "Columbia University", "Brown University", "Stanford University",
    "Massachusetts Institute of Technology", "Princeton University", "Indiana University Bloomington", "Google",
  ],
};
