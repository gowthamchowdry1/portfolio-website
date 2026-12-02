import { Brain, Cloud, Cpu, Database, Layers, Server, Sparkles, Terminal } from "lucide-react";
import { SiPython, SiStreamlit } from "react-icons/si";
import { skillGroups } from "../../data/skills.js";
import { Badge } from "../ui/Badge.jsx";
import { Card } from "../ui/Card.jsx";
import { Reveal } from "../ui/Reveal.jsx";
import { Section } from "../ui/Section.jsx";

const SKILL_ICONS = {
  Python: SiPython,
  "Data Science": Brain,
  "Machine Learning": Cpu,
  "Generative AI": Sparkles,
  LangChain: Layers,
  Ollama: Terminal,
  ChromaDB: Database,
  SQL: Database,
  "Power BI": Server,
  Azure: Cloud,
  Streamlit: SiStreamlit,
};

export function Skills() {
  const groups = skillGroups?.filter((g) => g.items?.length > 0) ?? [];

  if (!groups.length) return null;

  return (
    <Section id="skills" eyebrow="Skills" title="Technical Stack">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {groups.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.05}>
              <Card className="h-full">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const Icon = SKILL_ICONS[item];
                    return (
                      <Badge key={item} tone="neutral">
                        {Icon && (
                          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        {item}
                      </Badge>
                    );
                  })}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}