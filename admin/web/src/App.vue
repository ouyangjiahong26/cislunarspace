<script setup>
import { ref, computed, watchEffect } from 'vue';
import {
  NConfigProvider,
  NMessageProvider,
  NDialogProvider,
  darkTheme,
} from 'naive-ui';
import BrowseView from './components/BrowseView.vue';
import EditorView from './components/EditorView.vue';
import TrashView from './components/TrashView.vue';
import AiSettingsModal from './components/AiSettingsModal.vue';

const currentView = ref('browse'); // browse | editor | trash
const editingPath = ref(null);
const showAiSettings = ref(false);

function openEditor(path) {
  editingPath.value = path;
  currentView.value = 'editor';
}
function closeEditor() {
  editingPath.value = null;
  currentView.value = 'browse';
}

// 深浅主题：读写 localStorage，默认跟随系统
const THEME_KEY = 'admin-theme';
const stored = localStorage.getItem(THEME_KEY);
const isDark = ref(
  stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
);

function toggleTheme() {
  isDark.value = !isDark.value;
  localStorage.setItem(THEME_KEY, isDark.value ? 'dark' : 'light');
}

// 主题类挂在 html 上，弹窗与下拉菜单挂到 body 后仍能读取同一套令牌
watchEffect(() => {
  document.documentElement.classList.toggle('theme-dark', isDark.value);
  document.documentElement.classList.toggle('theme-light', !isDark.value);
});

// Naive UI 的主题覆盖，按钮主色、圆角、字号、边框与 CSS 令牌保持一致
const lightOverrides = {
  common: {
    primaryColor: '#18181b',
    primaryColorHover: '#27272a',
    primaryColorPressed: '#18181b',
    primaryColorSuppl: '#27272a',
    infoColor: '#1d4ed8',
    infoColorHover: '#2563eb',
    infoColorPressed: '#1e40af',
    infoColorSuppl: '#2563eb',
    successColor: '#047857',
    successColorHover: '#059669',
    successColorPressed: '#065f46',
    successColorSuppl: '#059669',
    warningColor: '#b45309',
    warningColorHover: '#d97706',
    warningColorPressed: '#92400e',
    warningColorSuppl: '#d97706',
    errorColor: '#dc2626',
    errorColorHover: '#ef4444',
    errorColorPressed: '#b91c1c',
    errorColorSuppl: '#ef4444',
    textColorBase: '#18181b',
    textColor1: '#18181b',
    textColor2: '#18181b',
    textColor3: '#71717a',
    textColorDisabled: '#a1a1aa',
    placeholderColor: '#71717a',
    placeholderColorDisabled: '#a1a1aa',
    iconColor: '#a1a1aa',
    iconColorHover: '#71717a',
    iconColorPressed: '#52525b',
    borderColor: '#e4e4e7',
    dividerColor: '#e4e4e7',
    hoverColor: 'rgba(24, 24, 27, 0.04)',
    pressedColor: 'rgba(24, 24, 27, 0.08)',
    opacityDisabled: '0.5',
    bodyColor: '#ffffff',
    cardColor: '#ffffff',
    modalColor: '#ffffff',
    popoverColor: '#ffffff',
    tableColor: '#ffffff',
    tableHeaderColor: '#ffffff',
    inputColor: '#ffffff',
    inputColorDisabled: '#f4f4f5',
    actionColor: '#f4f4f5',
    tagColor: '#f4f4f5',
    codeColor: '#f4f4f5',
    tabColor: '#f4f4f5',
    buttonColor2: '#f4f4f5',
    buttonColor2Hover: '#e4e4e7',
    buttonColor2Pressed: '#d4d4d8',
    boxShadow1: '0 1px 2px rgba(24, 24, 27, 0.06)',
    boxShadow2: '0 16px 40px rgba(24, 24, 27, 0.16)',
    boxShadow3: '0 16px 40px rgba(24, 24, 27, 0.16)',
    borderRadius: '8px',
    borderRadiusSmall: '6px',
    fontSize: '14px',
    fontSizeMini: '11px',
    fontSizeTiny: '12px',
    fontSizeSmall: '13px',
    fontSizeMedium: '14px',
    heightSmall: '28px',
    heightMedium: '34px',
  },
  Button: {
    borderRadiusTiny: '6px',
    borderRadiusSmall: '6px',
    borderRadiusMedium: '8px',
    borderRadiusLarge: '8px',
    heightTiny: '22px',
    heightSmall: '28px',
    heightMedium: '34px',
    heightLarge: '38px',
    fontSizeTiny: '12px',
    fontSizeSmall: '12px',
    fontSizeMedium: '13px',
    fontSizeLarge: '13px',
    fontWeight: '500',
    paddingSmall: '0 10px',
    paddingMedium: '0 14px',
    color: '#ffffff',
    colorHover: '#f4f4f5',
    colorPressed: '#e4e4e7',
    colorFocus: '#ffffff',
    border: '1px solid #e4e4e7',
    borderHover: '1px solid #d4d4d8',
    borderPressed: '1px solid #d4d4d8',
    borderFocus: '1px solid #a1a1aa',
    textColor: '#18181b',
    textColorHover: '#18181b',
    textColorPressed: '#18181b',
    textColorFocus: '#18181b',
    colorPrimary: '#18181b',
    colorHoverPrimary: '#27272a',
    colorPressedPrimary: '#18181b',
    colorFocusPrimary: '#18181b',
    borderPrimary: '1px solid #18181b',
    borderHoverPrimary: '1px solid #27272a',
    borderPressedPrimary: '1px solid #18181b',
    borderFocusPrimary: '1px solid #18181b',
    textColorPrimary: '#fafafa',
    textColorHoverPrimary: '#fafafa',
    textColorPressedPrimary: '#fafafa',
    textColorFocusPrimary: '#fafafa',
    textColorTextPrimary: '#18181b',
    textColorTextHoverPrimary: '#18181b',
    textColorTextPressedPrimary: '#18181b',
    textColorTextFocusPrimary: '#18181b',
    textColorGhostPrimary: '#18181b',
    textColorGhostHoverPrimary: '#18181b',
    textColorGhostPressedPrimary: '#18181b',
    textColorGhostFocusPrimary: '#18181b',
    colorError: '#dc2626',
    colorHoverError: '#b91c1c',
    colorPressedError: '#b91c1c',
    colorFocusError: '#dc2626',
    borderError: '1px solid #dc2626',
    borderHoverError: '1px solid #b91c1c',
    borderPressedError: '1px solid #b91c1c',
    borderFocusError: '1px solid #dc2626',
    textColorError: '#ffffff',
    textColorHoverError: '#ffffff',
    textColorPressedError: '#ffffff',
    textColorFocusError: '#ffffff',
    textColorGhostError: '#b91c1c',
    textColorGhostHoverError: '#b91c1c',
    textColorGhostPressedError: '#b91c1c',
    textColorGhostFocusError: '#b91c1c',
    textColorTextError: '#b91c1c',
    textColorTextHoverError: '#b91c1c',
    textColorTextPressedError: '#b91c1c',
  },
  Input: {
    borderRadius: '8px',
    border: '1px solid #e4e4e7',
    borderHover: '1px solid #d4d4d8',
    borderFocus: '1px solid #a1a1aa',
    boxShadowFocus: '0 0 0 3px rgba(161, 161, 170, 0.25)',
    color: '#ffffff',
    colorFocus: '#ffffff',
    colorDisabled: '#f4f4f5',
    textColor: '#18181b',
    textColorDisabled: '#a1a1aa',
    placeholderColor: '#71717a',
    placeholderColorDisabled: '#a1a1aa',
    caretColor: '#18181b',
    heightSmall: '30px',
    heightMedium: '34px',
    fontSizeSmall: '12px',
    fontSizeMedium: '13px',
    paddingSmall: '0 10px',
    paddingMedium: '0 12px',
  },
  Select: {
    menuBoxShadow: '0 16px 40px rgba(24, 24, 27, 0.16)',
    peers: {
      InternalSelection: {
        borderRadius: '8px',
        border: '1px solid #e4e4e7',
        borderHover: '1px solid #d4d4d8',
        borderActive: '1px solid #a1a1aa',
        borderFocus: '1px solid #a1a1aa',
        boxShadowHover: 'none',
        boxShadowActive: '0 0 0 3px rgba(161, 161, 170, 0.25)',
        boxShadowFocus: '0 0 0 3px rgba(161, 161, 170, 0.25)',
        color: '#ffffff',
        colorActive: '#ffffff',
        colorDisabled: '#f4f4f5',
        textColor: '#18181b',
        textColorDisabled: '#a1a1aa',
        placeholderColor: '#71717a',
        placeholderColorDisabled: '#a1a1aa',
        arrowColor: '#a1a1aa',
        arrowColorDisabled: '#d4d4d8',
        caretColor: '#18181b',
        heightSmall: '30px',
        heightMedium: '34px',
        fontSizeSmall: '12px',
        fontSizeMedium: '13px',
        paddingSingle: '0 26px 0 10px',
      },
      InternalSelectMenu: {
        borderRadius: '10px',
        color: '#ffffff',
        optionTextColor: '#18181b',
        optionTextColorActive: '#18181b',
        optionTextColorPressed: '#18181b',
        optionTextColorDisabled: '#a1a1aa',
        optionCheckColor: '#18181b',
        optionColorPending: '#f4f4f5',
        optionColorActive: '#f4f4f5',
        optionColorActivePending: '#f4f4f5',
        groupHeaderTextColor: '#71717a',
        actionDividerColor: '#e4e4e7',
        optionFontSizeSmall: '12px',
        optionHeightSmall: '30px',
        optionPaddingSmall: '0 10px',
      },
    },
  },
  DataTable: {
    borderRadius: '0',
    borderColor: '#e4e4e7',
    thColor: '#ffffff',
    thColorHover: '#ffffff',
    thColorSorting: '#ffffff',
    thTextColor: '#71717a',
    thFontWeight: '500',
    thIconColor: '#a1a1aa',
    thIconColorActive: '#18181b',
    thPaddingSmall: '9px 12px',
    tdColor: '#ffffff',
    tdColorHover: 'rgba(24, 24, 27, 0.04)',
    tdColorSorting: 'rgba(24, 24, 27, 0.04)',
    tdTextColor: '#18181b',
    tdPaddingSmall: '5px 12px',
    fontSizeSmall: '13px',
    emptyPadding: '40px 0',
    boxShadowBefore: 'none',
    boxShadowAfter: 'none',
  },
  Card: {
    color: '#ffffff',
    colorModal: '#ffffff',
    colorPopover: '#ffffff',
    borderColor: '#e4e4e7',
    textColor: '#18181b',
    titleTextColor: '#18181b',
    titleFontWeight: '600',
    titleFontSizeSmall: '14px',
    titleFontSizeMedium: '15px',
    borderRadius: '10px',
    paddingSmall: '14px 16px',
    paddingMedium: '16px',
    boxShadow: 'none',
  },
  Modal: {
    color: '#ffffff',
    textColor: '#18181b',
    boxShadow: '0 16px 40px rgba(24, 24, 27, 0.16)',
    peers: {
      Card: {
        color: '#ffffff',
        borderColor: '#e4e4e7',
        borderRadius: '14px',
        titleTextColor: '#18181b',
        textColor: '#18181b',
      },
    },
  },
  Alert: {
    borderRadius: '8px',
    padding: '9px 12px',
    fontSize: '12px',
    border: '1px solid #e4e4e7',
    color: '#f4f4f5',
    titleTextColor: '#18181b',
    contentTextColor: '#18181b',
    iconColor: '#18181b',
    borderInfo: '1px solid #bfdbfe',
    colorInfo: '#eff6ff',
    titleTextColorInfo: '#1d4ed8',
    contentTextColorInfo: '#1d4ed8',
    iconColorInfo: '#1d4ed8',
    borderSuccess: '1px solid #a7f3d0',
    colorSuccess: '#ecfdf5',
    titleTextColorSuccess: '#047857',
    contentTextColorSuccess: '#047857',
    iconColorSuccess: '#047857',
    borderWarning: '1px solid #fde68a',
    colorWarning: '#fffbeb',
    titleTextColorWarning: '#b45309',
    contentTextColorWarning: '#b45309',
    iconColorWarning: '#b45309',
    borderError: '1px solid #fecaca',
    colorError: '#fef2f2',
    titleTextColorError: '#b91c1c',
    contentTextColorError: '#b91c1c',
    iconColorError: '#b91c1c',
  },
  Collapse: {
    titleFontSize: '13px',
    fontSize: '13px',
    titleTextColor: '#18181b',
    textColor: '#18181b',
    dividerColor: '#e4e4e7',
    arrowColor: '#71717a',
    titlePadding: '8px 0',
  },
  Checkbox: {
    borderRadius: '4px',
    color: '#ffffff',
    colorChecked: '#18181b',
    border: '1px solid #e4e4e7',
    borderChecked: '1px solid #18181b',
    borderFocus: '1px solid #a1a1aa',
    boxShadowFocus: '0 0 0 3px rgba(161, 161, 170, 0.25)',
    checkMarkColor: '#fafafa',
    textColor: '#18181b',
    fontSizeSmall: '12px',
    fontSizeMedium: '13px',
  },
  Radio: {
    fontSizeSmall: '12px',
    fontSizeMedium: '13px',
    buttonBorderRadius: '6px',
  },
  Dialog: {
    borderRadius: '14px',
    color: '#ffffff',
    textColor: '#18181b',
    titleTextColor: '#18181b',
    boxShadow: '0 16px 40px rgba(24, 24, 27, 0.16)',
  },
  Message: {
    borderRadius: '8px',
    boxShadow: '0 16px 40px rgba(24, 24, 27, 0.16)',
  },
};

const darkOverrides = {
  common: {
    primaryColor: '#fafafa',
    primaryColorHover: '#e4e4e7',
    primaryColorPressed: '#d4d4d8',
    primaryColorSuppl: '#e4e4e7',
    infoColor: '#60a5fa',
    infoColorHover: '#93c5fd',
    infoColorPressed: '#3b82f6',
    infoColorSuppl: '#93c5fd',
    successColor: '#34d399',
    successColorHover: '#6ee7b7',
    successColorPressed: '#10b981',
    successColorSuppl: '#6ee7b7',
    warningColor: '#fbbf24',
    warningColorHover: '#fcd34d',
    warningColorPressed: '#f59e0b',
    warningColorSuppl: '#fcd34d',
    errorColor: '#ef4444',
    errorColorHover: '#f87171',
    errorColorPressed: '#dc2626',
    errorColorSuppl: '#f87171',
    textColorBase: '#fafafa',
    textColor1: '#fafafa',
    textColor2: '#fafafa',
    textColor3: '#a1a1aa',
    textColorDisabled: '#71717a',
    placeholderColor: '#a1a1aa',
    placeholderColorDisabled: '#71717a',
    iconColor: '#a1a1aa',
    iconColorHover: '#d4d4d8',
    iconColorPressed: '#fafafa',
    borderColor: 'rgba(255, 255, 255, 0.11)',
    dividerColor: 'rgba(255, 255, 255, 0.11)',
    hoverColor: 'rgba(255, 255, 255, 0.05)',
    pressedColor: 'rgba(255, 255, 255, 0.08)',
    opacityDisabled: '0.5',
    bodyColor: '#18181b',
    cardColor: '#202024',
    modalColor: '#202024',
    popoverColor: '#202024',
    tableColor: '#202024',
    tableHeaderColor: '#202024',
    inputColor: '#18181b',
    inputColorDisabled: '#27272a',
    actionColor: '#27272a',
    tagColor: '#27272a',
    codeColor: '#27272a',
    tabColor: '#27272a',
    buttonColor2: '#27272a',
    buttonColor2Hover: '#3f3f46',
    buttonColor2Pressed: '#52525b',
    boxShadow1: '0 1px 2px rgba(0, 0, 0, 0.4)',
    boxShadow2: '0 16px 40px rgba(0, 0, 0, 0.55)',
    boxShadow3: '0 16px 40px rgba(0, 0, 0, 0.55)',
    borderRadius: '8px',
    borderRadiusSmall: '6px',
    fontSize: '14px',
    fontSizeMini: '11px',
    fontSizeTiny: '12px',
    fontSizeSmall: '13px',
    fontSizeMedium: '14px',
    heightSmall: '28px',
    heightMedium: '34px',
  },
  Button: {
    borderRadiusTiny: '6px',
    borderRadiusSmall: '6px',
    borderRadiusMedium: '8px',
    borderRadiusLarge: '8px',
    heightTiny: '22px',
    heightSmall: '28px',
    heightMedium: '34px',
    heightLarge: '38px',
    fontSizeTiny: '12px',
    fontSizeSmall: '12px',
    fontSizeMedium: '13px',
    fontSizeLarge: '13px',
    fontWeight: '500',
    paddingSmall: '0 10px',
    paddingMedium: '0 14px',
    color: '#18181b',
    colorHover: '#27272a',
    colorPressed: '#27272a',
    colorFocus: '#18181b',
    border: '1px solid rgba(255, 255, 255, 0.11)',
    borderHover: '1px solid rgba(255, 255, 255, 0.2)',
    borderPressed: '1px solid rgba(255, 255, 255, 0.2)',
    borderFocus: '1px solid rgba(255, 255, 255, 0.2)',
    textColor: '#fafafa',
    textColorHover: '#fafafa',
    textColorPressed: '#fafafa',
    textColorFocus: '#fafafa',
    colorPrimary: '#fafafa',
    colorHoverPrimary: '#e4e4e7',
    colorPressedPrimary: '#d4d4d8',
    colorFocusPrimary: '#fafafa',
    borderPrimary: '1px solid #fafafa',
    borderHoverPrimary: '1px solid #e4e4e7',
    borderPressedPrimary: '1px solid #d4d4d8',
    borderFocusPrimary: '1px solid #fafafa',
    textColorPrimary: '#18181b',
    textColorHoverPrimary: '#18181b',
    textColorPressedPrimary: '#18181b',
    textColorFocusPrimary: '#18181b',
    textColorTextPrimary: '#fafafa',
    textColorTextHoverPrimary: '#fafafa',
    textColorTextPressedPrimary: '#fafafa',
    textColorTextFocusPrimary: '#fafafa',
    textColorGhostPrimary: '#fafafa',
    textColorGhostHoverPrimary: '#fafafa',
    textColorGhostPressedPrimary: '#fafafa',
    textColorGhostFocusPrimary: '#fafafa',
    colorError: '#ef4444',
    colorHoverError: '#f87171',
    colorPressedError: '#f87171',
    colorFocusError: '#ef4444',
    borderError: '1px solid #ef4444',
    borderHoverError: '1px solid #f87171',
    borderPressedError: '1px solid #f87171',
    borderFocusError: '1px solid #ef4444',
    textColorError: '#fafafa',
    textColorHoverError: '#fafafa',
    textColorPressedError: '#fafafa',
    textColorFocusError: '#fafafa',
    textColorGhostError: '#f87171',
    textColorGhostHoverError: '#f87171',
    textColorGhostPressedError: '#f87171',
    textColorGhostFocusError: '#f87171',
    textColorTextError: '#f87171',
    textColorTextHoverError: '#f87171',
    textColorTextPressedError: '#f87171',
  },
  Input: {
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    borderHover: '1px solid rgba(255, 255, 255, 0.2)',
    borderFocus: '1px solid #a1a1aa',
    boxShadowFocus: '0 0 0 3px rgba(82, 82, 91, 0.45)',
    color: '#18181b',
    colorFocus: '#18181b',
    colorDisabled: '#27272a',
    textColor: '#fafafa',
    textColorDisabled: '#71717a',
    placeholderColor: '#a1a1aa',
    placeholderColorDisabled: '#71717a',
    caretColor: '#fafafa',
    heightSmall: '30px',
    heightMedium: '34px',
    fontSizeSmall: '12px',
    fontSizeMedium: '13px',
    paddingSmall: '0 10px',
    paddingMedium: '0 12px',
  },
  Select: {
    menuBoxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
    peers: {
      InternalSelection: {
        borderRadius: '8px',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderHover: '1px solid rgba(255, 255, 255, 0.2)',
        borderActive: '1px solid #a1a1aa',
        borderFocus: '1px solid #a1a1aa',
        boxShadowHover: 'none',
        boxShadowActive: '0 0 0 3px rgba(82, 82, 91, 0.45)',
        boxShadowFocus: '0 0 0 3px rgba(82, 82, 91, 0.45)',
        color: '#18181b',
        colorActive: '#18181b',
        colorDisabled: '#27272a',
        textColor: '#fafafa',
        textColorDisabled: '#71717a',
        placeholderColor: '#a1a1aa',
        placeholderColorDisabled: '#71717a',
        arrowColor: '#a1a1aa',
        arrowColorDisabled: '#71717a',
        caretColor: '#fafafa',
        heightSmall: '30px',
        heightMedium: '34px',
        fontSizeSmall: '12px',
        fontSizeMedium: '13px',
        paddingSingle: '0 26px 0 10px',
      },
      InternalSelectMenu: {
        borderRadius: '10px',
        color: '#202024',
        optionTextColor: '#fafafa',
        optionTextColorActive: '#fafafa',
        optionTextColorPressed: '#fafafa',
        optionTextColorDisabled: '#71717a',
        optionCheckColor: '#fafafa',
        optionColorPending: '#27272a',
        optionColorActive: '#27272a',
        optionColorActivePending: '#27272a',
        groupHeaderTextColor: '#a1a1aa',
        actionDividerColor: 'rgba(255, 255, 255, 0.11)',
        optionFontSizeSmall: '12px',
        optionHeightSmall: '30px',
        optionPaddingSmall: '0 10px',
      },
    },
  },
  DataTable: {
    borderRadius: '0',
    borderColor: 'rgba(255, 255, 255, 0.11)',
    thColor: '#202024',
    thColorHover: '#202024',
    thColorSorting: '#202024',
    thTextColor: '#a1a1aa',
    thFontWeight: '500',
    thIconColor: '#71717a',
    thIconColorActive: '#fafafa',
    thPaddingSmall: '9px 12px',
    tdColor: '#202024',
    tdColorHover: 'rgba(255, 255, 255, 0.05)',
    tdColorSorting: 'rgba(255, 255, 255, 0.05)',
    tdTextColor: '#fafafa',
    tdPaddingSmall: '5px 12px',
    fontSizeSmall: '13px',
    emptyPadding: '40px 0',
    boxShadowBefore: 'none',
    boxShadowAfter: 'none',
  },
  Card: {
    color: '#202024',
    colorModal: '#202024',
    colorPopover: '#202024',
    borderColor: 'rgba(255, 255, 255, 0.11)',
    textColor: '#fafafa',
    titleTextColor: '#fafafa',
    titleFontWeight: '600',
    titleFontSizeSmall: '14px',
    titleFontSizeMedium: '15px',
    borderRadius: '10px',
    paddingSmall: '14px 16px',
    paddingMedium: '16px',
    boxShadow: 'none',
  },
  Modal: {
    color: '#202024',
    textColor: '#fafafa',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
    peers: {
      Card: {
        color: '#202024',
        borderColor: 'rgba(255, 255, 255, 0.11)',
        borderRadius: '14px',
        titleTextColor: '#fafafa',
        textColor: '#fafafa',
      },
    },
  },
  Alert: {
    borderRadius: '8px',
    padding: '9px 12px',
    fontSize: '12px',
    border: '1px solid rgba(255, 255, 255, 0.11)',
    color: '#27272a',
    titleTextColor: '#fafafa',
    contentTextColor: '#fafafa',
    iconColor: '#a1a1aa',
    borderInfo: '1px solid rgba(59, 130, 246, 0.34)',
    colorInfo: 'rgba(59, 130, 246, 0.12)',
    titleTextColorInfo: '#60a5fa',
    contentTextColorInfo: '#60a5fa',
    iconColorInfo: '#60a5fa',
    borderSuccess: '1px solid rgba(16, 185, 129, 0.34)',
    colorSuccess: 'rgba(16, 185, 129, 0.12)',
    titleTextColorSuccess: '#34d399',
    contentTextColorSuccess: '#34d399',
    iconColorSuccess: '#34d399',
    borderWarning: '1px solid rgba(245, 158, 11, 0.34)',
    colorWarning: 'rgba(245, 158, 11, 0.12)',
    titleTextColorWarning: '#fbbf24',
    contentTextColorWarning: '#fbbf24',
    iconColorWarning: '#fbbf24',
    borderError: '1px solid rgba(239, 68, 68, 0.34)',
    colorError: 'rgba(239, 68, 68, 0.12)',
    titleTextColorError: '#f87171',
    contentTextColorError: '#f87171',
    iconColorError: '#f87171',
  },
  Collapse: {
    titleFontSize: '13px',
    fontSize: '13px',
    titleTextColor: '#fafafa',
    textColor: '#fafafa',
    dividerColor: 'rgba(255, 255, 255, 0.11)',
    arrowColor: '#a1a1aa',
    titlePadding: '8px 0',
  },
  Checkbox: {
    borderRadius: '4px',
    color: '#18181b',
    colorChecked: '#fafafa',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderChecked: '1px solid #fafafa',
    borderFocus: '1px solid #a1a1aa',
    boxShadowFocus: '0 0 0 3px rgba(82, 82, 91, 0.45)',
    checkMarkColor: '#18181b',
    textColor: '#fafafa',
    fontSizeSmall: '12px',
    fontSizeMedium: '13px',
  },
  Radio: {
    fontSizeSmall: '12px',
    fontSizeMedium: '13px',
    buttonBorderRadius: '6px',
  },
  Dialog: {
    borderRadius: '14px',
    color: '#202024',
    textColor: '#fafafa',
    titleTextColor: '#fafafa',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
  },
  Message: {
    borderRadius: '8px',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
  },
};

const theme = computed(() => (isDark.value ? darkTheme : null));
const themeOverrides = computed(() => (isDark.value ? darkOverrides : lightOverrides));
</script>

<template>
  <n-config-provider :theme="theme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <n-dialog-provider>
        <div class="app">
          <header class="app-bar">
            <div class="app-bar-inner">
              <div class="brand">
                <span class="brand-mark" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 8h8M8 12h8M8 16h5" />
                  </svg>
                </span>
                <span class="brand-text">
                  <span class="brand-name">地月空间内容管理器</span>
                </span>
                <span class="brand-version">本地</span>
              </div>

              <nav class="app-nav" aria-label="主导航">
                <button
                  type="button"
                  :aria-current="currentView === 'trash' ? undefined : 'page'"
                  @click="currentView = 'browse'"
                >
                  浏览内容
                </button>
                <button
                  type="button"
                  :aria-current="currentView === 'trash' ? 'page' : undefined"
                  @click="currentView = 'trash'"
                >
                  回收站
                </button>
              </nav>

              <div class="app-actions">
                <button type="button" class="app-action-btn" @click="showAiSettings = true">
                  AI 设置
                </button>
                <button
                  type="button"
                  class="icon-btn theme-toggle"
                  :title="isDark ? '切换浅色' : '切换深色'"
                  :aria-label="isDark ? '切换浅色' : '切换深色'"
                  @click="toggleTheme"
                >
                  <svg
                    v-if="!isDark"
                    class="icon-moon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                  </svg>
                  <svg
                    v-else
                    class="icon-sun"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path
                      d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </header>

          <main class="app-main">
            <BrowseView v-if="currentView === 'browse'" @edit="openEditor" />
            <EditorView v-else-if="currentView === 'editor'" :path="editingPath" @close="closeEditor" />
            <TrashView v-else />
          </main>

          <footer class="app-footer">
            仅本地使用。不执行任何 git 操作。删除进回收站，操作写日志。
          </footer>

          <AiSettingsModal v-model:show="showAiSettings" />
        </div>
      </n-dialog-provider>
    </n-message-provider>
  </n-config-provider>
</template>
