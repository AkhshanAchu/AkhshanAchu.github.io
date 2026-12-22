// =====================================================================
//  ALL PORTFOLIO CONTENT LIVES HERE. Edit this file to update the site.
//  (Plain script, not an ES module, so index.html also works when you
//   just double-click it.)
// =====================================================================
window.PORTFOLIO = {

  PROFILE: {
    name: "Akhshan P",
    title: "AI Researcher · M.Tech AI & Data Science",
    org: "Cognition Research Lab, Shiv Nadar University Chennai",
    tagline: "AI Researcher // Reversible Hardware // Optimisation // Vision",
    bio: "I build things at the edge of learning and hardware: reversible-logic accelerators for genomics and swarm optimisation, and vision / generative models for deepfakes, inpainting and medical VQA. Gaming Club President, and a hackathon regular.",
    now: "Now: Low-footprint models & optimisation · reversible datapaths on Alveo U55C · live EEG pipelines.",
    email: "akhshanachu@gmail.com",
    github: "https://github.com/AkhshanAchu",
    githubUser: "AkhshanAchu",
    linkedin: "https://www.linkedin.com/in/akhshan-p/",
    // Your photo: put a square image (400px+) at assets/avatar.jpg.
    // Until it exists, a pixel-brain icon is shown instead.
    avatar: "avatar.png",
    // Put a copy of your resume WITHOUT your phone number at this path,
    // then the "Download CV" button appears automatically.
    cv: "Resume.pdf",            // e.g. "assets/Akhshan_P_Resume.pdf"
    scholar: "",       // Google Scholar URL (optional)
    orcid: ""          // ORCID URL (optional)
  },

  STATS: [
    { label: "Computer Vision", value: 90 },
    { label: "Deep Learning / GenAI", value: 88 },
    { label: "Metaheuristic Optimisation", value: 85 },
    { label: "Reversible Logic / FPGA", value: 80 },
    { label: "Parallel & GPU Computing (CUDA, MPI)", value: 82 },
    { label: "Signal Processing (Φ-OTDR, WiFi CSI, EEG)", value: 78 },
    { label: "Hackathon Clutch Factor", value: 95 }
  ],

  EDUCATION: [
    { save: "SAVE 2", degree: "M.Tech, Artificial Intelligence & Data Science", school: "Shiv Nadar University Chennai", years: "2025 – Present", score: "CGPA 9.47", note: "Postgraduate Researcher, Cognition Research Lab", current: true },
    { save: "SAVE 1", degree: "B.Tech, Artificial Intelligence & Data Science", school: "Shiv Nadar University Chennai", years: "2021 – 2025", score: "CGPA 8.6 · First Class with Distinction", note: "Core Member, Coding Club & Deep Learning Research Lab; Undergraduate Researcher" }
  ],

  EXPERIENCE: [
    { world: "5-1", org: "Cognition Research Lab, Shiv Nadar University Chennai", role: "Postgraduate Researcher", dates: "May 2025 – Present", icon: "dna",
      points: [
        "Hardware acceleration of genome sequence matching with reversible logic: a Smith–Waterman datapath written in SyReC, synthesised to Verilog and run on an AMD Alveo U55C FPGA, with traceback done by running the circuit backwards.",
        "Parallel string matching with metaheuristics: nine optimisers inside a C++ short-read aligner, with hand-written CUDA kernels and MPI-based parallelisation across reads.",
        "Reversible-logic versions of swarm optimisers, synthesised to circuits and implemented on FPGA."
      ]},
    { world: "4-1", org: "NITTTR Chennai", role: "Research Intern", dates: "May 2026 – Present", icon: "wave",
      points: [
        "Camera-free human and weapon detection using WiFi Channel State Information (CSI) from ESP32 sensor nodes.",
        "Signal-processing and deep-learning pipelines on CSI amplitude and phase for presence, activity recognition, fall detection and weapon detection.",
        "Optimised and deployed models for real-time, low-latency inference on edge devices."
      ]},
    { world: "3-2", org: "IIT Madras · MeitY project", role: "Project Researcher, Emotional TTS", dates: "", icon: "mic",
      points: [
        "Emotional text-to-speech for Indian languages under a MeitY (Government of India) project.",
        "Modified FastSpeech 2 for emotion: emotion-aware prosody through the duration, pitch and energy predictors.",
        "Optimised the model for faster inference."
      ]},
    { world: "3-1", org: "IIT Madras", role: "Research Intern", dates: "May 2024 – Aug 2024", icon: "wave",
      points: [
        "Pipeline-integrity surveillance using phase-sensitive OTDR (Φ-OTDR) signal acquisition.",
        "Deep learning for activity classification and threat identification on processed signals.",
        "Parallelised the simulation code for synthetic data generation, greatly increasing training-data throughput."
      ]},
    { world: "2-1", org: "Cyber Crime Wing, Tamil Nadu Police", role: "AI/DS Intern", dates: "Jun 2023 – Jul 2023", icon: "eye",
      points: [
        "Tableau dashboards mapping cyber-crime hotspots and awareness.",
        "NLP text classification to auto-categorise complaints from the portal for faster response."
      ]},
    { world: "1-1", org: "NIT Tiruchirappalli", role: "Research Intern", dates: "Apr 2023 – May 2023", icon: "image",
      points: [
        "Real-time facial image completion with a Self-Attention GAN plus a reinforcement-learning agent navigating the latent space.",
        "Mask-free reconstruction: frozen pre-trained GAN + lightweight latent adaptor trained by an RL agent."
      ]}
  ],

  // status: "published" | "accepted" | "review" | "manuscript"
  PAPERS: [
    { status: "manuscript", title: "RevGENE: A Logically Reversible Smith–Waterman Datapath with Traceback by Inverse Execution",
      authors: "Madhankumar P, Akhshan P, Sadanand Venkataraman, Nandhini Ramachandran, Santhi Natarajan",
      venue: "Manuscript, 2026 · Cognition Lab, SNU Chennai", icon: "dna",
      stats: ["141.3 MHz on Alveo U55C", "83 ancilla / DP cell", "1 cell / PE / cycle", "56 pJ per cell"],
      summary: "Reformulates Smith–Waterman alignment as a bijective state transition that keeps a 3-bit decision witness per cell, so traceback becomes running the datapath backwards instead of walking an off-chip pointer matrix. Specified in SyReC, synthesised to Verilog, placed and routed on FPGA.",
      pdf: "", code: "" },
    // Under double-blind review: title and numbers kept generic on purpose.
    // Replace with the real title/venue/PDF once decisions are out.
    { status: "review", title: "Reversible-logic formulation of a swarm optimiser (title withheld during double-blind review)",
      authors: "Akhshan P et al.",
      venue: "Under review, 2026", icon: "chip",
      stats: ["SyReC → Verilog", "Alveo U55C", "Runs backward"],
      summary: "Separates a swarm optimiser's update into information-preserving and lossy operations and builds a reversible mover that recovers past swarm states by running the circuit in reverse instead of storing history. Details after the review period.",
      pdf: "", code: "" },
    { status: "manuscript", title: "Search and Destroy (SnD): A Role-Based Metaheuristic Optimization Algorithm",
      authors: "Akhshan P et al.",
      venue: "Manuscript, 2026", icon: "target",
      stats: ["4 agent roles", "CEC-2014 · D = 100", "Friedman avg. rank 2.10 (2nd of 9)"],
      summary: "Inspired by tactical-shooter team roles: initiators explore with Lévy flights, duelists exploit hotspots, controllers stabilise toward local consensus, and sentinels refine around the global best. Benchmarked against GWO, PSO, GOA, SSA, SCA and others. (The swarm in the header is SnD, live.)",
      pdf: "", code: "https://github.com/AkhshanAchu/Valo-Algorithm" },
    { status: "published", title: "CAM-Net: Memory-Efficient and Context-Aware SSM for Image Inpainting",
      authors: "Saloni J*, Akhshan P*, Chandrakala S. (*equal contribution)",
      venue: "International Journal of Pattern Recognition and Artificial Intelligence (IJPRAI)", icon: "image",
      stats: ["Mamba / selective SSM", "Multi-kernel refinement", "Lightweight"],
      summary: "A lightweight inpainting architecture pairing adaptive multi-kernel refinement with selective state-space modules for long-range context, at lower cost than transformer inpainters.",
      pdf: "", code: "" },
    { status: "accepted", title: "ConvNeXt-Based Approach for Intrusion Detection in Pipelines Using Φ-OTDR in DAS",
      authors: "Akhshan P, Nandha Kishore, Chandrakala S., Balaji",
      venue: "Photonics Conference, IIT Kharagpur, 2024", icon: "wave",
      stats: ["Distributed acoustic sensing", "ConvNeXt"],
      summary: "Deep-learning intrusion and threat detection on fibre-optic distributed acoustic sensing signals for pipeline surveillance.",
      pdf: "", code: "" },
    { status: "published", title: "UM-ViT: Unified Multiscale ViT for Deepfake Detection",
      authors: "Akhshan P*, Taneti Sanjay, Chandrakala S.",
      venue: "IEEE SP Cup 2024, Deepfake Challenge: ranked 12th worldwide", icon: "eye",
      stats: ["92.15% on WildDeepFake", "12th worldwide"],
      summary: "A multiscale vision transformer with unified cross-fusion blocks that catches spatial, spectral and texture inconsistencies in manipulated media.",
      pdf: "", code: "https://github.com/AkhshanAchu/DeepFake-Detection" }
  ],

  // tags: vision | genai | optim | hardware | systems
  PROJECTS: [
    { title: "RevGENE", hook: "Reversible systolic accelerator for Smith–Waterman alignment", tags: ["hardware"], icon: "dna", stack: ["SyReC", "Verilog", "Vivado", "Alveo U55C"], link: "" },
    { title: "Metaheuristic Genomic Read Alignment", hook: "Nine optimisers (PSO, GWO, DE, IWO, SnD…) replace Smith–Waterman inside a C++/MPI short-read aligner. Read-level MPI scales 10–20× on 96 threads; a hand-written CUDA backend matches the CPU bit for bit", tags: ["optim", "systems"], icon: "dna", stack: ["C++", "MPI", "CUDA", "Python", "PyTorch"], link: "" },
    { title: "Reversible Grey Wolf Optimizer", hook: "A GWO pack update that runs backwards: any past swarm state is rewound exactly from a tiny leader record. Synthesised from SyReC and built as a full optimiser on an Alveo U55C FPGA", tags: ["hardware", "optim"], icon: "chip", stack: ["SyReC", "Verilog", "Vivado", "Alveo U55C"], link: "" },
    { title: "Search & Destroy", hook: "Novel role-based metaheuristic inspired by tactical-shooter team roles: 4 agent roles explore, exploit, stabilise and refine. 2nd of 9 on CEC-2014 (D = 100)", tags: ["optim"], icon: "target", stack: ["Python", "NumPy", "CEC-2014"], link: "https://github.com/AkhshanAchu/Valo-Algorithm" },
    { title: "SyReC → Verilog", hook: "Turns reversible SyReC circuits into named-port, synthesisable Verilog", tags: ["hardware"], icon: "chip", stack: ["Python", "mqt.syrec", "Verilog"], link: "https://github.com/AkhshanAchu/SyrecConverter" },
    { title: "OptimZoo", hook: "Modular metaheuristic library with benchmark suite and landscape visualisation", tags: ["optim"], icon: "star", stack: ["Python", "NumPy", "Matplotlib"], link: "https://github.com/AkhshanAchu/OptimZoo" },
    { title: "FineTune Studio", hook: "Local full-stack UI to fine-tune, evaluate and serve LLMs on one GPU", tags: ["genai", "systems"], icon: "brain", stack: ["TypeScript", "Unsloth", "PEFT / LoRA", "Ollama"], link: "https://github.com/AkhshanAchu/LLMTrainer" },
    { title: "TorchScope", hook: "Inspect any .pt / .pth checkpoint: graph, tensor stats, health report", tags: ["systems"], icon: "eye", stack: ["PyTorch", "safetensors", "Python"], link: "https://github.com/AkhshanAchu/TorchPthScope" },
    { title: "PyTorch Model Studio", hook: "Watch tensor shapes and timings light up live through any nn.Module", tags: ["systems"], icon: "gamepad", stack: ["PyTorch", "torch.fx", "Python"], link: "https://github.com/AkhshanAchu/TorchVisualizer" },
    { title: "EEG-Relay", hook: "Streams a live 128-channel EEG amp off Net Station to any machine", tags: ["systems"], icon: "wave", stack: ["Python", "Sockets", "Live viewer"], link: "https://github.com/AkhshanAchu/EEG-Relay" },
    { title: "WiFi CSI Sensing", hook: "Camera-free human and weapon detection from ESP32 WiFi signals", tags: ["systems", "vision"], icon: "wave", stack: ["ESP32", "CSI", "Edge inference"], link: "https://github.com/AkhshanAchu/WiFi-CSI-Human-And-Weapon-Detection" },
    { title: "MedFusion", hook: "Multi-encoder medical VLM for VQA and report generation", tags: ["genai", "vision"], icon: "brain", stack: ["PVTv2", "ConvNeXt", "CLIP", "LLaMA-3", "QLoRA"], link: "" },
    { title: "Lung Hybrid Classifier", hook: "Attention U-Net + ConvNeXt/ResNet + Firefly/PSO feature selection for chest X-rays", tags: ["vision", "optim"], icon: "heart", stack: ["PyTorch", "U-Net", "ConvNeXt", "PSO"], link: "https://github.com/AkhshanAchu/Lung-Hybrid-Classification" },
    { title: "WikiArt CRNN-Mamba", hook: "Multi-task art classification with hyperbolic (Poincaré) retrieval", tags: ["vision"], icon: "image", stack: ["EfficientNet", "Bi-GRU", "Mamba"], link: "https://github.com/AkhshanAchu/WikiArt-AR" },
    { title: "EmotionalTTS", hook: "Emotional text-to-speech for Indian languages, built on a modified FastSpeech 2 and tuned for fast inference (MeitY project, IIT Madras)", tags: ["genai"], icon: "mic", stack: ["PyTorch", "FastSpeech 2", "Audio DSP"], link: "" },
    { title: "MCAM-Net", hook: "Memory-efficient inpainting with Mamba blocks", tags: ["vision", "genai"], icon: "image", stack: ["PyTorch", "Mamba / SSM"], link: "" },
    { title: "UM-ViT Deepfake Detection", hook: "92.15% on WildDeepFake, SP Cup 2024 #12 worldwide", tags: ["vision"], icon: "eye", stack: ["PyTorch", "ViT", "Cross-fusion"], link: "https://github.com/AkhshanAchu/DeepFake-Detection" },
    { title: "Fill-GAN-Net", hook: "Mask-free face inpainting: SAGAN + latent adaptor", tags: ["vision", "genai"], icon: "image", stack: ["PyTorch", "SAGAN", "CelebA"], link: "https://github.com/AkhshanAchu/Fill-GAN-Net" },
    { title: "WhatsApp RAG v2", hook: "Semantic + emotional search over Tanglish chats with a local LLM", tags: ["genai", "systems"], icon: "chat", stack: ["Streamlit", "Ollama", "Sentence-Transformers"], link: "https://github.com/AkhshanAchu/Whatsapp-RAG-v2" },
    { title: "Sim-Evol", hook: "Predator vs prey neural nets that evolve in real time", tags: ["optim"], icon: "gamepad", stack: ["Python", "NumPy", "Pygame", "GA"], link: "https://github.com/AkhshanAchu/Sim-Evol" },
    { title: "Genetic-Parallel", hook: "Genetic algorithm trains an MNIST network, parallelised with OpenMP", tags: ["optim", "systems"], icon: "chip", stack: ["C++17", "OpenMP"], link: "https://github.com/AkhshanAchu/Genetic-Parallel" }
  ],

  // Published / open-source packages. The version is read live from PyPI.
  OPENSOURCE: [
    { name: "torchmine", pypi: "torchmine", icon: "coin", version: "0.1.0", license: "MIT",
      hook: "A supporter for plain PyTorch training. Not a framework.",
      points: [
        "Keeps your own nn.Module, optimizer, loss and DataLoader: nothing is wrapped or replaced.",
        "summary() for layer shapes and params, doctor() for pre-training checks (gradient flow, NaNs, loader speed).",
        "A Trainer with AMP and EMA, plus inspect() to see how well the model learned. Every feature works on its own."
      ],
      stack: ["Python", "PyTorch", "pytest", "ruff"],
      github: "https://github.com/AkhshanAchu/torchmine",
      pypiUrl: "https://pypi.org/project/torchmine/" }
  ],

  ACHIEVEMENTS: [
    { rank: "1ST", name: "SIH 2023 — Winners", detail: "Smart India Hackathon (MoD & MoE, AICTE) · Dec 2023", score: 999999 },
    { rank: "2ND", name: "TN Police Hackathon — Winners", detail: "Cyber Police Wing, Tamil Nadu · Apr 2023", score: 900000 },
    { rank: "3RD", name: "IEEE SP Cup 2024 — #12 World", detail: "Deepfake Detection Challenge", score: 812000 },
    { rank: "4TH", name: "Top 8 in 8 Hackathons", detail: "Finished among the top 8 teams eight times", score: 640000 },
    { rank: "5TH", name: "4× Special Mentions", detail: "National hackathons: innovation & execution", score: 500000 },
    { rank: "6TH", name: "Gaming Club President", detail: "Shiv Nadar University Chennai", score: 420000 }
  ],

  // { name: "...", issuer: "Coursera", date: "2024", url: "https://..." }
  // Leave empty to hide the section.
  CERTS: [],

  SKILLS: {
    "Languages":                 { arc: "WEAPONS",   icon: "scroll",  items: ["Python", "C++", "C", "CUDA C++", "TypeScript", "Verilog", "Java"] },
    "Deep Learning":             { arc: "SPELLS",    icon: "brain",   items: ["PyTorch", "JAX", "TensorFlow", "Hugging Face", "Transformers / ViT", "GANs & Diffusion", "VLMs / Multimodal LLMs", "State-Space Models (Mamba)", "Neural TTS"] },
    "LLMs & Efficient AI":       { arc: "POWER-UPS", icon: "star",    items: ["LLM fine-tuning (LoRA / QLoRA)", "Unsloth / PEFT", "Quantization", "Low-footprint models", "Edge deployment (ESP32)", "Ollama / local LLMs", "RAG"] },
    "HPC & GPU":                 { arc: "BOOSTS",    icon: "coin",    items: ["CUDA kernels", "MPI", "OpenMP", "Multiprocessing", "Profiling & scaling (Amdahl, Karp–Flatt)"] },
    "Optimisation & Research":   { arc: "STRATEGY",  icon: "target",  items: ["Metaheuristics (PSO, GWO, DE, IWO)", "Benchmarking (CEC-2014)", "Statistical testing (Friedman, Wilcoxon)", "Reproducible experiments"] },
    "Hardware & Tools":          { arc: "ARTIFACTS", icon: "chip",    items: ["SyReC → Verilog", "Vivado / Alveo U55C FPGA", "Reversible logic", "Linux", "Git", "Gradio / Streamlit", "OpenCV", "scikit-learn", "NumPy"] }
  }
};
