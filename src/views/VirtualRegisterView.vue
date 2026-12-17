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
    <div v-if="loading" class="text-center">
        <p>Loading...</p>
    </div>
    <div v-else-if="error" class="alert alert-danger">
        <p>{{ $t("virtualRegister.loadFailed", {error}) }}</p>
    </div>
    <form v-else-if="data" v-my-submit="handleRegister">
        <h2>{{ $t("virtualRegister.title", {name: data.name}) }}</h2>
        <div class="mb-3">
            <label for="start_time" class="form-label">{{ $t("virtualRegister.startTime") }}</label>
            <input type="datetime-local" class="form-control" id="start_time" v-model="start_time" step="60"
                   required>
        </div>
        <button class="btn btn-primary">{{ $t("common.confirm") }}</button>
    </form>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {onMounted, ref} from "vue";
import {useRouter} from "vue-router";
import {api, getParam, useLoader} from "@/utils/tools";
import {ContestDetail} from "@/utils/datatypes";
import {show_modal} from "@/utils/modal";

const cid = getParam("cid");
const router = useRouter();
const {data, error, loading, load} = useLoader<ContestDetail>();

// datetime-local wants local time; default to ten minutes from now
function localInputValue(d: Date): string {
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
}

const start_time = ref(localInputValue(new Date(Date.now() + 600000)));

const handleRegister = async () => {
    try {
        await api.post("/contest/" + cid + "/virtual", {
            start_time: Math.floor(+new Date(start_time.value) / 1000)
        });
        await show_modal(t("common.success"), t("virtualRegister.success"));
        await router.push("/contest/" + cid);
    } catch (err) {
        await show_modal(t("virtualRegister.failed"), err.message);
    }
};

onMounted(async () => {
    await load("/contest/" + cid);
});
</script>
