"use client";

import React, { useEffect, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  addEdge,
  Connection,
  Edge,
  Node,
  useNodesState,
  useEdgesState,
} from "reactflow";

import { Button, Drawer, Input, Space } from "antd";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

import "reactflow/dist/style.css";
import GraphNode from "../components/GraphNode";
import { seedEdges } from "../data/edges";
import { seedNodes } from "../data/nodes";

const STORAGE_KEY = "knowledge-graph";

const nodeTypes = {
  custom: GraphNode,
};

export default function Home() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const selected = nodes.find((n) => n.id === selectedNodeId) || null;

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);
      setNodes(parsed.nodes);
      setEdges(parsed.edges);
    } else {
      const initialNodes: Node[] = seedNodes.map((n, i) => ({
        id: n.id,
        type: "custom",
        data: { label: n.title, note: n.note },
        position: { x: i * 200, y: 150 },
      }));

      const initialEdges: Edge[] = seedEdges.map((e, i) => ({
        id: "e" + i,
        source: e.source,
        target: e.target,
        label: e.label,
        animated: true,
        style: { strokeWidth: 2 },
      }));

      setNodes(initialNodes);
      setEdges(initialEdges);
    }
  }, [setNodes, setEdges]);

  useEffect(() => {
    if (nodes.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ nodes, edges }));
    }
  }, [nodes, edges]);

  const onConnect = (params: Connection) =>
    setEdges((eds) =>
      addEdge(
        {
          ...params,
          label: "relates",
          animated: true,
        },
        eds,
      ),
    );

  const addNode = () => {
    const id = Date.now().toString();

    const newNode: Node = {
      id,
      type: "custom",
      data: { label: "New Node", note: "" },
      position: { x: Math.random() * 500, y: Math.random() * 400 },
    };

    setNodes((nds) => [...nds, newNode]);
  };

  const deleteNode = (id: string) => {
    setNodes((nds) => nds.filter((n) => n.id !== id));
    setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
    setSelectedNodeId(null);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e293b,#020617)",
      }}
    >
      {/* Toolbar */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          position: "absolute",
          top: 20,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          padding: "12px 20px",
          borderRadius: 14,
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.08)",
        }}
      >
        <Button type="primary" icon={<Plus size={16} />} onClick={addNode}>
          Add Node
        </Button>
      </motion.div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(e, node) => setSelectedNodeId(node.id)}
        fitView
      >
        <Background color="#444" gap={24} />
        <Controls />
      </ReactFlow>

      {/* Sidebar */}
      <Drawer
        open={!!selected}
        onClose={() => setSelectedNodeId(null)}
        title="Node Editor"
        width={360}
      >
        {selected && (
          <Space direction="vertical" style={{ width: "100%" }}>
            <Input
              value={selected.data.label}
              placeholder="Title"
              onChange={(e) => {
                const value = e.target.value;

                setNodes((nds) =>
                  nds.map((n) =>
                    n.id === selected.id
                      ? { ...n, data: { ...n.data, label: value } }
                      : n,
                  ),
                );
              }}
            />

            <Input.TextArea
              rows={6}
              placeholder="Note..."
              value={selected.data.note}
              onChange={(e) => {
                const value = e.target.value;

                setNodes((nds) =>
                  nds.map((n) =>
                    n.id === selected.id
                      ? { ...n, data: { ...n.data, note: value } }
                      : n,
                  ),
                );
              }}
            />

            <div style={{ display: "flex", gap: "8px" }}>
              <Button
                type="primary"
                onClick={() => setSelectedNodeId(null)}
                style={{ flex: 1 }}
              >
                Submit
              </Button>
              <Button
                danger
                onClick={() => deleteNode(selected.id)}
                style={{ flex: 1 }}
              >
                Delete Node
              </Button>
            </div>
          </Space>
        )}
      </Drawer>
    </div>
  );
}
