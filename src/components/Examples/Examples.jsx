import { useState } from "react";
import "./Examples.css";
import { EXAMPLES } from "../../data";
import TabButton from "../Tab/TabButton";
import TabContent from "../Tab/TabContent";
import Tab from "../Tab/Tab";
import Section from "../Section";
export default function Examples() {
  const [selectedTab, setSelectedTab] = useState();
  function handleClick(selTab) {
    setSelectedTab(selTab.toLowerCase());
  }
  return (
    <Section id="examples" title="Implementation Examples">
      <>
        <Tab
          buttons={Object.keys(EXAMPLES).map((key, index) => (
            <TabButton
              key={index}
              isActive={selectedTab === key}
              onClick={handleClick}
            >
              {key.toUpperCase()}
            </TabButton>
          ))}
        >
          <TabContent tab={selectedTab} />
        </Tab>
      </>
    </Section>
  );
}
