<template>
  <section class="subscribe-card card">
    <div class="subscribe-card__inner">
      <p class="subscribe-card__desc">
        {{
          t(
            '每天一封邮件，从本站收录的论文里挑一个学术词，给出音标、释义、论文原文例句与三个造句任务。适合地月空间、轨道动力学方向的研究与写作练习。',
            'One email a day featuring an academic term from papers collected on this site, with pronunciation, definition, an example sentence from the original paper, and three sentence-writing tasks. Ideal for research and writing practice in cislunar space and orbital dynamics.',
          )
        }}
      </p>
      <form class="subscribe-card__form" @submit.prevent="submit">
        <label class="subscribe-card__label" for="subscribe-email">{{
          t('邮箱地址', 'Email address')
        }}</label>
        <div class="subscribe-card__row">
          <input
            id="subscribe-email"
            v-model.trim="email"
            class="subscribe-card__input"
            type="email"
            name="email"
            autocomplete="email"
            inputmode="email"
            placeholder="you@example.com"
            required
            :disabled="submitting"
          />
          <button class="subscribe-card__button btn" type="submit" :disabled="submitting">
            {{ submitting ? t('提交中', 'Submitting') : t('订阅', 'Subscribe') }}
          </button>
        </div>
      </form>
      <p class="subscribe-card__note">
        {{
          t(
            '提交后会收到一封确认信，点过确认链接才算订阅完成。每封邮件都带退订链接，随时可以退出。',
            'After submitting, you will receive a confirmation email. Your subscription is complete once you click the confirmation link. Every email includes an unsubscribe link, so you can opt out at any time.',
          )
        }}
      </p>
      <p v-if="message" class="subscribe-card__message" :class="`is-${status}`" role="status">
        {{ message }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useSiteI18n } from '../i18n';

type Status = 'idle' | 'done' | 'error';

const { locale, t } = useSiteI18n();
const email = ref('');
const submitting = ref(false);
const status = ref<Status>('idle');
const message = ref('');

async function submit() {
  if (submitting.value) return;
  submitting.value = true;
  status.value = 'idle';
  message.value = '';
  try {
    const res = await fetch('/api/sub/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, topic: 'daily-word' }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      message?: string;
      detail?: string;
    };
    if (res.ok) {
      status.value = 'done';
      message.value =
        locale.value === 'zh'
          ? data.message || '确认信已发出，请到邮箱点确认链接。'
          : t(
              '确认信已发出，请到邮箱点确认链接。',
              'Confirmation email sent. Please click the confirmation link in your inbox.',
            );
      email.value = '';
    } else {
      status.value = 'error';
      message.value =
        locale.value === 'zh'
          ? data.detail || data.message || '提交失败，请稍后再试。'
          : t('提交失败，请稍后再试。', 'Submission failed. Please try again later.');
    }
  } catch {
    status.value = 'error';
    message.value = t('网络异常，请稍后再试。', 'Network error. Please try again later.');
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.subscribe-card {
  margin: 24px 0;
  padding: 0;
}

.subscribe-card__inner {
  padding: 14px 16px;
}

.subscribe-card__desc {
  margin: 0 0 10px;
  color: var(--vp-c-text);
  font-size: 14px;
  line-height: 1.7;
}

.subscribe-card__label {
  display: block;
  margin-bottom: 6px;
  color: var(--vp-c-text-mute);
  font-size: 12px;
  font-weight: 500;
}

.subscribe-card__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.subscribe-card__input {
  flex: 1 1 16rem;
  min-width: 0;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: var(--radius-md);
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  font-family: inherit;
  font-size: 13px;
  line-height: 1.4;
  transition: border-color 0.15s;
}

.subscribe-card__input::placeholder {
  color: var(--vp-c-text-subtle);
}

.subscribe-card__input:focus {
  border-color: var(--c-ring);
  outline: 2px solid var(--c-ring);
  outline-offset: 1px;
}

.subscribe-card__button {
  flex: none;
}

.subscribe-card__button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.subscribe-card__note {
  margin: 8px 0 0;
  color: var(--vp-c-text-subtle);
  font-size: 12px;
  line-height: 1.6;
}

.subscribe-card__message {
  margin: 8px 0 0;
  font-size: 12px;
  line-height: 1.6;
}

.subscribe-card__message.is-done {
  color: var(--c-success);
  font-weight: 500;
}

.subscribe-card__message.is-error {
  color: var(--c-danger);
}
</style>
