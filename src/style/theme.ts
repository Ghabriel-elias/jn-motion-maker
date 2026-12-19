import { theme, type ThemeConfig } from "antd";

export const colors = {
  night: "#09080e",
  night2: "#110f19",
  night3: "#1a1725",
  line: "#2a2638",
  paper: "#f5f2fb",
  paper2: "#ebe5f7",
  violet: "#8c52ff",
  violetLight: "#b994ff",
  violetDark: "#6a35e0",
  ink: "#16121f",
  whats: "#25D366",
};

const fontFamily =
  '"Manrope Variable", ui-sans-serif, system-ui, "Segoe UI", Roboto, Arial, sans-serif';

const sharedTokens: ThemeConfig["token"] = {
  colorPrimary: colors.violet,
  colorInfo: colors.violet,
  fontFamily,
  fontSize: 15,
  borderRadius: 12,
  borderRadiusLG: 20,
  borderRadiusSM: 8,
  controlHeight: 42,
  controlHeightLG: 52,
  motionDurationMid: "0.25s",
};

export const darkTheme: ThemeConfig = {
  hashed: false,
  algorithm: theme.darkAlgorithm,
  token: {
    ...sharedTokens,
    colorText: colors.paper,
    colorTextSecondary: "rgba(245, 242, 251, 0.68)",
    colorBgBase: colors.night,
    colorBgContainer: colors.night2,
    colorBgElevated: colors.night3,
    colorBorder: "rgba(255, 255, 255, 0.14)",
    colorBorderSecondary: "rgba(255, 255, 255, 0.08)",
    colorBgMask: "rgba(5, 4, 9, 0.92)",
    colorLink: colors.violetLight,
    colorLinkHover: "#ffffff",
  },
  components: {
    Button: {
      primaryColor: "#ffffff",
      fontWeight: 700,
      primaryShadow: "0 12px 30px -10px rgba(140, 82, 255, 0.7)",
      defaultShadow: "none",
      contentFontSizeLG: 16,
      paddingInlineLG: 28,
      defaultBg: "transparent",
      defaultColor: colors.paper,
      defaultBorderColor: "rgba(245, 242, 251, 0.25)",
      defaultHoverBg: "rgba(255, 255, 255, 0.06)",
      defaultHoverColor: "#ffffff",
      defaultHoverBorderColor: "rgba(245, 242, 251, 0.65)",
      defaultActiveBg: "rgba(255, 255, 255, 0.1)",
      defaultActiveColor: "#ffffff",
      defaultActiveBorderColor: "#ffffff",
    },
    Collapse: {
      headerPadding: "22px 4px",
      contentPadding: "0 4px 22px",
      headerBg: "transparent",
      contentBg: "transparent",
    },
    Drawer: { colorBgElevated: colors.night },
    FloatButton: { controlHeightLG: 56 },
    Modal: { contentBg: "transparent", boxShadow: "none" },
  },
};

export const lightTheme: ThemeConfig = {
  hashed: false,
  algorithm: theme.defaultAlgorithm,
  token: {
    ...sharedTokens,
    colorText: colors.ink,
    colorTextSecondary: "rgba(22, 18, 31, 0.66)",
    colorTextPlaceholder: "rgba(22, 18, 31, 0.4)",
    colorBorder: "#ddd5ee",
    colorBorderSecondary: "#e9e3f5",
    colorBgContainer: "#ffffff",
    colorBgElevated: "#ffffff",
    colorError: "#d03a4b",
    controlOutline: "rgba(140, 82, 255, 0.25)",
    controlHeightLG: 44,
    fontSizeLG: 15,
    boxShadowSecondary: "0 18px 40px -12px rgba(40, 20, 80, 0.25)",
  },
  components: {
    Button: { primaryColor: "#ffffff", fontWeight: 700 },
    Input: {
      paddingBlockLG: 9,
      inputFontSizeLG: 15,
      activeShadow: "0 0 0 3px rgba(140, 82, 255, 0.2)",
    },
    Select: {
      optionSelectedBg: colors.paper2,
      optionActiveBg: "#f3effb",
      optionSelectedFontWeight: 700,
    },
    DatePicker: { activeShadow: "0 0 0 3px rgba(140, 82, 255, 0.2)" },
    Form: {
      labelFontSize: 14,
      labelColor: colors.ink,
      verticalLabelPadding: "0 0 10px",
      itemMarginBottom: 18,
    },
  },
};
