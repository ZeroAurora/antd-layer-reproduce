import { version as reactVersion } from "react";
import { version } from "antd";
import { Welcome } from "@ant-design/x";

const App = () => (
  <>
    antd@{version}, react@{reactVersion}
    <br />
    <br />
    <Welcome
      icon="https://mdn.alipayobjects.com/huamei_iwk9zp/afts/img/A*s5sNRo5LjfQAAAAAAAAAAAAADgCCAQ/fmt.webp"
      title="Hello, I'm Ant Design X"
      description="Base on Ant Design, AGI product interface solution, create a better intelligent vision~"
    />
  </>
);

export default App;
