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
        <p>{{ $t("config.restartNote") }}</p>
        <p>{{ $t("config.stopNote") }}</p>
        <button class="btn btn-danger" v-my-click="stopServer">{{ $t("config.stopServer") }}</button>
        <div v-if="loading" class="text-center">
            <p>Loading...</p>
        </div>
        <div v-else-if="error" class="alert alert-danger">
            <p>{{ $t("common.loadPageFailed", {error}) }}</p>
        </div>
        <form v-else v-my-submit="saveConfig">
            <div v-for="(category,i) in data.config" :key="i">
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">{{ category.title }}</h5>
                        <div v-for="(slot,j) in category.slots" :key="j">
                            <div class="mb-3" v-if="slot.type === 'str'">
                                <label :for="`config_${ category.name }_${ slot.name }`"
                                       class="form-label">{{ slot.title }}</label>
                                <input type="text" class="form-control config-input"
                                       :id="`config_${ category.name }_${ slot.name }`"
                                       :value="slot.value">
                            </div>
                            <div class="mb-3" v-if="slot.type === 'int'">
                                <label :for="`config_${ category.name }_${ slot.name }`"
                                       class="form-label">{{ slot.title }}</label>
                                <input type="text" class="form-control config-input"
                                       :id="`config_${ category.name }_${ slot.name }`"
                                       :value="slot.value" min="1" step="1">
                            </div>
                            <div class="form-check" v-if="slot.type === 'bool'">
                                <input class="form-check-input config-input" type="checkbox" value="true"
                                       :id="`config_${ category.name }_${ slot.name }`"
                                       :checked="slot.value as boolean">
                                <label :for="`config_${ category.name }_${ slot.name }`"
                                       class="form-check-label">{{ slot.title }}</label>
                            </div>
                            <div class="mb-3" v-if="slot.type === 'limit'">
                                <label :for="`config_${ category.name }_${ slot.name }`"
                                       class="form-label">{{ slot.title }}</label>
                                <LimitInput :id="`config_${ category.name }_${ slot.name }`"
                                            :value="slot.value as string"/>
                            </div>
                            <div class="mb-3" v-if="slot.type === 'limits'">
                                <div v-for="(limit,i) in slot.value as string[]" :key="i">
                                    <label :for="`config_${ category.name }_${ slot.name }_${ i }`"
                                           class="form-label">{{ slot.title }}{{ i + 1 }}</label>
                                    <LimitInput :id="`config_${ category.name }_${ slot.name }_${ i }`" :value="limit"/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <br>
            </div>
            <div class="mb-3">
                <button class="btn btn-primary">{{ $t("config.save") }}</button>
            </div>
        </form>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {double_check, show_modal} from "@/utils/modal";
import {ConfigClass} from "@/utils/datatypes";
import {api, useLoader} from "@/utils/tools";
import {onMounted} from "vue";
import LimitInput from "@/components/admin/LimitInput.vue";
import {useRouter} from "vue-router";

interface ConfigData {
    config: ConfigClass[]
}

const {data, loading, error, load} = useLoader<ConfigData>();
const router = useRouter();

async function stopServer() {
    const res = await double_check(t("config.stopServer"));
    if (!res) return;
    try {
        await api.post("/admin/stop");
        await show_modal(t("common.success"), t("config.stopping"));
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function saveConfig() {
    const res: [string, string | [string, string, string]][] = [];
    for (const ele of document.querySelectorAll(".limit-input")) {
        const id = ele.getAttribute("id");
        const val1 = document.getElementById(id + "_1") as HTMLInputElement;
        const val2 = document.getElementById(id + "_2") as HTMLInputElement;
        const val3 = document.getElementById(id + "_3") as HTMLInputElement;
        res.push([id, [val1.value, val2.value, val3.value]]);
    }
    for (const e of document.querySelectorAll(".config-input")) {
        const ele = e as HTMLInputElement;
        const id = ele.getAttribute("id");
        const val = ele.getAttribute("type") !== "checkbox" ? ele.value :
            (ele.checked ? "true" : "false");
        res.push([id, val]);
    }
    try {
        await api.put("/admin/config", {
            config: JSON.stringify(res),
        });
        await show_modal(t("common.success"), t("common.settingsSaved"))
        router.go(0);
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

onMounted(async () => {
    await load("/admin/config");
})
</script>