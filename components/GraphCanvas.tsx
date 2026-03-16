import ReactFlow, { Background, Controls, MiniMap } from "reactflow";

export default function GraphCanvas(props: any) {
  return (
    <ReactFlow {...props} fitView>
      <Background gap={20} />

      <MiniMap />

      <Controls />
    </ReactFlow>
  );
}
