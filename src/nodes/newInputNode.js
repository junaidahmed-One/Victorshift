import AbstractNode from "../components/AbstractNode";

export default function NewInputNode({ data }) {
  return (
    <AbstractNode
      title="Input Node"
      outputs={[{ id: "output", label: "Output" }]}
    >
      <input
        type="text"
        value={data.value || ""}
        onChange={(e) => data.onChange?.(e.target.value)}
        className="border border-gray-300 rounded px-2 py-1 w-full"
        placeholder="Enter input..."
      />
    </AbstractNode>
  );
}
