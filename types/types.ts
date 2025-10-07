import { ObjectId } from "mongodb";

export type Source = "github" | "external";
export type Option = { value: number; label: string };
export type Mode = "base" | "long" | "superlong";
export type Course = {
    id: number;
    name: string;
    courseType: number;
    recommendedForFirstYear: boolean;
    owner: number;
    effects: number[];
    tags: number[];
    url: string;
};
export type CourseData = [id: number, name: string];
export type CourseList = CourseData[];

export type ElaborateData = {
    github?: string;
    [id: number]: {
        [key: string]: string | undefined;
    };
};
export type ContributionRequest = {
    _id: string;
    github?: string;
    [id: number]: {
        name: string;
        [key: string]: string | undefined;
    };
};

export type AdminMode = "self-contribution" | "editing" | "slider";
export type DbCourse = {
    _id?: ObjectId;
    name: string;
    zapisy_id: number;
    all: string[]; // all githubs with solutions for the course
    subroutes: {
        [key: string]: string[]; // e.x. "list1": ["whiskeyo/course/list_1", "arsenicro/course/l1"]
    };
};
export type CategoryOption = { label: string; value: string };
