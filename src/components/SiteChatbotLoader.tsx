import SiteChatbotLazy from "@/components/SiteChatbotLazy";
import { getChatbotCatalog } from "@/lib/chatbot-catalog";

/** Server wrapper — loads every published game post into the chatbot. */
export default async function SiteChatbotLoader() {
  let games: Awaited<ReturnType<typeof getChatbotCatalog>> = [];
  try {
    games = await getChatbotCatalog();
  } catch {
    // Keep the page healthy if catalog parsing fails; chatbot simply stays empty.
    games = [];
  }

  return <SiteChatbotLazy games={games} />;
}
