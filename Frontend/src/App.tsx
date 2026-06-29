import { BrowserRouter } from "react-router-dom";
import { ConfigProvider, App as AntApp } from "antd";
import RouterSet from "@/routes/RouterSet";

// Global Ant Design theme tokens (brand color + rounded corners).
const theme = {
  token: {
    colorPrimary: "#4f46e5",
    colorBgLayout: "#ffffff",
    borderRadius: 8,
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  components: {
    // Selected sidebar menu item: brand-colored background, white text/icon.
    Menu: {
      itemSelectedBg: "#4f46e5",
      itemSelectedColor: "#ffffff",
    },
  },
};

const App = () => (
  <ConfigProvider theme={theme}>
    <AntApp>
      <BrowserRouter>
        <RouterSet />
      </BrowserRouter>
    </AntApp>
  </ConfigProvider>
);

export default App;
