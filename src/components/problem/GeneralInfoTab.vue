<!--
  - OrangeJudge, a competitive programming platform
  -
  - Copyright (C) 2024-2026 LittleOrange666 (orangeminecraft123@gmail.com)
  -
  - This program is free software: you can redistribute it and/or modify
  - it under the terms of the GNU Affero General Public License as published
  - by the Free Software Foundation, either version 3 of the License, or
  - (at your option) any later version.
  -
  - This program is distributed in the hope that it will be useful,
  - but WITHOUT ANY WARRANTY; without even the implied warranty of
  - MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
  - GNU Affero General Public License for more details.
  -->

<template>
    <div>
        <h3>{{ $t("problemManage.tabs.general") }}</h3>
        <div class="container-fluid">
            <form v-my-submit="save_general_info">
                <div class="mb-3">
                    <label for="title_input" class="form-label">{{ $t("problemsManage.title") }}</label>
                    <input type="text" class="form-control" id="title_input" v-model="title">
                </div>
                <div class="mb-3">
                    <label for="time_input" class="form-label">{{ $t("generalInfo.timeLimit") }}</label>
                    <div class="input-group mb-3">
                        <input type="number" min="250" max="10000" class="form-control" id="time_input"
                               v-model="time_limit">
                        <span class="input-group-text">ms</span>
                    </div>
                </div>
                <div class="mb-3">
                    <label for="memory_input" class="form-label">{{ $t("generalInfo.memoryLimit") }}</label>
                    <div class="input-group mb-3">
                        <input type="number" min="4" max="1024" class="form-control" id="memory_input"
                               v-model="memory_limit">
                        <span class="input-group-text">MB</span>
                    </div>
                </div>
                <div class="radio-selector">
                    <h4>{{ $t("generalInfo.publicTestcase") }}</h4>
                    <div class="form-check">
                        <input class="form-check-input" type="radio" v-model="show_testcase" id="show_testcase1"
                               value="yes">
                        <label class="form-check-label" for="show_testcase1">
                            {{ $t("common.yes") }}
                        </label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="radio" v-model="show_testcase" id="show_testcase2"
                               value="no">
                        <label class="form-check-label" for="show_testcase2">
                            {{ $t("common.no") }}
                        </label>
                    </div>
                </div>
                <div class="radio-selector">
                    <h4>{{ $t("generalInfo.publicChecker") }}</h4>
                    <div class="form-check">
                        <input class="form-check-input" type="radio" v-model="show_checker" id="show_checker1"
                               value="yes">
                        <label class="form-check-label" for="show_checker1">
                            {{ $t("common.yes") }}
                        </label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="radio" v-model="show_checker" id="show_checker2"
                               value="no">
                        <label class="form-check-label" for="show_checker2">
                            {{ $t("common.no") }}
                        </label>
                    </div>
                </div>
                <div class="mb-3">
                    <label for="ac_info_input" class="form-label">{{ $t("generalInfo.acInfo") }}</label>
                    <input type="text" class="form-control" id="ac_info_input" v-model="ac_info">
                </div>
                <button class="btn btn-primary">
                    {{ $t("common.save") }}
                </button>
            </form>
        </div>
        <br>
        <h3>{{ $t("generalInfo.permission") }}</h3>
        <div class="container-fluid">
            <div class="row">
                <p class="col">
                    <span>{{ $t("generalInfo.currentStatus") }}</span>
                    <span v-if="data.is_public">{{ $t("generalInfo.public") }}</span>
                    <span v-else>{{ $t("generalInfo.private") }}</span>
                </p>
            </div>
            <button class="btn btn-primary" v-if="data.is_public" v-my-click="un_public_problem">{{ $t("generalInfo.makePrivate") }}</button>
            <button class="btn btn-primary" v-else v-my-click="public_problem">{{ $t("generalInfo.makePublic") }}</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {defineModel, onMounted, ref} from "vue";
import {ProblemManageDetail} from "@/utils/problemdatas";
import {OnOff, yesNo, YesNo} from "@/utils/datatypes";
import {show_modal} from "@/utils/modal";
import {api, getParam} from "@/utils/tools";

const data = defineModel<ProblemManageDetail>({required: true});

const pid = getParam("pid");

const title = ref("");
const time_limit = ref("0");
const memory_limit = ref("0");
const show_testcase = ref<YesNo>("no");
const show_checker = ref<YesNo>("no");
const ac_info = ref("");

async function init() {
    title.value = data.value.name;
    time_limit.value = data.value.data.timelimit;
    memory_limit.value = data.value.data.memorylimit;
    show_testcase.value = yesNo(data.value.data.public_testcase);
    show_checker.value = yesNo(data.value.data.public_checker);
    ac_info.value = data.value.data.ac_info;
}

async function save_to_data() {
    data.value.name = title.value;
    data.value.data.timelimit = time_limit.value;
    data.value.data.memorylimit = memory_limit.value;
    data.value.data.public_testcase = show_testcase.value === 'yes';
    data.value.data.public_checker = show_checker.value === 'yes';
    data.value.data.ac_info = ac_info.value;
}

async function save_general_info() {
    try {
        await api.put("/problem/" + pid + "/manage/general", {
            title: title.value,
            timelimit: time_limit.value,
            memorylimit: memory_limit.value,
            ac_info: ac_info.value,
            show_testcase: show_testcase.value,
            show_checker: show_checker.value,
        });
        await show_modal(t("common.success"), t("common.settingsSaved"));
        await save_to_data();
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function save_public(val: OnOff, success_text: string) {
    try {
        await api.put("/problem/" + pid + "/manage/public", {
            public: val
        });
        data.value.is_public = val === "on";
        await show_modal(t("common.success"), success_text);
        await save_to_data();
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function public_problem() {
    await save_public('on', t('generalInfo.madePublic'));
}

async function un_public_problem() {
    await save_public('off', t('generalInfo.madePrivate'));
}

onMounted(async () => {
    await init();
})
</script>