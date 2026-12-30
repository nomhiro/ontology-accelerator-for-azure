import { AriaLiveAnnouncer, FluentProvider } from "@fluentui/react-components";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";
import { darkTheme, lightTheme, usePrefersDark } from "./theme";

const container = document.getElementById("root");
if (!container) {
  throw new Error("#root が見つかりません");
}

function Root() {
  const dark = usePrefersDark();
  return (
    <FluentProvider theme={dark ? darkTheme : lightTheme}>
      {/* MessageBar の読み上げは、これが無いと何も起きない。 */}
      <AriaLiveAnnouncer>
        <App dark={dark} />
      </AriaLiveAnnouncer>
    </FluentProvider>
  );
}

createRoot(container).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
