/*
 * OrangeJudge, a competitive programming platform
 *
 * Copyright (C) 2024-2026 LittleOrange666 (orangeminecraft123@gmail.com)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published
 * by the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 */

import {Permission} from "@/stores/auth";

export type YesNo = "yes" | "no";

export type OnOff = "on" | "off";

export type RuleType = "icpc" | "ioi";

export type PretestType = "no" | "all" | "last";

export type PracticeType = "no" | "private" | "public";

export type TaskResultType = "OK" | "WA" | "TLE" | "MLE" | "RE" | "CE" | "JE" | "RF" | "FAIL" | "PARTIAL" | "PENDING" |
    "PE" | "POINTS" | "DIRT" | "OLE" | "SKIP" | "PASS";

export type ConfigType = "str" | "int" | "bool" | "limits" | "limit"

export type timeUnit = "hour" | "minute" | "second"

export function yesNo(val: boolean): YesNo {
    return val ? "yes" : "no";
}

export function onOff(val: boolean): OnOff {
    return val ? "on" : "off";
}

export interface ContestSummary {
    cid: string;
    name: string;
    start_time: number;
    end_time: number;
    status: string;
    can_virtual: boolean;
    can_register: boolean;
    is_registered: boolean;
    elapsed: number
}

export interface ProblemSummary {
    pid: string;
    name: string;
}

export interface SubmissionSummary {
    id: string;
    time: number;
    user_id: string;
    user_name: string;
    problem_id: string;
    problem_name: string;
    lang: string;
    result: string;
    can_see: boolean;
    can_rejudge: boolean
}

export interface Announcement {
    title: string;
    content: string;
    time: number;
}

export interface Question {
    id: number;
    title: string;
    content: string;
    time: number;
    author: string;
    answer: string;
}

export interface ContestDetail {
    cid: string;
    name: string;
    description: string;
    start_time: number;
    end_time: number;
    status: string;
    can_edit: boolean;
    can_see_problems: boolean;
    problems: ProblemSummary[];
    announcements: Announcement[];
    questions: Question[];
    is_registered: boolean;
    is_virtual_participant: boolean;
    elapsed: number;
    can_register: boolean;
    target: number;
}

export interface SampleTestcase {
    input: string;
    output: string;
}

export interface ProblemDetail {
    pid: string;
    title: string;
    statement: string;
    statement_html: string;
    langs: string[];
    samples: SampleTestcase[];
    default_code: { [key: string]: string };
    time_limit: number;
    memory_limit: number;
    problem_type: ProblemType;
    interact_num: number;
    testcase_count: number;
}

export type ProblemType = "batch" | "communication" | "output_only";

export type TestResult = string;

export interface TestcaseResult {
    result: TaskResultType;
    time: number;
    score: number;
    mem: number;
    in_txt?: string;
    out_txt?: string;
    ans_txt?: string;
    info?: string
}

export interface TestcaseGroupResult {
    result: TaskResultType;
    time: number;
    gained_score: number;
    mem: number;
}

export interface ProblemResult {
    detail: TestcaseResult[];
    CE: boolean;
    total_score: number;
    group_result: TestcaseGroupResult[];
    cc?: string;
    summary_msg?: string;
}

export interface ProblemSetSummary {
    id: number;
    name: string;
    description: string;
    problem_count: number;
}

export interface ProblemSetList {
    data: ProblemSetSummary[];
}

export interface ProblemSetDetail {
    id: number;
    name: string;
    description: string;
    problems: ProblemSummary[];
    pids: string[] | null;
}

export interface ProblemSetInput {
    name: string;
    description: string;
    problems: string;
}

export interface SubmissionDetail {
    lang: string;
    source_code: string;
    completed: boolean;
    ce_msg: string;
    result: TestResult | ProblemResult;
    input: string;
    output: string;
    error: string;
    pid: string;
    simple_result: string;
    cid: string;
    contest: string;
    pos: number;
    je: boolean;
    log_uid?: string;
}

export interface ContestProblemDetail {
    pid: string;
    internal_pid: string;
    name: string;
    description: string;
    allowed_languages: string[];
    contest_cid: string;
    contest_name: string;
    time_limit: number;
    memory_limit: number;
    problem_type: ProblemType;
    interact_num: number;
    testcase_count: number;
    statement_html: string;
    samples: SampleTestcase[];
}

export interface ContestSettings {
    contest_title: string;
    start_time: number;
    elapsed_time: number;
    rule_type: RuleType;
    pretest_type: PretestType;
    practice_type: PracticeType;
    register_type: boolean;
    show_standing: boolean;
    show_contest: boolean;
    freeze_time: number;
    unfreeze_time: number;
    penalty: number
}

export interface StandingSubmission {
    user: string;
    pid: string;
    time: number;
    scores: { [group: string]: number };
    total_score: number;
    pretest: boolean;
    per: number
}

export interface ContestPeriod {
    start_time: number;
    judging: boolean;
    idx: number
}

export interface ContestStanding {
    submissions: StandingSubmission[];
    rule: RuleType;
    pids: string[];
    penalty: number;
    pers: ContestPeriod[];
    main_per: number;
    participants: string[];
    virtual_participants: { [user: string]: number };
    display_names: { [user: string]: string };
}

export interface UserSettings {
    display_name: string;
    email: string;
    username: string;
    permissions: string
}

export interface ConfigSlot {
    name: string;
    title: string;
    type: ConfigType;
    value: string | number | boolean | string[]
}

export interface ConfigClass {
    name: string;
    title: string;
    slots: ConfigSlot[];
}

export interface UserInfo {
    id: number;
    username: string;
    display_name: string;
    email: string;
    permissions: Permission[];
}

export interface PublicUserInfo {
    username: string;
    display_name: string;
}

export interface ParsedUsers {
    /** [username, password, email, display_name] */
    users: string[][];
    /** [username, email] */
    existed: string[][];
}

export interface LogInfo {
    id: string;
    content: string;
}