import type { inferRouterOutputs } from "@trpc/server";
import type { AppRouter } from "../../../server/routers";

type Out = inferRouterOutputs<AppRouter>;

export type HomeData = Out["portfolio"]["home"];
export type PublicProject = HomeData["projects"][number];
export type ProjectPage = Out["portfolio"]["project"];
export type CallView = Out["calls"]["byToken"];
export type AdminOverview = Out["admin"]["overview"];
export type AdminProject = AdminOverview["projects"][number];
export type AdminCall = AdminOverview["calls"][number];
