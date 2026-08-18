import {
  Blocks,
  Cable,
  LayoutGrid,
  Package,
  PlugZap,
  SlidersHorizontal,
  Workflow,
} from "lucide-react";

type CategoryIconProps = {
  category: string;
  size?: number;
  strokeWidth?: number;
};

export function CategoryIcon({
  category,
  size = 22,
  strokeWidth = 1.8,
}: CategoryIconProps) {
  const props = { size, strokeWidth, "aria-hidden": true as const };

  switch (category) {
    case "Blocos de distribuição":
      return <Workflow {...props} />;
    case "Plugues e tomadas industriais":
      return <PlugZap {...props} />;
    case "Conectores multipolares":
      return <Blocks {...props} />;
    case "Prensa-cabos":
      return <Cable {...props} />;
    case "Comando e sinalização":
      return <SlidersHorizontal {...props} />;
    case "Outros componentes":
      return <Package {...props} />;
    default:
      return <LayoutGrid {...props} />;
  }
}
