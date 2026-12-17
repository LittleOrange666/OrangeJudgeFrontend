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
        <h3>{{ $t("importTab.title") }}</h3>
        <div class="card card-body">
            <h3>{{ $t("importTab.polygon") }}</h3>
            <form v-my-submit="importPolygon">
                <div class="mb-3">
                    <input type="file" class="form-control" accept=".zip" name="zip_file" id="file_input_polygon"
                           required>
                </div>
                <div class="mb-3">
                    <button class="btn btn-primary submitter">
                        {{ $t("importTab.uploadZip") }}
                    </button>
                </div>
            </form>
        </div>
        <div class="card card-body">
            <form v-my-submit="exportStandard">
                <div class="mb-3">
                    <button class="btn btn-primary submitter">
                        {{ $t("importTab.export") }}
                    </button>
                </div>
            </form>
            <h3>{{ $t("importTab.import") }}</h3>
            <form v-my-submit="importStandard">
                <div class="mb-3">
                    <input type="file" class="form-control" accept=".zip" name="zip_file" id="file_input_standard"
                           required>
                </div>
                <div class="mb-3">
                    <button class="btn btn-primary submitter">
                        {{ $t("importTab.uploadZip") }}
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {defineProps} from "vue";
import {ProblemManageDetail} from "@/utils/problemdatas";
import {api, getParam} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import axios from "axios";

interface Props {
    data: ProblemManageDetail;
}

defineProps<Props>();
const pid = getParam("pid");

async function importPolygon() {
    const files = document.getElementById("file_input_polygon") as HTMLInputElement;
    try {
        await api.post("/problem/" + pid + "/manage/import/polygon", {
            zip_file: files.files[0]
        });
        await show_modal(t("common.success"), t("common.uploaded"));
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function importStandard() {
    const files = document.getElementById("file_input_standard") as HTMLInputElement;
    try {
        await api.post("/problem/" + pid + "/manage/import/standard", {
            zip_file: files.files[0]
        });
        await show_modal(t("common.success"), t("common.uploaded"));
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function exportStandard() {
    const response = await axios.get("/api/problem/" + pid + "/manage/export/standard", {
        responseType: 'blob'
    });
    const href = URL.createObjectURL(response.data);
    const link = document.createElement('a');
    link.href = href;
    link.setAttribute('download', "problem.zip");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
}
</script>