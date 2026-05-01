import { checkUser } from "@/actions/user";
import { redirect } from "next/navigation";
import RenderBlocks from "./_components/renderblocks";
import Sidebar from "@/components/sidebar";
import Chatbar from "./_components/chatbar";

const Dashboard = async () => {
  const user = await checkUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="w-full flex min-h-screen mb-16 md:mb-0">
      <Sidebar />
      <main className="flex-1 flex flex-col">
        <RenderBlocks />
        <Chatbar />
      </main>
    </div>
  );
};

export default Dashboard;
