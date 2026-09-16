/* project registry, one object per project
 *   name, year, context (thesis|hackathon|coursework|course|personal),
 *   domain (vision|agents|systems|algorithms|nlp), stack[], note,
 *   links[{label, href}], with (team, optional), flag (optional badge)
 */

const PROJECTS = [
  {
    name: 'scene-graph-retrieval',
    year: '2026',
    context: 'coursework',
    domain: 'vision',
    stack: ['PyTorch Geometric', 'GNN', 'Metric learning', 'FAISS', 'NOMIC', 'Virtuoso', 'SLURM'],
    with: 'Santi Lisi, Francesco Granata',
    flag: 'report',
    note: 'Group course project. Scene-to-scene retrieval where two images count as similar for what they contain and how the objects relate, not for how they look. Each GQA image becomes a scene graph, enriched with an OWL ontology on Virtuoso and encoded by a GNN trained contrastively (GINE/SAGE, NT-Xent or triplet loss) into a 256-d embedding indexed with FAISS. On the 15k corpus the best model reaches HitRate@20 of 81.6% against 44% for CLIP. I worked on the data pipeline and NOMIC embeddings for nodes and edges, the semantic ground truth and positive mining, the graph encoder and the loss functions, the training runs on the SLURM cluster and the ablation study.',
    links: [
      { label: 'Repository', href: 'https://github.com/flynow-unict/scene-graph-metric-learning' },
      { label: 'Report', href: 'https://github.com/flynow-unict/scene-graph-metric-learning/blob/main/docs/REPORT.md' }
    ]
  },
  {
    name: 'image-restoration',
    year: '2026',
    context: 'coursework',
    domain: 'vision',
    stack: ['PyTorch', 'SRGAN', 'NAFNet', 'Uformer', 'DIV2K'],
    with: 'Santi Lisi, Francesco Granata',
    flag: 'report',
    note: 'Mixed Reality & Wearable Vision course project. Three families of architectures compared on the same job, recovering DIV2K images degraded by blur, downsampling, noise and JPEG compression applied in cascade. NAFNet as the CNN baseline, SRGAN/SRResNet for the GAN side, Uformer for the transformer side, all trained on the same seeded degraded set. I owned the SRGAN branch. SRResNet trained on MSE first (27.42 dB PSNR, 0.744 SSIM, up from 21.44 dB with the ImageNet weights), then the adversarial fine-tuning with perceptual loss, which trades a little PSNR (26.50 dB) for sharper detail.',
    links: [
      { label: 'Repository', href: 'https://github.com/flynow-unict/image-restoration' },
      { label: 'Report (pdf)', href: 'https://github.com/flynow-unict/image-restoration/blob/main/docs/relazione.pdf' }
    ]
  },
  {
    name: 'egosurgery',
    year: '2025',
    context: 'thesis',
    domain: 'vision',
    stack: ['PyTorch', 'OpenCV', 'Python', 'Object detection'],
    flag: 'thesis',
    note: 'Bachelor thesis. I trained and compared detection models on the EgoSurgery dataset to recognise hands, instruments and their interactions in first-person footage of real operations. The hard part is occlusion, since the surgeon\'s hands cover most of the scene and the camera never stays still. A good share of the write-up is about where the models fail.',
    links: [{ label: 'Thesis (pdf)', href: 'assets/Bthesis.pdf' }]
  },
  {
    name: 'absa-cloud',
    year: '2026',
    context: 'coursework',
    domain: 'systems',
    stack: ['FastAPI', 'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'AWS', 'RabbitMQ', 'SQS'],
    note: 'Cloud Computing course project, solo. The sentiment analysis pipeline below turned into a service, with a FastAPI endpoint that queues reviews, a PyABSA worker that consumes them, PostgreSQL behind. Phase A runs locally on Docker/k8s with RabbitMQ; phase B is the same code on AWS (EKS, SQS, RDS, S3 for the model checkpoint) with KEDA scaling the workers on queue length, all provisioned with Terraform and Ansible and deployed from GitHub Actions. Repository private for now.',
    links: []
  },
  {
    name: 'absa-trustpilot',
    year: '2026',
    context: 'coursework',
    domain: 'nlp',
    stack: ['Python', 'PyABSA', 'BERT', 'Playwright', 'Gemini', 'spaCy'],
    flag: 'fintech',
    note: 'Aspect-based sentiment analysis on Italian bank reviews from Trustpilot. A Playwright scraper collects 6,500+ reviews, a Gemini BIO-tagging pipeline produces the ground truth, and an LCF-ATEPC model on an Italian BERT backbone learns to score the app, the fees, the support and so on separately, so "great app, useless support" does not average out to neutral. 87.6% sentiment accuracy, 61.6% F1 on aspect extraction.',
    links: [{ label: 'Repository', href: 'https://github.com/Erewhon-proj/absa-trustpilot-banking' }]
  },
  {
    name: 'emoji-alignment',
    year: '2026',
    context: 'personal',
    domain: 'nlp',
    stack: ['PyTorch', 'RoBERTa', 'Sentence Transformers', 'Kaggle'],
    note: 'Emojis mean different things depending on the sentence, and a stock encoder lets the surrounding text dominate the embedding. RoBERTa fine-tuned with a triplet strategy and multiple-negatives ranking loss on a 100M-tweet corpus, with Unicode normalisation and hard-negative mining, takes emoji retrieval from 1.7% to 90.7% Top-5.',
    links: [{ label: 'Kaggle notebook', href: 'https://www.kaggle.com/code/dariolazzara/semantic-alignment-of-emojis-in-transformer-models' }]
  },
  {
    name: 'flynow',
    year: '2024',
    context: 'hackathon',
    domain: 'agents',
    stack: ['Python', 'LangChain', 'OpenAI API', 'Amadeus API', 'Telegram API'],
    flag: '2nd place',
    note: 'NeoData Hackathon (Hackatania) 2024, 48 hours, team of three that I led, second place out of about 120 teams. A Telegram bot that plans a trip by splitting the work across agents, one that searches flights on Amadeus, one hotels, one builds the itinerary. The same idea later grew into a Streamlit app with an MCP server and calendar integration.',
    links: [{ label: 'Repository', href: 'https://github.com/Erewhon-proj/Hackatania-FlyNow' }]
  },
  {
    name: 'boatguard',
    year: '2025',
    context: 'coursework',
    domain: 'systems',
    stack: ['Edge AI', 'ESP32', 'LoRa', 'Python', 'C++'],
    note: 'IoT course project. A boat left in a marina is watched by motion and speed sensors; a classifier learns what normal motion looks like (swell, wind, wakes) and flags the rest, running on the ESP32 itself. Alerts travel over a LoRa mesh with a two-layer encryption scheme. Most of the time went into collecting labelled data. The project was picked up as the base for further research in the course.',
    links: [{ label: 'Repository', href: 'https://github.com/UniCT-Internet-of-Things/BoatGuard' }]
  },
  {
    name: 'smartmaze',
    year: '2025',
    context: 'coursework',
    domain: 'systems',
    stack: ['Godot 4', 'GDScript', 'Python', 'A*', 'PID', 'DDS'],
    note: 'A simulated robot solves mazes it has never seen. Mazes come from Wilson\'s algorithm, the path from A*, a PID loop keeps the chassis on it inside Godot\'s physics. Simulator and Python controller talk over DDS.',
    links: [{ label: 'Repository', href: 'https://github.com/Erewhon-proj/SmartMaze' }]
  },
  {
    name: 'hga-wfvs',
    year: '2025',
    context: 'coursework',
    domain: 'algorithms',
    stack: ['Python', 'Genetic algorithms', 'Graph theory'],
    note: 'Hybrid genetic algorithm for the weighted feedback vertex set problem, the cheapest set of nodes whose removal makes a graph acyclic. NP-hard, so this combines a GA with local search and adapts mutation and crossover rates as the population converges.',
    links: [{ label: 'Repository', href: 'https://github.com/Erewhon-proj/HGA-WFVS' }]
  },
  {
    name: 'pyc-man',
    year: '2025',
    context: 'course',
    domain: 'algorithms',
    stack: ['Python', 'Pygame', 'pytest', 'GitHub Actions'],
    note: 'Pac-Man clone written for an external Quality Development course, so the interesting part is around the game as much as in it, with tests, linting and CI. In the game, each ghost chases by its own rule and difficulty scales per level (faster ghosts, shorter power-ups, higher multiplier).',
    links: [{ label: 'Repository', href: 'https://github.com/Erewhon-proj/Pyc-Man' }]
  },
  {
    name: 'designpatterns',
    year: '2024',
    context: 'personal',
    domain: 'systems',
    stack: ['Java', 'Software design'],
    note: 'Implementations of the classic design patterns in Java, written on my own while studying Software Engineering at Catania. Left public because other students kept asking for it; it is the most-starred thing on my GitHub.',
    links: [{ label: 'Repository', href: 'https://github.com/Erewhon-proj/DesignPatterns' }]
  }
];
