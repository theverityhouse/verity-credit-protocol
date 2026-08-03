import { describe,expect,it } from "vitest";
import { nextExperience } from "../lib/progress";
import { validateExperience } from "../lib/validation";
describe("protocol sequencing",()=>{it("starts at opening",()=>expect(nextExperience([])).toBe("opening"));it("moves to the first incomplete experience",()=>expect(nextExperience(["opening"])).toBe("starting-position"));it("ends at the manual",()=>expect(nextExperience(["opening","starting-position","how-credit-moves","time-actions-tradeoffs","choose-what-matters","build-the-plan","life-you-want","operating-manual"])).toBe("operating-manual"))});
describe("completion rules",()=>{it("does not complete an empty opening",()=>expect(validateExperience("opening",{})).toHaveLength(1));it("accepts an honest unknown inventory item",()=>expect(validateExperience("starting-position",{recognized:"One item",accounts:[{id:"1",name:"Card",kind:"Revolving",balance:"",age:"",certainty:"Unknown"}]})).toHaveLength(0))});
