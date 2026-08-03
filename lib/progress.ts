import { experiences } from "./content/protocol";
export function nextExperience(completed:string[]){return experiences.find(x=>!completed.includes(x.id))?.id||"operating-manual"}
