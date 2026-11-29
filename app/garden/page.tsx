import { redirect } from "next/navigation";

/** Old garden links now land on the lighthouse, which is the reward mechanic. */
export default function GardenPage() {
  redirect("/lighthouse");
}
