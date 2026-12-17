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
        <p>{{ $t("common.loadPageFailed", {error}) }}</p>
    </div>
    <nav v-else>
        <ul class="pagination">
            <li class="page-item">
                <button class="page-link" aria-label="Previous" :disabled="!has_prev"
                        v-on:click="to_prev_page">
                    <span aria-hidden="true">&laquo;</span>
                </button>
            </li>
            <template :key="pages" v-for="pages in page_manager.show_pages.value">
                <li class="page-item active" v-if="pages==page_manager.page.value">
                    <span class="page-link">{{ pages }}</span>
                </li>
                <li class="page-item" v-else>
                    <a class="page-link" v-on:click="page_manager.to_page(pages)" v-text="pages"></a>
                </li>
            </template>
            <li class="page-item">
                <button class="page-link" aria-label="Next" :disabled="!has_next"
                        v-on:click="to_next_page">
                    <span aria-hidden="true">&raquo;</span>
                </button>
            </li>
        </ul>
    </nav>
</template>
<script setup lang="ts">
import {computed, defineProps} from 'vue';
import {PageManager} from "@/utils/page";

interface Props {
    page_manager: PageManager<any>
}

const props = defineProps<Props>();
const loading = computed(() => props.page_manager.loading.value);
const error = computed(() => props.page_manager.error.value);
const has_prev = computed(() => "" + props.page_manager.page.value !== "1");
const has_next = computed(() => "" + props.page_manager.page.value !== "" + props.page_manager.page_cnt.value);

async function to_next_page() {
    props.page_manager.to_page(+props.page_manager.page.value + 1);
}

async function to_prev_page() {
    props.page_manager.to_page(+props.page_manager.page.value - 1);
}
</script>