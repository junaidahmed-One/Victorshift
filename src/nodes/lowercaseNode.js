import AbstractNode from "../components/AbstractNode";

export default function LowercaseNode({ data }) {
  return (
    <AbstractNode
      title="Lowercase Node"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "output" }]}
    >
      <div className="text-gray-700">
        Converts text to <b>lowercase</b>.
      </div>
    </AbstractNode>
  );
}
