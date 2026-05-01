import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SendHorizontal } from "lucide-react";

const Chatbar = () => {
  return (
    <div className="sticky bottom-0">
      <div className="max-w-3xl mx-auto flex gap-2 p-4">
        <Input
          placeholder="Ask about your data"
          className="flex-1 rounded-full p-6"
        />
        <Button className="w-12 h-12 rounded-full flex items-center justify-center">
          <SendHorizontal />
        </Button>
      </div>
    </div>
  );
};

export default Chatbar;
