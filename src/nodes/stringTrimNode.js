import AbstractNode from "../components/AbstractNode";

export default function StringTrimNode({ data }) {
  return (
    <AbstractNode
      title="String: Trim"
      inputs={[{ id: "text" }]}
      outputs={[{ id: "trimmed" }]}
    >
      <div className="text-gray-700">Removes whitespace from both ends.</div>
    </AbstractNode>
  );
}
