/* ArchEval site data. Edit this file to update the leaderboard, tasks and people.
   Every number comes from the ArchEval v1 arXiv paper ("Evaluating AI Agents on Open-Ended Computer Architecture
   Design", repository billwang485/ArchEval-V1-arxiv): Table 2 (tasks), Table 6 (agents) and the final evaluation
   snapshot of 2026-12-05 (archeval_writing/arxiv_v1_data/table6/snapshot-gemini4-20261205, per-run outcomes).
   Fields marked TBD are not yet decided; pages show them as visible placeholders. */

window.ARCHEVAL = {
  version: "v1",
  paperTitle: "Evaluating AI Agents on Open-Ended Computer Architecture Design",
  paperV05: "https://arxiv.org/abs/2607.03601",
  arch2: "https://doi.org/10.1109/MC.2024.3521641",
  repo: null,            // TBD: public code repository URL
  harborDataset: null,   // TBD: e.g. "archeval/archeval-bench@v1"
  canaryGuid: null,      // TBD: canary GUID embedded in task files
  /* Contact (owner, 2026-12-05): the project lead only. */
  contact: [
    { name: "Chenyu Wang", role: "Project lead", affiliation: "Harvard University", email: "chenyu_wang@seas.harvard.edu" },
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

  /* Releases. */
  releases: [
    { name: "ArchEval v0.5", status: "Released July 2026",
      text: "First preprint and workshop release.", link: "https://arxiv.org/abs/2607.03601" },
    { name: "ArchEval v1", status: "Current release",
      text: "15 tasks in 10 areas, written by nine PhD students from six universities. Six agents evaluated three times on every task." },
    { name: "Next release", status: "TBD",
      text: "Open for new tasks from the community. Timeline to be announced." },
  ],

  /* People, in the order of the arXiv paper. [name, institution number, co-first author]. */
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
  /* Two groups on the contributors page (owner, 2026-12-05): the task contributors, who wrote the tasks, and the
     benchmark organizing team, which is every other author. The project lead is in both groups. Order within a
     group follows the paper. */
  projectLead: "Chenyu Wang",
  taskContributors: ["Chenyu Wang", "Minxing Chu", "Haebin Do", "Varun Gohil", "Haiyue Ma", "Jiahe Shi", "Genhao Zhang", "Yichong Zhang", "Yiwei Zhao"],
  /* Harvard, Columbia and Google lead ArchEval; the other institutions are those of the task authors (owner, 2026-12-05). */
  /* Small institution icons, in the order of `institutions`; shown as a badge after each person's name. */
  institutionIcons: ["harvard", "columbia", "brown", "stanford", "mit", "princeton", "indiana", "google"],
  /* Official wordmarks (from Wikimedia Commons); h is the display height in px, set so that the marks look the same size. */
  leads: [
    { name: "Harvard University", short: "Harvard", logo: "assets/logos/harvard.png", h: 40 },
    { name: "Columbia University", short: "Columbia", logo: "assets/logos/columbia.png", h: 36 },
    { name: "Google", short: "Google", icon: "assets/logos/i-google.png", iconH: 30, logo: "assets/logos/google.png", h: 34 },
  ],
  taskInstitutions: [
    { name: "Brown University", icon: "assets/logos/i-brown.png", logo: "assets/logos/brown.png", h: 18 },
    { name: "Stanford University", icon: "assets/logos/i-stanford.png", logo: "assets/logos/stanford.png", h: 23 },
    { name: "Massachusetts Institute of Technology", logo: "assets/logos/mit.png", h: 30 },
    { name: "Princeton University", icon: "assets/logos/i-princeton.png", logo: "assets/logos/princeton.png", h: 30 },
    { name: "Indiana University Bloomington", logo: "assets/logos/indiana.png", h: 25 },
  ],
};
