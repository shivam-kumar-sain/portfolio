import type { ComponentType, SVGProps } from "react";
import { FaAws } from "react-icons/fa6";
import {
  SiAngular,
  SiApachekafka,
  SiCelery,
  SiCss,
  SiDjango,
  SiDocker,
  SiElasticsearch,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiKeras,
  SiLangchain,
  SiLanggraph,
  SiLinux,
  SiLocust,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNumpy,
  SiPandas,
  SiPlotly,
  SiPostgresql,
  SiPytorch,
  SiPython,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSelenium,
  SiSqlalchemy,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import {
  Boxes,
  Braces,
  BrainCircuit,
  ChartColumn,
  CircleCheck,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Hash,
  Layers,
  MessagesSquare,
  Network,
  ScanSearch,
  Workflow,
} from "lucide-react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const techIcons: Record<string, IconComponent> = {
  Python: SiPython,
  FastAPI: SiFastapi,
  Django: SiDjango,
  "Django REST Framework": SiDjango,
  Flask: SiFlask,
  "REST APIs": Network,
  ORM: Database,
  Celery: SiCelery,
  Microservices: Boxes,
  SQLAlchemy: SiSqlalchemy,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  Redis: SiRedis,
  Elasticsearch: SiElasticsearch,
  "React.js": SiReact,
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,
  "Tailwind CSS": SiTailwindcss,
  Angular: SiAngular,
  LangChain: SiLangchain,
  LangGraph: SiLanggraph,
  RAG: Layers,
  "LLM Integration": BrainCircuit,
  Embeddings: Cpu,
  "Semantic Search": ScanSearch,
  NLP: MessagesSquare,
  "Scikit-learn": SiScikitlearn,
  TensorFlow: SiTensorflow,
  PyTorch: SiPytorch,
  Keras: SiKeras,
  BERT: Braces,
  Word2Vec: Hash,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  Matplotlib: ChartColumn,
  Seaborn: ChartColumn,
  Plotly: SiPlotly,
  Docker: SiDocker,
  "Docker Compose": SiDocker,
  AWS: FaAws,
  EC2: FaAws,
  S3: FaAws,
  Lambda: FaAws,
  Linux: SiLinux,
  Nginx: SiNginx,
  "CI/CD": GitBranch,
  Git: SiGit,
  GitHub: SiGithub,
  Selenium: SiSelenium,
  Locust: SiLocust,
  "API Testing": Network,
  "Performance Testing": Gauge,
  "Test Case Design": CircleCheck,
  Automation: Workflow,
  Kafka: SiApachekafka,
};

type TechIconProps = {
  name: string;
  className?: string;
};

export function TechIcon({ name, className = "h-3.5 w-3.5" }: TechIconProps) {
  const Icon = techIcons[name];

  if (Icon) {
    return <Icon aria-hidden="true" className={className} />;
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-[4px] border border-current/20 font-mono text-[0.5rem] leading-none ${className}`}
    >
      {name.slice(0, 1)}
    </span>
  );
}

const categoryIcons: Record<string, IconComponent> = {
  backend: Boxes,
  ai: BrainCircuit,
  databases: Database,
  frontend: Layers,
  devops: Cpu,
  data: ChartColumn,
  testing: Gauge,
};

export function CategoryIcon({
  id,
  className = "h-5 w-5",
}: {
  id: string;
  className?: string;
}) {
  const Icon = categoryIcons[id] ?? Layers;
  return <Icon aria-hidden="true" className={className} />;
}
