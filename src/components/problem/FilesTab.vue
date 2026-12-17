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
        <h3>{{ $t("problemManage.tabs.files") }}</h3>
        <div class="container-fluid">
            <h4>{{ $t("files.public") }}</h4>
            <form v-my-submit="uploadPublicFile">
                <div class="mb-3">
                    <input type="file" class="form-control" accept="application/pdf,image/*" name="files" multiple
                           required id="public_file_upload">
                </div>
                <div class="mb-3">
                    <button class="btn btn-primary">{{ $t("files.upload") }}</button>
                </div>
            </form>
            <table class="table table-hover">
                <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">{{ $t("files.filename") }}</th>
                    <th scope="col">{{ $t("common.delete") }}</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="(file,i) in data.public_files" :key="i">
                    <th scope="row">{{ i + 1 }}</th>
                    <td>
                        <a :href="`/api/problem/${ pid }/manage/preview?type=public_file&name=${ encodeURIComponent(file) }`"
                           target="_blank" rel="noopener noreferrer">{{ file }}</a>
                    </td>
                    <td>
                        <button type="button" class="btn btn-danger"
                                v-my-click="async ()=>await removePublicFile(file)">{{ $t("common.delete") }}
                        </button>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>
        <div class="container-fluid">
            <h4>{{ $t("files.program") }}</h4>
            <div class="card card-body">
                <form v-my-submit="uploadPrivateFile">
                    <div class="mb-3">
                        <input type="file" class="form-control" name="files" multiple required id="private_file_upload">
                    </div>
                    <div class="mb-3">
                        <button class="btn btn-primary">{{ $t("files.upload") }}</button>
                    </div>
                </form>
            </div>
            <br>
            <div class="card card-body">
                <form v-my-submit="createPrivateFile">
                    <div class="row g-3">
                        <div class="col-auto">
                            <label for="create_file_input" class="visually-hidden">{{ $t("files.filename") }}</label>
                            <input type="text" class="form-control" id="create_file_input" :placeholder="$t('files.filename')"
                                   name="filename" v-model="create_filename" required>
                        </div>
                        <div class="col-auto">
                            <label for="create_file_type" class="visually-hidden">{{ $t("status.language") }}</label>
                            <select class="form-select" id="create_file_type" v-model="create_type">
                                <option :value="lang.name" :key="lang.name" v-text="lang.name"
                                        v-for="lang in lang_info"></option>
                            </select>
                        </div>
                        <div class="col-auto">
                            <button class="btn btn-primary mb-3">
                                {{ $t("files.create") }}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
            <table class="table">
                <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">{{ $t("files.filename") }}</th>
                    <th scope="col">{{ $t("files.type") }}</th>
                    <th scope="col">{{ $t("files.edit") }}</th>
                    <th scope="col">{{ $t("common.delete") }}</th>
                </tr>
                </thead>
                <tbody>
                <template v-for="(file,i) in data.data.files" :key="i">
                    <tr>
                        <th scope="row">{{ i + 1 }}</th>
                        <td>
                            <a :href="`/api/problem/${ pid }/manage/preview?type=file&name=${ encodeURIComponent(file.name) }`"
                               target="_blank" rel="noopener noreferrer">{{ file.name }}</a>
                        </td>
                        <td class="file_type">{{ file.type }}</td>
                        <td>
                            <button type="button" class="btn btn-primary" data-bs-toggle="collapse"
                                    :data-bs-target="`#collapse_file_edit_${ i }`" aria-expanded="false"
                                    :aria-controls="`collapse_file_edit_${ i }`"
                                    v-my-click="async()=>await loadFile(i)">{{ $t("files.edit") }}
                            </button>
                        </td>
                        <td>
                            <button type="button" class="btn btn-danger"
                                    v-my-click="async()=>await removePrivateFile(file.name)">{{ $t("common.delete") }}
                            </button>
                        </td>
                    </tr>
                    <tr class="collapse collapse_file_edit" :id="`collapse_file_edit_${ i }`">
                        <td colspan="5">
                            <div class="card card-body" v-if="editors[file.name]">
                                <select class="form-select mb-2" aria-label="file language"
                                        v-model="editors[file.name].type">
                                    <option :value="lang.name" :key="lang.name" v-text="lang.name"
                                            v-for="lang in lang_info"></option>
                                </select>
                                <CodeEditor v-model="editors[file.name].content" :lang="editors[file.name].type"
                                            :filename="file.name" height="500px"/>
                                <button class="btn btn-primary mt-2" v-my-click="async()=>await saveFile(file.name)">
                                    {{ $t("common.save") }}
                                </button>
                            </div>
                            <div v-else class="text-muted">{{ $t("common.loading") }}</div>
                        </td>
                    </tr>
                </template>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {defineModel, defineProps, reactive, ref, watch} from "vue";
import {ProblemManageDetail} from "@/utils/problemdatas";
import CodeEditor from "@/components/CodeEditor.vue";
import {langForFilename} from "@/utils/codeLang";
import {storeToRefs} from "pinia";
import {useJudgeInfoStore} from "@/stores/judgeInfo";
import {api, getParam} from "@/utils/tools";
import {show_modal} from "@/utils/modal";
import {default_lang} from "@/utils/constants";
import axios from "axios";

interface Props {
    do_load: () => Promise<void>
}

const props = defineProps<Props>();
const data = defineModel<ProblemManageDetail>({required: true});
const store = useJudgeInfoStore();
const {lang_info} = storeToRefs(store);
const pid = getParam("pid");

async function removePublicFile(fn: string) {
    try {
        await api.delete("/problem/" + pid + "/manage/file/public", {
            filename: fn
        });
        await show_modal(t("common.success"), t("common.deleted"));
        data.value.public_files.splice(data.value.public_files.indexOf(fn), 1);
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function uploadPublicFile() {
    const files = document.getElementById("public_file_upload") as HTMLInputElement;
    try {
        await api.post("/problem/" + pid + "/manage/file/public", {
            files: files.files[0],
        });
        await show_modal(t("common.success"), t("common.uploaded"));
        data.value.public_files.push(files.files[0].name);
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function uploadPrivateFile() {
    const files = document.getElementById("private_file_upload") as HTMLInputElement;
    try {
        await api.post("/problem/" + pid + "/manage/file/private", {
            files: Array.from(files.files),
        });
        await show_modal(t("common.success"), t("common.uploaded"));
        files.value = "";
        await props.do_load();
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

const create_filename = ref("");
const create_type = ref(default_lang);
// the initial language follows the extension typed so far (the user can still change it afterwards)
watch(create_filename, (name) => {
    const detected = langForFilename(name, lang_info.value);
    if (detected) create_type.value = detected;
});

async function createPrivateFile() {
    try {
        await api.post("/problem/" + pid + "/manage/file/private", {
            filename: create_filename.value,
            type: create_type.value
        });
        await show_modal(t("common.success"), t("common.created"));
        create_filename.value = "";
        await props.do_load();
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

async function removePrivateFile(fn: string) {
    try {
        await api.delete("/problem/" + pid + "/manage/file/private", {
            filename: fn
        });
        await show_modal(t("common.success"), t("common.deleted"));
        let i = 0;
        while (i < data.value.data.files.length && data.value.data.files[i].name != fn) {
            i += 1;
        }
        data.value.data.files.splice(i, 1);
        delete editors[fn];
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}

/** contents being edited, keyed by file name; an entry exists once the file has been loaded */
const editors: { [name: string]: { content: string, type: string } } = reactive({});

async function loadFile(i: number) {
    const file = data.value.data.files[i];
    // keep unsaved edits: a file is fetched only once (file.loaded marks a request in flight)
    if (file.name in editors || file.loaded) return;
    file.loaded = true;
    try {
        const res = await axios.get("/api/problem/" + pid + "/manage/preview", {
            params: {
                name: file.name,
                type: "file"
            },
            // keep the raw text: axios would otherwise parse files that look like JSON
            responseType: "text",
            transformResponse: [(raw: string) => raw],
        });
        editors[file.name] = {content: res.data, type: file.type};
    } catch (err) {
        await show_modal(t("files.readFailed"), err.message);
    } finally {
        file.loaded = false;
    }
}

async function saveFile(fn: string) {
    const editor = editors[fn];
    if (!editor) return;
    try {
        await api.put("/problem/" + pid + "/manage/file/private", {
            filename: fn,
            content: editor.content,
            type: editor.type
        });
        const file = data.value.data.files.find(o => o.name === fn);
        if (file) file.type = editor.type;
        await show_modal(t("common.success"), t("common.saved"));
    } catch (err) {
        await show_modal(t("common.failure"), err.message);
    }
}
</script>