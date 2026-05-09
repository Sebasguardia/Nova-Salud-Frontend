interface TabPanelProps {
  activeKey: string
  tabKey:    string
  children:  React.ReactNode
}

const TabPanel = ({ activeKey, tabKey, children }: TabPanelProps) =>
  activeKey === tabKey ? <>{children}</> : null

export default TabPanel