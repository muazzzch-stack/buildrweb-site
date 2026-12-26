import { createFileRoute } from "@tanstack/react-router";
import { TradePage, tradeHead } from "@/components/site/TradePage";
import { getTrade } from "@/lib/trades";

const trade = getTrade("websites-for-waterproofing-contractors");

export const Route = createFileRoute("/websites-for-waterproofing-contractors")({
  head: () => tradeHead(trade),
  component: () => <TradePage trade={trade} />,
});
