<script setup>
import { ref, computed, onMounted } from 'vue';
import {
  NButton,
  NAlert,
  NSpin,
  NCollapse,
  NCollapseItem,
  NList,
  NListItem,
  useMessage,
  useDialog,
} from 'naive-ui';
import { api } from '../api';

const message = useMessage();
const dialog = useDialog();

const loading = ref(false);
const error = ref('');
const trash = ref([]); // [{ stamp, files }]
const restoring = ref(false);

const totalFiles = computed(() => trash.value.reduce((n, t) => n + t.files.length, 0));

async function load() {
  loading.value = true;
  error.value = '';
  try {
    const data = await api.trash();
    trash.value = data.trash || [];
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

onMounted(load);

function confirmRestore(file, stamp) {
  dialog.warning({
    title: '恢复文件',
    content: `将把 ${file} 移回 web/ 原位置，确定恢复吗？`,
    positiveText: '恢复',
    negativeText: '取消',
    onPositiveClick: () => restore(file, stamp),
  });
}

async function restore(file, stamp) {
  restoring.value = true;
  try {
    await api.restore(file, stamp);
    message.success(`已恢复 ${file}`);
    await load();
  } catch (err) {
    message.error(err.message);
  } finally {
    restoring.value = false;
  }
}
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>回收站</h1>
        <p class="page-desc">删除的文件会移动到这里，恢复时移回 web/ 原位置。</p>
      </div>
      <div class="page-actions">
        <span class="badge muted">{{ totalFiles }} 个文件</span>
        <n-button :loading="loading" @click="load">刷新</n-button>
      </div>
    </div>

    <n-alert v-if="error" type="error" style="margin-bottom: 12px">{{ error }}</n-alert>

    <div v-if="loading" class="loading-wrap">
      <n-spin size="small" />
    </div>

    <div v-else-if="trash.length === 0" class="board-card empty-state">回收站是空的。</div>

    <div v-else class="board-card trash-card">
      <n-collapse :default-expanded-names="trash[0]?.stamp ? [trash[0].stamp] : []">
        <n-collapse-item v-for="t in trash" :key="t.stamp" :name="t.stamp">
          <template #header>
            <code class="code-text">{{ t.stamp }}</code>
            <span class="badge muted" style="margin-left: 8px">{{ t.files.length }} 个</span>
          </template>
          <n-list size="small" bordered>
            <n-list-item v-for="f in t.files" :key="f">
              <code class="code-text">{{ f }}</code>
              <template #suffix>
                <n-button size="small" :disabled="restoring" @click="confirmRestore(f, t.stamp)">
                  恢复
                </n-button>
              </template>
            </n-list-item>
          </n-list>
        </n-collapse-item>
      </n-collapse>
    </div>
  </div>
</template>
