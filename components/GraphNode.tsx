"use client";

import { Handle, Position } from "reactflow";
import { motion } from "framer-motion";

export default function GraphNode({ data }: any) {
  return (
    <motion.div
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.25 }}
      style={{
        padding: "14px 18px",
        borderRadius: 12,
        background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
        color: "white",
        fontWeight: 600,
        minWidth: 120,
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        textAlign: "center",
      }}
    >
      <Handle type="target" position={Position.Top} />
      {data.label}
      <Handle type="source" position={Position.Bottom} />
    </motion.div>
  );
}
