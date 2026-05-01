"use client";

import { Block } from "@/types/blocks";
import { useEffect, useState } from "react";
import EmptyState from "./emptystate";
import ChartBlock from "@/components/chartblock";
import TableBlock from "@/components/tableblock";
import InsightBlock from "@/components/insightblock";

const RenderBlocks = () => {
  const [blocks, setBlocks] = useState<Block[]>([]);

  const renderBlock = (block: Block) => {
    switch (block.type) {
      case "chart":
        return <ChartBlock key={block.id} />;
      case "table":
        return <TableBlock key={block.id} />;
      case "insight":
        return <InsightBlock key={block.id} text={block.text} />;
    }
  };

  return (
    <>
      <div className="flex-1 space-y-4">
        {blocks.length === 0 ? <EmptyState /> : blocks.map(renderBlock)}
      </div>
    </>
  );
};

export default RenderBlocks;
