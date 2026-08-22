export const featuredResearch = {
  displayTitle: "Intracranial Hemorrhage Detection",
  subtitle: "EfficientNet-B3 vs ResNet-50 — a preliminary, compute-constrained benchmark",
  fullTitle:
    "EfficientNet-B3 and ResNet-50 for Detection of Intracranial Hemorrhage on Non-Contrast Computed Tomography: A Preliminary, Compute-Constrained Benchmark",
  role: "Research Team Member",
  status:
    "Submitted to multiple national conferences; currently being refined for further evaluation and potential international conference submission.",
  summary:
    "A research project I contribute to as part of a team investigating whether lightweight CNN architectures can provide useful intracranial hemorrhage (ICH) screening from non-contrast CT scans — even under real, limited-compute conditions. The goal isn't to replace radiologists, but to help re-prioritize which scans get reviewed first, particularly in settings where prompt radiological review isn't always available.",
  researchQuestion:
    "Can lightweight CNN architectures provide useful ICH screening performance when GPU access is limited and training has to survive interrupted, free-tier compute?",
  stats: [
    { value: "752,763", label: "Labeled axial CT slices available" },
    { value: "212,933", label: "Slices sampled for the benchmark" },
    { value: "5", label: "ICH subtypes classified" },
    { value: "2", label: "CNN architectures compared" },
    { value: "0", label: "Overlapping patients across splits" },
  ],
  dataset: {
    source:
      "Publicly available, de-identified RSNA Intracranial Haemorrhage Detection (RSNA-IHD) dataset.",
    subtypes: [
      "Epidural Hemorrhage (EDH)",
      "Subdural Hemorrhage (SDH)",
      "Intraparenchymal Hemorrhage (IPH)",
      "Intraventricular Hemorrhage (IVH)",
      "Subarachnoid Hemorrhage (SAH)",
      "Any Hemorrhage",
    ],
    splits: [
      { label: "Train", value: "148,753" },
      { label: "Validation", value: "31,915" },
      { label: "Test", value: "32,265" },
    ],
    note: "Split at the patient level, with no overlapping patients between sets.",
  },
  models: [
    {
      name: "EfficientNet-B3",
      params: "≈10.7M parameters",
      epochs: "1 epoch completed",
      anyHemorrhageAUC: "0.961",
    },
    {
      name: "ResNet-50",
      params: "≈25.6M parameters",
      epochs: "2 epochs completed",
      anyHemorrhageAUC: "0.959",
    },
  ],
  modelNote:
    "Both fine-tuned as multi-label classifiers using class-weighted binary cross-entropy loss. Training was affected by recurring computational interruptions on free-tier compute — these are preliminary results under unequal training exposure, not a definitive comparison.",
  findings: {
    current: [
      "Strong preliminary hemorrhage discrimination: EfficientNet-B3 reached an AUC of 0.961 for \u201cany hemorrhage\u201d after 1 epoch; ResNet-50 reached 0.959 after 2 epochs.",
      "Strong Intraventricular Hemorrhage (IVH) discrimination for both models, with AUC around 0.974–0.975.",
      "Identified a clear performance gap on Epidural Hemorrhage (EDH) — only ~1.5% of training slices — with AUC around 0.862–0.872 and sensitivity of 0.74.",
    ],
    next: [
      "Matched-epoch training for a fairer comparison",
      "DeLong statistical comparison between models",
      "Threshold recalibration",
      "Targeted oversampling and increased EDH loss weighting",
      "Potential dedicated EDH-vs-all classifier",
      "Exam-level aggregation (beyond slice-level evaluation)",
      "Evaluation under realistic hemorrhage prevalence",
      "External validation",
      "A segmentation module for hemorrhage localization",
    ],
  },
  limitations: [
    "Unequal / incomplete training between the two models",
    "Balanced ~50% test-set prevalence, which can inflate precision relative to real-world prevalence",
    "Slice-level (not exam-level) evaluation",
    "No external validation yet",
    "EDH class imbalance (~1.5% of training slices)",
    "Statistical comparison between models not yet completed",
  ],
  pipeline: [
    { label: "Clinical problem", value: "Diagnostic delay in ICH screening" },
    { label: "Deployment constraint", value: "Limited compute in low-resource settings" },
    { label: "Research question", value: "Can lightweight CNNs screen ICH well enough to help?" },
    { label: "Benchmark", value: "EfficientNet-B3 vs ResNet-50" },
    { label: "Preliminary finding", value: "Strong discrimination, but an EDH performance gap" },
    { label: "Open challenge", value: "Unequal training + class imbalance + no external validation" },
    { label: "Next steps", value: "Matched training, recalibration, oversampling, external validation" },
  ],
  disclaimer:
    "Intended to help re-prioritize scans for radiologist review — not to replace radiologist interpretation.",
};
