import { ArrowRight, Database, Server, Workflow } from "lucide-react";
import type { Architecture as ArchitectureData } from "@/types/portfolio";

export function Architecture({ design }: { design: ArchitectureData }) {
  return (
    <figure>
      <div className="diagram" aria-hidden="true">
        <div className="diagram-node">
          <Workflow size={20} />
          {design.entry}
        </div>
        <ArrowRight size={18} />
        <div className="diagram-node">
          <Server size={20} />
          {design.service}
        </div>
        <ArrowRight size={18} />
        <div className="diagram-stores">
          {design.stores.map((store) => (
            <div className="diagram-node" key={store}>
              <Database size={18} />
              {store}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="timestamp">
        {design.entry} communicates with {design.service}, which uses{" "}
        {design.stores.join(" and ")}.
      </figcaption>
    </figure>
  );
}
