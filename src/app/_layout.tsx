import type { ReactNode } from "react";
import { StyleProvider } from "@ant-design/cssinjs";
import { ConfigProvider } from "antd";
import ptBR from "antd/locale/pt_BR";

import { darkTheme } from "@/style/theme";

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <StyleProvider layer>
      <ConfigProvider locale={ptBR} theme={darkTheme}>
        {children}
      </ConfigProvider>
    </StyleProvider>
  );
}
