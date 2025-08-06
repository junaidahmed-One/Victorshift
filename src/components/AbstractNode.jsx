import React from "react";
import { Handle, Position } from "reactflow";
import clsx from "clsx";

/**
 * AbstractNode - A reusable wrapper for all nodes
 *
 * Props:
 *  - title: string (Node title shown in header)
 *  - children: ReactNode (custom content for the node)
 *  - inputs: array of { id: string, label?: string }
 *  - outputs: array of { id: string, label?: string }
 *  - className: string (extra Tailwind classes)
 */
export default function AbstractNode({
  title,
  children,
  inputs = [],
  outputs = [],
  className = "",
}) {
  return (
    <div
      className={clsx(
        "bg-white rounded-lg shadow-md border border-gray-300 min-w-[160px] overflow-hidden",
        className
      )}
    >
      <div className="bg-blue-600 text-white text-sm font-semibold px-3 py-2">
        {title}
      </div>

      {inputs.map((input) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ background: "#555" }}
        />
      ))}

      <div className="p-3 text-sm">{children}</div>

      {outputs.map((output) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ background: "#555" }}
        />
      ))}
    </div>
  );
}
