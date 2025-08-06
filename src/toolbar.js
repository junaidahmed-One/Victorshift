// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div style={{ padding: "10px" }}>
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <DraggableNode type="customInput" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="customOutput" label="Output" />
        <DraggableNode type="text" label="Text" />

        <DraggableNode type="newInput" label="New Input" />
        <DraggableNode type="uppercase" label="UpperCase" />
        <DraggableNode type="lowercase" label="Lowercase" />
        <DraggableNode type="mathadd" label="Add" />
        <DraggableNode type="stringtrim" label="String Trim" />
      </div>
    </div>
  );
};
