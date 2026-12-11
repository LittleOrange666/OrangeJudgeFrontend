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
    <div v-if="!need_verify" class="alert alert-warning">
        伺服器未啟用郵件驗證功能，無法使用此功能，請聯絡管理員重設密碼。
    </div>
    <form v-else v-my-submit="handleReset">
        <div class="mb-3 col-7 offset-2">
            <label for="email" class="form-label">電子信箱</label>
            <div class="input-group mb-3">
                <input type="email" class="form-control" id="email" v-model="email" placeholder="email" required>
                <button class="btn btn-outline-secondary" type="button" v-my-click="getCode">取得驗證碼</button>
            </div>
        </div>
        <div class="mb-3 col-7 offset-2">
            <label for="verify" class="form-label">驗證碼</label>
            <input type="text" class="form-control" id="verify" v-model="verify" placeholder="驗證碼" required>
        </div>
        <div class="mb-3 col-7 offset-2">
            <label for="password" class="form-label">新密碼</label>
            <input type="password" class="form-control" id="password" v-model="password" placeholder="密碼" required
                   pattern="^.{6,}$">
        </div>
        <div class="mb-3 col-7 offset-2">
            <label for="password_again" class="form-label">重複新密碼</label>
            <input type="password" class="form-control" id="password_again" v-model="password_again"
                   placeholder="重複密碼" required>
        </div>
        <div class="mb-3 col-7 offset-2">
            <button class="btn btn-primary">更改密碼</button>
        </div>
        <div v-if="error" class="alert alert-danger col-5 offset-2">{{ error }}</div>
    </form>
</template>

<script setup lang="ts">
import {computed, ref} from "vue";
import {useRouter} from "vue-router";
import {useServerInfoStore} from "@/stores/serverInfo";
import {api} from "@/utils/tools";
import {show_modal} from "@/utils/modal";

const email = ref("");
const verify = ref("");
const password = ref("");
const password_again = ref("");
const error = ref<string | null>(null);
const router = useRouter();
const need_verify = computed(() => useServerInfoStore().server_info["need_verify"]);

const getCode = async () => {
    try {
        await api.post("/accounts/get_code", {email: email.value});
        await show_modal("成功", "驗證碼已發送至'" + email.value + "'，十分鐘內有效");
    } catch (err) {
        await show_modal("錯誤", "獲取失敗：" + err.message);
    }
};

const handleReset = async () => {
    error.value = null;
    if (password.value !== password_again.value) {
        error.value = "兩次輸入的密碼不一致";
        return;
    }
    try {
        await api.post("/accounts/forget_password", {
            email: email.value,
            verify: verify.value,
            password: password.value
        });
        await show_modal("成功", "密碼已重設，請重新登入");
        await router.push({name: "login"});
    } catch (err) {
        if (err.status_code === 404) error.value = "該用戶不存在";
        else if (err.status_code === 403) error.value = "驗證碼錯誤";
        else error.value = err.message;
    }
};
</script>
