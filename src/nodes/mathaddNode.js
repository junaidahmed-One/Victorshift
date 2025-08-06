import AbstractNode from "../components/AbstractNode";

export default function MathAddNode({ data }) {
  return (
    <AbstractNode
      title="Math: Add"
      inputs={[{ id: "a" }, { id: "b" }]}
      outputs={[{ id: "sum" }]}
    >
      <div className="text-gray-700">
        Outputs the sum of <b>a</b> + <b>b</b>.
      </div>
    </AbstractNode>
  );
}
