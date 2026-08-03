import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import ExperienceClient from "@/components/ExperienceClient";
import { byId } from "@/lib/content/protocol";
export function generateStaticParams(){return ["opening","starting-position","how-credit-moves","time-actions-tradeoffs","choose-what-matters","build-the-plan","life-you-want","operating-manual"].map(experienceId=>({experienceId}))}
export default async function Page({params}:{params:Promise<{experienceId:string}>}){const {experienceId}=await params;const exp=byId(experienceId);if(!exp)notFound();return <Shell><ExperienceClient exp={exp}/></Shell>}
