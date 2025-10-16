import { EXAMPLES } from "../../data";
import "./TabContent.css";
export default function TabContent({ tab }) {
  let tabContent = <p>Please select a topic.</p>;
  if (tab) {
    tabContent = (
      <div id="tab-content">
        <h3>{EXAMPLES[tab].title}</h3>
        <p>{EXAMPLES[tab].description}</p>
        <pre>
          <code>{EXAMPLES[tab].code}</code>
        </pre>
      </div>
    );
  }
  return tabContent;
}
