export const loadGraph = () => {
  const data = localStorage.getItem("graph-data");
  return data ? JSON.parse(data) : null;
};

export const saveGraph = (graph: any) => {
  localStorage.setItem("graph-data", JSON.stringify(graph));
};
