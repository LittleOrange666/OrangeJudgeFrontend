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
    <div type="text" class="input-group mb-3 limit-input" :id="id">
        <input type="number" class="form-control" :id="`${id}_1`" v-model="val1" min="1" step="1">
        <span class="input-group-text">per</span>
        <input type="number" class="form-control" :id="`${id}_2`" v-model="val2" min="1" step="1">
        <select class="form-select" :id="`${id}_3`" v-model="val3">
            <option value="hour">hour</option>
            <option value="minute">minute</option>
            <option value="second">second</option>
        </select>
    </div>
</template>

<script setup lang="ts">
import {defineProps, onMounted, ref} from "vue";
import {timeUnit} from "@/utils/datatypes";

interface Props {
    value: string;
    id: string;
}

const props = defineProps<Props>();

const val1 = ref(1);
const val2 = ref(1);
const val3 = ref<timeUnit>("second");

onMounted(() => {
    const val = props.value;
    const vals = val.split(" ");
    val1.value = Number(vals[0]);
    val2.value = Number(vals.length > 3 ? vals[2] : "1");
    val3.value = (vals.length > 3 ? vals[3] : vals[2]) as timeUnit;
});
</script>