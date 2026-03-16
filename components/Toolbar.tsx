import { Button } from "antd";
import { Plus } from "lucide-react";

export default function Toolbar({ addNode }: any) {
  return (
    <div className="toolbar">
      <Button type="primary" icon={<Plus size={16} />} onClick={addNode}>
        Add Node
      </Button>
    </div>
  );
}
