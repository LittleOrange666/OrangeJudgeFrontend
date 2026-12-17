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
    <form v-my-submit="handleSignup">
        <div class="mb-3 col-7 offset-2">
            <label for="email" class="form-label">{{ $t("auth.email") }}</label>
            <div class="input-group mb-3">
                <input type="email" class="form-control" id="email" v-model="email" placeholder="email" required>
                <button class="btn btn-outline-secondary" type="button" v-my-click="getCode" v-if="need_verify">
                    {{ $t("auth.getCode") }}
                </button>
            </div>
        </div>
        <div class="mb-3 col-7 offset-2" v-if="need_verify">
            <label for="verify" class="form-label">{{ $t("auth.verifyCode") }}</label>
            <input type="text" class="form-control" id="verify" v-model="verify" :placeholder="$t('auth.verifyCode')" required>
        </div>
        <div class="mb-3 col-7 offset-2">
            <label for="user_id" class="form-label">User Id</label>
            <input type="text" class="form-control" id="user_id" v-model="username" placeholder="user id" required
                   pattern="^[A-Za-z0-9_]{2,80}$">
        </div>
        <div class="mb-3 col-7 offset-2">
            <label for="password" class="form-label">{{ $t("auth.password") }}</label>
            <input type="password" class="form-control" id="password" v-model="password" :placeholder="$t('auth.password')" required
                   pattern="^.{6,}$">
        </div>
        <div class="mb-3 col-7 offset-2">
            <label for="password_again" class="form-label">{{ $t("auth.passwordAgain") }}</label>
            <input type="password" class="form-control" id="password_again" v-model="password_again"
                   :placeholder="$t('auth.passwordAgain')"
                   required>
        </div>
        <div class="mb-3 col-7 offset-2">
            <button class="btn btn-primary submitter" id="do_signup_btn" data-msg-type-400="return">{{ $t("route.signup") }}</button>
        </div>
        <div v-if="error" class="alert alert-danger col-5 offset-2">{{ error }}</div>
    </form>
</template>

<script setup lang="ts">
import {t} from "@/i18n";
import {computed, onMounted, ref} from 'vue';
import {useAuthStore} from '@/stores/auth';
import {useServerInfoStore} from "@/stores/serverInfo";
import {useRouter} from "vue-router";
import {api, getQuery} from "@/utils/tools";
import {show_modal} from "@/utils/modal";


const username = ref('');
const password = ref('');
const verify = ref('');
const email = ref('');
const password_again = ref('');
const isLoading = ref(false);
const error = ref(null);
const authStore = useAuthStore();
const router = useRouter();
const need_verify = computed(() => useServerInfoStore().server_info["need_verify"]);

const goNext = async () => {
    if (authStore.isLoggedIn) {
        const redirectPath = getQuery("redirect");
        if (redirectPath) {
            await router.push(redirectPath);
        } else {
            await router.push({name: 'home'});
        }
    }
}

const getCode = async () => {
    try {
        await api.post("/accounts/get_code", {
            email: email.value
        });
        await show_modal(t("common.success"), t("auth.codeSent", {email: email.value}));
    } catch (error) {
        await show_modal(t("common.error"), t("auth.getCodeFailed"));
    }
};

const handleSignup = async () => {
    isLoading.value = true;
    error.value = null;

    try {
        await api.post("/accounts/signup", {
            user_id: username.value,
            password: password.value,
            password_again: password_again.value,
            email: email.value,
            verify: verify.value
        })
        await authStore.checkLoginStatus(true);
        await show_modal(t("common.success"), t("signup.success"));
        await goNext();
    } catch (err) {
        error.value = err.response?.data?.message || t('login.wrongCredentials');
        console.error('Signup Error:', err);
    } finally {
        isLoading.value = false;
    }
};

onMounted(async () => {
    // await useServerInfoStore().fetchServerInfo();
    await goNext();
});
</script>
