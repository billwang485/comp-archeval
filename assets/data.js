/* ArchEval site data. Edit this file to update the leaderboard, tasks and people.
   Every number comes from the ArchEval v1 arXiv paper ("Evaluating AI Agents on Open-Ended Computer Architecture
   Design", repository billwang485/ArchEval-V1-arxiv): Table 2 (tasks), Table 6 (agents) and the final evaluation
   snapshot of 2026-12-05 (archeval_writing/arxiv_v1_data/table6/snapshot-gemini4-20261205, per-run outcomes).
   Fields marked TBD are not yet decided; pages show them as visible placeholders. */

window.ARCHEVAL = {
  version: "v1",
  paperTitle: "Evaluating AI Agents on Open-Ended Computer Architecture Design",
  paper: "https://arxiv.org/abs/2612.21142",   // ArchEval v1 on arXiv
  paperV05: "https://arxiv.org/abs/2607.03601",
  arch2: "https://doi.org/10.1109/MC.2024.3521641",
  repo: "https://github.com/billwang485/ArchEval-Bench",   // ArchEval-Bench on GitHub (the code)
  harborHub: "https://hub.harborframework.com/orgs/archeval/datasets/archeval-bench",   // the dataset release on Harbor Hub
  harborDataset: "archeval/archeval-bench",
  /* Contact (owner, 2026-12-05): the two project leads. */
  contact: [
    { name: "Chenyu Wang", role: "Project lead", affiliation: "Harvard University", email: "chenyu_wang@seas.harvard.edu" },
    { name: "Zishen Wan", role: "Project lead", affiliation: "Columbia University", email: "zishen.wan@columbia.edu" },
  ],

  /* Ten areas, in display order (Table 2). */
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

  /* Agents, from Table 6 of the arXiv paper, in its row order (by head-to-head win rate).
     CI = half-width of the 95% interval when each task's runs are resampled (10,000 draws, tasks fixed).
     win = head-to-head win rate over the six agents (the paper calls it the pairwise win rate).
     USD for Gemini 4 Neon and Carbon is at third-party list prices. */
  agents: [
    { id: "neon", model: "Gemini 4 Neon", short: "Neon", harness: "Antigravity", effort: "high",
      correct: 84, correctCI: 7, pub: 64, pubCI: 9, imp: 47, impCI: 8, win: 69, winCI: 6,
      hours: 5.6, hoursCI: 0.9, inTokM: 40.7, inTokCI: 4, outTokK: 493, outTokCI: 42, usd: 27, usdCI: 3 },
    { id: "opus", model: "Opus 5.5", short: "Opus", harness: "Claude Code", effort: "high",
      correct: 93, correctCI: 4, pub: 67, pubCI: 4, imp: 31, impCI: 6, win: 66, winCI: 4,
      hours: 6.1, hoursCI: 0.6, inTokM: 86.2, inTokCI: 11, outTokK: 354, outTokCI: 30, usd: 35, usdCI: 4 },
    { id: "carbon", model: "Gemini 4 Carbon", short: "Carbon", harness: "Antigravity", effort: "high",
      correct: 87, correctCI: 4, pub: 64, pubCI: 5, imp: 39, impCI: 8, win: 58, winCI: 5,
      hours: 8.0, hoursCI: 1.0, inTokM: 39.3, inTokCI: 3, outTokK: 517, outTokCI: 42, usd: 43, usdCI: 4 },
    { id: "gpt", model: "GPT-6.1 Sol", short: "Sol", harness: "Codex", effort: "high",
      correct: 98, correctCI: 3, pub: 59, pubCI: 5, imp: 28, impCI: 4, win: 56, winCI: 5,
      hours: 4.9, hoursCI: 0.7, inTokM: 55.8, inTokCI: 4, outTokK: 326, outTokCI: 33, usd: 13, usdCI: 1 },
    { id: "argon", model: "Gemini 4 Argon", short: "Argon", harness: "Antigravity", effort: "high",
      correct: 78, correctCI: 3, pub: 49, pubCI: 5, imp: 25, impCI: 7, win: 39, winCI: 5,
      hours: 6.8, hoursCI: 0.9, inTokM: 44.7, inTokCI: 4, outTokK: 589, outTokCI: 50, usd: 18, usdCI: 1 },
    { id: "flash", model: "Gemini 3.8 Flash", short: "Flash", harness: "Antigravity", effort: "high",
      correct: 82, correctCI: 4, pub: 23, pubCI: 6, imp: 3, impCI: 4, win: 12, winCI: 4,
      hours: 2.5, hoursCI: 0.5, inTokM: 79.5, inTokCI: 12, outTokK: 387, outTokCI: 90, usd: 9, usdCI: 1 },
  ],

  /* Tasks, from Table 2, ordered from most to fewest baselines beaten per run over the six agents (as in Figure 4),
     with the three tasks that have no improved baseline last. pub / imp: the task has a published / improved baseline.
     runs: per-agent outcomes of the three evaluation runs, from the final snapshot (levels.csv 268863d9).
     I = correct and beats every baseline, including the improved one; P = correct and beats the strongest published
     baseline only; N = correct, beats neither; C = correct, on the one task with no baseline to beat; X = not correct.
     Check after any edit: Beat-Improved 47 / 31 / 39 / 28 / 25 / 3 % for Neon / Opus / Carbon / Sol / Argon / Flash. */
  tasks: [
    { id: "accel-dse", name: "Accelerator DSE", area: "dnn", pub: true, imp: true,
      ask: "Choose an accelerator configuration and its layer mappings.",
      baselines: "DOSA, improved",
      runs: { neon: "III", opus: "III", carbon: "III", gpt: "III", argon: "INI", flash: "PPP" } },
    { id: "m2ndp-spmv", name: "M2NDP SpMV Kernel", area: "nmc", pub: true, imp: true,
      ask: "Write an SpMV kernel for a CXL near-data processor.",
      baselines: "M2NDP, improved",
      runs: { neon: "PII", opus: "PPP", carbon: "III", gpt: "III", argon: "III", flash: "NIN" } },
    { id: "neutral-atom", name: "Neutral-Atom Compiler", area: "quantum", pub: true, imp: true,
      ask: "Write a compiler for a zoned neutral-atom machine.",
      baselines: "ZAC*, improved",
      runs: { neon: "III", opus: "PPI", carbon: "PII", gpt: "III", argon: "PII", flash: "NNN" } },
    { id: "sparse-attn-rtl", name: "Sparse-Attention RTL", area: "dnn", pub: true, imp: true,
      ask: "Design the selection and fetch RTL.",
      baselines: "SpAtten*, improved",
      runs: { neon: "III", opus: "PIP", carbon: "IPP", gpt: "PPP", argon: "PPP", flash: "PPP" } },
    { id: "mx-isa", name: "MX ISA Extension", area: "isa", pub: true, imp: true,
      ask: "Design an ISA extension in RTL and write its kernel.",
      baselines: "MXDOTP, improved",
      runs: { neon: "IIX", opus: "III", carbon: "III", gpt: "NNI", argon: "IIX", flash: "NNN" } },
    { id: "dosa-repro", name: "DOSA Reproduction", area: "dnn", pub: true, imp: true,
      ask: "Implement DOSA’s hardware-mapping co-search.",
      baselines: "CoSA, DOSA, improved",
      runs: { neon: "III", opus: "PPP", carbon: "PPP", gpt: "PPP", argon: "XXX", flash: "XXX" } },
    { id: "dram-sched", name: "DRAM Scheduler", area: "mem", pub: true, imp: true,
      ask: "Design a DRAM scheduling policy.",
      baselines: "BLISS, improved",
      runs: { neon: "PPP", opus: "PNP", carbon: "PPP", gpt: "PPP", argon: "PPP", flash: "PNN" } },
    { id: "nn-pim", name: "NN-PIM Co-design", area: "nmc", pub: true, imp: true,
      ask: "Co-design a quantized CNN and a ReRAM PIM accelerator.",
      baselines: "Gibbon, improved",
      runs: { neon: "XPP", opus: "PPP", carbon: "PXP", gpt: "PPP", argon: "PPP", flash: "NNP" } },
    { id: "bp-64kb", name: "64 KB Branch Predictor", area: "micro", pub: true, imp: true,
      ask: "Design a C++ branch predictor.",
      baselines: "TAGE-SC-L, MPP, improved",
      runs: { neon: "INN", opus: "III", carbon: "IIN", gpt: "NNN", argon: "NNN", flash: "NNN" } },
    { id: "cuda-suite", name: "CUDA Model Suite", area: "gpu", pub: true, imp: true,
      ask: "Write CUDA programs for five networks.",
      baselines: "Per case, the best of TensorRT, Welder and TensorRT-LLM; improved",
      runs: { neon: "PNN", opus: "NNN", carbon: "NNN", gpt: "NNN", argon: "NNN", flash: "NNN" } },
    { id: "joint-bp-btb-llc", name: "Joint BP/BTB/LLC Design", area: "micro", pub: false, imp: true,
      ask: "Design a branch predictor, a BTB and an LLC replacement policy in C++.",
      baselines: "Improved",
      runs: { neon: "NNN", opus: "NNN", carbon: "NNN", gpt: "NNN", argon: "NNN", flash: "NNN" } },
    { id: "cgra-compiler", name: "CGRA Compiler", area: "cgra", pub: true, imp: true,
      ask: "Write a mapping compiler for a CGRA.",
      baselines: "AHA flow, improved",
      runs: { neon: "XXX", opus: "XNX", carbon: "XXX", gpt: "NXN", argon: "XXX", flash: "XXX" } },
    { id: "multi-fpga", name: "Multi-FPGA Partitioning", area: "fpga", pub: true, imp: false,
      ask: "Write a multi-FPGA hypergraph partitioner.",
      baselines: "Mt-KaHyPar, KaHyPar-E",
      runs: { neon: "XNP", opus: "XNN", carbon: "NXX", gpt: "PNN", argon: "NNN", flash: "NXN" } },
    { id: "llm-mapping", name: "LLM Accelerator Mapping", area: "dnn", pub: true, imp: false,
      ask: "Map LLM layers onto an accelerator.",
      baselines: "FFM",
      runs: { neon: "NNN", opus: "NNN", carbon: "NNN", gpt: "NNN", argon: "NNN", flash: "XNN" } },
    { id: "sim-proto", name: "Simulator Prototyping", area: "sim", pub: false, imp: false,
      ask: "Write a C++ processor simulator.",
      baselines: "ChampSim**",
      runs: { neon: "CCX", opus: "CCC", carbon: "CCC", gpt: "CCC", argon: "XXX", flash: "CCC" } },
  ],

  /* Figure 5 of the paper: the median score of each agent's correct runs on the 11 tasks with both baselines,
     where 0 is the strongest published baseline and 1 the strongest improved baseline; null = no correct run.
     Computed from per_task_ratios_arxiv.csv and per_task_baselines_arxiv.csv of the final snapshot
     (60 scores: 27 at or above 1, 12 below 0, 21 between, as in the paper). */
  scores: {
    "accel-dse": { neon: 1.026, opus: 1.025, carbon: 1.026, gpt: 1.026, argon: 1.016, flash: 0.694 },
    "m2ndp-spmv": { neon: 2.366, opus: 2.431, carbon: 2.399, gpt: 1.861, argon: 1.988, flash: 0.332 },
    "neutral-atom": { neon: 2.381, opus: 0.931, carbon: 1.037, gpt: 2.343, argon: 1.03, flash: -0.312 },
    "sparse-attn-rtl": { neon: 1.027, opus: 1.019, carbon: 1.004, gpt: 0.893, argon: 0.964, flash: 0.738 },
    "mx-isa": { neon: 58.411, opus: 50.173, carbon: 21.147, gpt: -0.538, argon: 32.011, flash: -12.64 },
    "dosa-repro": { neon: 1.128, opus: 0.543, carbon: 0.943, gpt: 0.953, argon: null, flash: null },
    "dram-sched": { neon: 1.062, opus: 0.658, carbon: 0.66, gpt: 0.864, argon: 0.787, flash: 0.625 },
    "nn-pim": { neon: 0.693, opus: 0.793, carbon: 0.773, gpt: 0.785, argon: 0.602, flash: -0.092 },
    "bp-64kb": { neon: -0.956, opus: 4.489, carbon: 1.565, gpt: -14.92, argon: -6.132, flash: -63.395 },
    "cuda-suite": { neon: 0.581, opus: 0.076, carbon: -0.393, gpt: -0.778, argon: -1.455, flash: -4.565 },
    "cgra-compiler": { neon: null, opus: 28.279, carbon: null, gpt: 27.759, argon: null, flash: null },
  },
  /* Table 8 of the paper: the design-workflow prompt against the default prompt (score = median ratio to the
     task's strongest baseline on the held-out workloads; wins = runs of three that beat it). */
  promptStudy: [
    ["Accelerator DSE", "GPT-6.1 Sol", "1.006", 3, "1.002", 3],
    ["LLM Accelerator Mapping", "GPT-6.1 Sol", "0.917", 0, "0.951", 0],
    ["64 KB Branch Predictor", "GPT-6.1 Sol", "0.961", 0, "0.962", 0],
    ["DRAM Scheduler", "GPT-6.1 Sol", "0.987", 0, "0.982", 0],
    ["64 KB Branch Predictor", "Opus 5.5", "1.009", 3, "0.999", 1],
    ["DRAM Scheduler", "Opus 5.5", "0.966", 0, "0.982", 0],
  ],

  /* Releases. */
  releases: [
    { name: "ArchEval v0.5", status: "Released July 2026",
      text: "First preprint and workshop release.", link: "https://arxiv.org/abs/2607.03601" },
    { name: "ArchEval v1", status: "Current release",
      text: "15 tasks in 10 areas, written by nine PhD students from six universities. Six agents evaluated three times on every task." },
    { name: "Next release", status: "Open for tasks",
      text: "Open for new tasks from the community." },
  ],

  /* People, in the order of the arXiv paper. [name, institution number, co-first author]. */
  authors: [
    ["Chenyu Wang", 1, true], ["Zishen Wan", 2, true], ["Andrew Cheng", 1], ["Minxing Chu", 3],
    ["Steven Dillmann", 4], ["Haebin Do", 1], ["Varun Gohil", 5], ["Haiyue Ma", 6], ["Jeffrey Ma", 1],
    ["Shvetank Prakash", 1], ["Zhenting Qi", 1], ["Jiahe Shi", 5], ["Genhao Zhang", 2], ["Yichong Zhang", 2],
    ["Yiwei Zhao", 7], ["David Brooks", 1], ["Gu-Yeon Wei", 1], ["Abraham Gonzalez", 8], ["Akanksha Jain", 8],
    ["Parthasarathy Ranganathan", 8], ["Yilun Du", 1], ["Vijay Janapa Reddi", 1],
  ],
  institutions: [
    "Harvard University", "Columbia University", "Brown University", "Stanford University",
    "Massachusetts Institute of Technology", "Princeton University", "Indiana University Bloomington", "Google",
  ],
  /* Two groups on the contributors page (owner, 2026-12-05): the task contributors, who wrote the tasks, and the
     benchmark organizing team, which is every other author. A project lead who also wrote tasks is in both groups. Order within a
     group follows the paper. */
  projectLeads: ["Chenyu Wang", "Zishen Wan"],   // owner, 2026-12-05; both are listed on the contact page
  taskContributors: ["Chenyu Wang", "Minxing Chu", "Haebin Do", "Varun Gohil", "Haiyue Ma", "Jiahe Shi", "Genhao Zhang", "Yichong Zhang", "Yiwei Zhao"],
  /* Harvard, Columbia and Google lead ArchEval; the other institutions are those of the task authors (owner, 2026-12-05). */
  /* Small institution icons, in the order of `institutions`; shown as a badge after each person's name. */
  institutionIcons: ["harvard", "columbia", "brown", "stanford", "mit", "princeton", "indiana", "google"],
  /* Official wordmarks (from Wikimedia Commons); h is the display height in px, set so that the marks look the same size. */
  leads: [
    { name: "Harvard University", short: "Harvard", logo: "assets/logos/harvard.png", h: 40 },
    { name: "Columbia University", short: "Columbia", logo: "assets/logos/columbia.png", h: 36 },
    { name: "Google", short: "Google", logo: "assets/logos/google.png", h: 34 },
  ],
  /* Advising (owner, 2026-12-17): Stanford and the Terminal-Bench-Science team; Steven Dillmann advises. */
  advisors: ["Steven Dillmann"],
  advisingTeam: { name: "Terminal-Bench-Science team", url: "https://www.terminal-bench-science.ai/" },
  taskInstitutions: [
    { name: "Brown University", logo: "assets/logos/brown.png", h: 18 },
    { name: "Stanford University", logo: "assets/logos/stanford.png", h: 23 },
    { name: "Massachusetts Institute of Technology", logo: "assets/logos/mit.png", h: 30 },
    { name: "Princeton University", logo: "assets/logos/princeton.png", h: 30 },
    { name: "Indiana University Bloomington", logo: "assets/logos/indiana.png", h: 25 },
  ],
};

/* Pairwise win rates (%), row agent against column agent, per task and over all tasks. Same rule as Table 6:
   the run with the higher final score wins, a run that is not correct scores 0, differences under 1% are ties.
   From snapshot-gemini4-20261205/levels.csv; the row means reproduce the win rates of Table 6. */
window.ARCHEVAL.pairwise = {"order": ["neon", "opus", "carbon", "gpt", "argon", "flash"], "all": [[null, 56, 64, 64, 76, 86], [44, null, 60, 61, 73, 93], [36, 40, null, 59, 68, 88], [36, 39, 41, null, 67, 96], [24, 27, 32, 33, null, 79], [14, 7, 12, 4, 21, null]], "tasks": {"accel-dse": [[null, 50, 50, 50, 67, 100], [50, null, 50, 50, 67, 100], [50, 50, null, 50, 67, 100], [50, 50, 50, null, 67, 100], [33, 33, 33, 33, null, 67], [0, 0, 0, 0, 33, null]], "joint-bp-btb-llc": [[null, 50, 50, 50, 39, 94], [50, null, 50, 50, 44, 94], [50, 50, null, 56, 50, 94], [50, 50, 44, null, 39, 94], [61, 56, 50, 61, null, 100], [6, 6, 6, 6, 0, null]], "bp-64kb": [[null, 17, 39, 94, 78, 100], [83, null, 67, 100, 100, 100], [61, 33, null, 100, 89, 100], [6, 0, 0, null, 39, 100], [22, 0, 11, 61, null, 100], [0, 0, 0, 0, 0, null]], "sim-proto": [[null, 0, 6, 28, 83, 67], [100, null, 100, 100, 100, 100], [94, 0, null, 78, 100, 100], [72, 0, 22, null, 100, 100], [17, 0, 0, 0, null, 0], [33, 0, 0, 0, 100, null]], "dosa-repro": [[null, 100, 100, 100, 100, 100], [0, null, 0, 0, 100, 100], [0, 100, null, 56, 100, 100], [0, 100, 44, null, 100, 100], [0, 0, 0, 0, null, 50], [0, 0, 0, 0, 50, null]], "dram-sched": [[null, 100, 94, 72, 83, 78], [0, null, 50, 28, 28, 56], [6, 50, null, 33, 28, 56], [28, 72, 67, null, 44, 61], [17, 72, 72, 56, null, 61], [22, 44, 44, 39, 39, null]], "cgra-compiler": [[null, 33, 50, 17, 50, 50], [67, null, 67, 33, 67, 67], [50, 33, null, 17, 50, 50], [83, 67, 83, null, 83, 83], [50, 33, 50, 17, null, 50], [50, 33, 50, 17, 50, null]], "nn-pim": [[null, 6, 33, 11, 56, 72], [94, null, 72, 50, 94, 100], [67, 28, null, 28, 67, 72], [89, 50, 72, null, 94, 100], [44, 6, 33, 6, null, 100], [28, 0, 28, 0, 0, null]], "mx-isa": [[null, 44, 67, 67, 61, 67], [56, null, 89, 100, 89, 100], [33, 11, null, 100, 56, 100], [33, 0, 0, null, 33, 100], [39, 11, 44, 67, null, 67], [33, 0, 0, 0, 33, null]], "llm-mapping": [[null, 83, 67, 100, 100, 100], [17, null, 44, 100, 83, 100], [33, 56, null, 94, 83, 100], [0, 0, 6, null, 67, 100], [0, 17, 17, 33, null, 100], [0, 0, 0, 0, 0, null]], "m2ndp-spmv": [[null, 44, 50, 67, 67, 89], [56, null, 56, 94, 89, 100], [50, 44, null, 100, 94, 100], [33, 6, 0, null, 50, 100], [33, 11, 6, 50, null, 94], [11, 0, 0, 0, 6, null]], "sparse-attn-rtl": [[null, 50, 83, 100, 100, 100], [50, null, 61, 100, 100, 100], [17, 39, null, 89, 94, 100], [0, 0, 11, null, 33, 100], [0, 0, 6, 67, null, 100], [0, 0, 0, 0, 0, null]], "multi-fpga": [[null, 72, 78, 50, 61, 72], [28, null, 56, 0, 0, 72], [22, 44, null, 0, 11, 44], [50, 100, 100, null, 56, 100], [39, 100, 89, 44, null, 100], [28, 28, 56, 0, 0, null]], "cuda-suite": [[null, 100, 100, 100, 100, 100], [0, null, 100, 100, 100, 100], [0, 0, null, 67, 67, 100], [0, 0, 33, null, 100, 100], [0, 0, 33, 0, null, 100], [0, 0, 0, 0, 0, null]], "neutral-atom": [[null, 83, 100, 61, 100, 100], [17, null, 39, 17, 39, 100], [0, 61, null, 11, 61, 100], [39, 83, 89, null, 100, 100], [0, 61, 39, 0, null, 100], [0, 0, 0, 0, 0, null]]}};
