import { createFileRoute } from "@tanstack/react-router";
import SquatAnalysis from "../components/SquatAnalysis";

export const Route = createFileRoute("/squat")({
  component: SquatPage,
});

function SquatPage() {
  return <SquatAnalysis />;
}