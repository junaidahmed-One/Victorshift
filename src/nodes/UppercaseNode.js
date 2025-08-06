import AbstractNode from "../components/AbstractNode";

export default function UppercaseNode({ data }) {
  return (
    <AbstractNode
      title="Uppercase Node"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "output" }]}
    >
      <div className="text-gray-700">
        Converts text to <b>UPPERCASE</b>.
      </div>
    </AbstractNode>
  );
}
