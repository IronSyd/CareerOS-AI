import { CareerOsApp } from "@/components/career-os-app";
import { demoWorkspace } from "@/data/demo";

export default function Home() {
  return <CareerOsApp workspace={demoWorkspace} />;
}
