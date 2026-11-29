import SiteChatbot from "@/components/SiteChatbot";
import { getChatbotCatalog } from "@/lib/chatbot-catalog";

/** Server wrapper — loads every published game post into the chatbot. */
export default async function SiteChatbotLoader() {
  let games: Awaited<ReturnType<typeof getChatbotCatalog>> = [];
  try {
    games = await getChatbotCatalog();
  } catch (error) {
    console.error("[chatbot] catalog load failed:", error);
  }

  return <SiteChatbot games={games} />;
}
