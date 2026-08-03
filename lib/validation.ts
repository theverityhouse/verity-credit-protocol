import type { Account } from "./types";

export function validateExperience(id:string,data:Record<string,unknown>):string[] {
  const has=(key:string)=>typeof data[key]==="string"&&Boolean((data[key] as string).trim());
  const errors:string[]=[];
  if(id==="opening"&&!["relationship","represented","support","pace","reviewDay"].every(has)) errors.push("Answer each question and choose a review day before you continue.");
  if(id==="starting-position"){
    if(!has("recognized")&&!has("surprised")) errors.push("Add one note about what looks right or needs review.");
    const accounts=Array.isArray(data.accounts)?data.accounts as Account[]:[];
    if(!accounts.length) errors.push("Add at least one account or credit item. It is okay if some details are not known.");
    if(accounts.some(a=>!a.name.trim())) errors.push("Add a name for each account or credit item.");
  }
  if(id==="how-credit-moves"){
    if(!Array.isArray(data.relationships)||(data.relationships as unknown[]).length<5) errors.push("Select all five steps to see how credit information moves.");
    const factors=["Payment patterns","Amounts owed and utilization","Length of history","Credit mix","New credit activity"];
    if(!factors.every(has)) errors.push("Choose an answer for each credit factor. “Not enough information” is okay.");
  }
  if(id==="time-actions-tradeoffs"&&!["now","next","certainty","Direction","Timing","Tradeoff","Unknown"].every(has)) errors.push("Complete the current action, next review point, certainty, and four-part comparison.");
  if(id==="choose-what-matters"&&!has("priority")) errors.push("Choose the priority that deserves attention first.");
  if(id==="build-the-plan"&&!["priority","targetDate","checkpoint","habit","quarterly","trigger"].every(has)) errors.push("Your plan needs a priority, target date, checkpoint, habit, quarterly rhythm, and early-review trigger.");
  if(id==="life-you-want"&&!["application","goal","timeframe","profileReadiness","checkpoint"].every(has)) errors.push("Complete the life goal, timeframe, readiness reflection, and checkpoint.");
  if(id==="operating-manual"&&!["currentReflection","carryForward"].every(has)) errors.push("Complete both closing reflections before finishing your Protocol.");
  return errors;
}
