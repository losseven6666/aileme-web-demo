import { creators } from "../data/creators";
import { works } from "../data/works";

export const getCreatorById = (id: string) => creators.find((creator) => creator.id === id);

export const getWorkById = (id: string) => works.find((work) => work.id === id);

export const getWorksByCreator = (creatorId: string) => works.filter((work) => work.creatorId === creatorId);

export const getRepresentativeWorks = (ids: string[]) => ids.map(getWorkById).filter(Boolean);
