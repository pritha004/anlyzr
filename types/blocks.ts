export type Block =
  | {
      id: string;
      type: "chart";
      config?: any;
    }
  | {
      id: string;
      type: "table";
      data?: any[];
    }
  | {
      id: string;
      type: "insight";
      text?: string;
    };
