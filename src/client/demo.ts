import { compileView } from '../view/compile.js'
import type { CompiledView, JsonObject, ViewNode, ViewRoot } from '../view/spec.js'
import type { Lang } from './i18n.js'

export type DemoStep =
  | { kind: 'tool'; tool: 'accounts' | 'search' | 'call' | 'visualize'; sub: string; risk?: 'read' | 'write' }
  | { kind: 'approval'; action: string; params: string }

export interface DemoScenario {
  id: string
  label: string
  desc: string
  prompt: string
  steps: DemoStep[]
  view?: { title?: string; items: ViewNode[] }
  reply: string
}

function rows(spec: [region: string, state: string, n: number][]): JsonObject[] {
  return spec.flatMap(([Region, InstanceState, n]) => Array.from({ length: n }, () => ({ Region, InstanceState })))
}

const INSTANCES = rows([
  ['ap-guangzhou', 'RUNNING', 15], ['ap-guangzhou', 'STOPPED', 2], ['ap-guangzhou', 'PENDING', 1],
  ['ap-shanghai', 'RUNNING', 13], ['ap-shanghai', 'STOPPED', 1],
  ['ap-beijing', 'RUNNING', 9], ['ap-beijing', 'STOPPED', 1],
])

const COST = {
  Months: ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'],
  CVM: [8210, 8460, 9120, 9480, 10230, 10890],
  CBS: [1210, 1260, 1330, 1350, 1420, 1500],
  CLB: [640, 640, 700, 720, 760, 760],
}

const RULES = [
  { SecurityGroupId: 'sg-3k9d2m1a', SecurityGroupName: 'default', Port: '22', CidrBlock: '0.0.0.0/0', Action: 'ACCEPT' },
  { SecurityGroupId: 'sg-7fq0x8ve', SecurityGroupName: 'ops-jump', Port: '22,3389', CidrBlock: '0.0.0.0/0', Action: 'ACCEPT' },
  { SecurityGroupId: 'sg-p2n6c4wz', SecurityGroupName: 'win-build', Port: '3389', CidrBlock: '0.0.0.0/0', Action: 'ACCEPT' },
]

const APPROVAL_PARAMS = '{\n  "InstanceIds": ["ins-8x2kq9ld"],\n  "InstanceName": "web-01"\n}'

export const DEMOS: Record<Lang, DemoScenario[]> = {
  zh: [
    {
      id: 'inventory',
      label: '资源盘点',
      desc: '跨地域列出实例并出图',
      prompt: '列出广州、上海、北京的 CVM 实例，按地域和状态做个统计图',
      steps: [
        { kind: 'tool', tool: 'accounts', sub: '默认账号 · ap-guangzhou' },
        { kind: 'tool', tool: 'call', sub: 'cvm DescribeInstances · 3 个地域', risk: 'read' },
        { kind: 'tool', tool: 'visualize', sub: 'stats · chart' },
      ],
      view: { title: 'CVM 实例概览', items: [
        { kind: 'stats', items: [
          { label: '实例总数', value: 42, unit: '台' },
          { label: '运行中', value: 37, tone: 'success' },
          { label: '已停止', value: 4, tone: 'warning' },
          { label: '创建中', value: 1, tone: 'info' },
        ] },
        { kind: 'chart', chart: 'bar', title: '各地域实例（按状态）', data: INSTANCES, x: 'Region', series: 'InstanceState', unit: '台' },
      ] },
      reply: '共 42 台实例，广州最多（18 台）。有 4 台已停止，如果确认不用了可以释放以节省费用。',
    },
    {
      id: 'cost',
      label: '费用分析',
      desc: '按产品看半年费用趋势',
      prompt: '最近 6 个月各产品的费用是怎么变化的？',
      steps: [
        { kind: 'tool', tool: 'search', sub: '账单 按产品汇总' },
        { kind: 'tool', tool: 'call', sub: 'billing DescribeBillSummaryByProduct × 6', risk: 'read' },
        { kind: 'tool', tool: 'visualize', sub: 'stats · chart' },
      ],
      view: { title: '近 6 个月费用', items: [
        { kind: 'stats', items: [
          { label: '11 月费用', value: 13150, unit: '元', format: 'number' },
          { label: '环比', value: '+6.0%', tone: 'warning' },
          { label: 'CVM 占比', value: 82.8, format: 'percent', tone: 'info' },
        ] },
        { kind: 'chart', chart: 'bar', title: '月度费用（按产品）', data: COST, x: 'Months', y: ['CVM', 'CBS', 'CLB'], unit: '元' },
      ] },
      reply: 'CVM 占了八成以上，半年涨了 33%，主要来自 10 月起新增的实例。CBS 和 CLB 基本平稳。',
    },
    {
      id: 'security',
      label: '安全巡检',
      desc: '找出对公网开放的高危端口',
      prompt: '检查所有安全组，有没有对公网开放 22 或 3389 端口的规则',
      steps: [
        { kind: 'tool', tool: 'call', sub: 'vpc DescribeSecurityGroups', risk: 'read' },
        { kind: 'tool', tool: 'call', sub: 'vpc DescribeSecurityGroupPolicies × 24', risk: 'read' },
        { kind: 'tool', tool: 'visualize', sub: 'stats · table' },
      ],
      view: { title: '安全组巡检', items: [
        { kind: 'stats', items: [
          { label: '安全组', value: 24 },
          { label: '入站规则', value: 186 },
          { label: '高危规则', value: 3, tone: 'danger' },
        ] },
        { kind: 'table', title: '对 0.0.0.0/0 开放的远程登录端口', data: RULES, columns: [
          { key: 'SecurityGroupId', title: '安全组 ID' }, { key: 'SecurityGroupName', title: '名称' },
          { key: 'Port', title: '端口' }, { key: 'CidrBlock', title: '来源' }, { key: 'Action', title: '策略' },
        ] },
      ] },
      reply: '发现 3 条高危规则，建议把来源收紧到办公网 IP 段。需要的话我可以直接帮你改，改之前会先请你审批。',
    },
    {
      id: 'change',
      label: '变更审批',
      desc: '写操作经你同意后才执行',
      prompt: '把实例 ins-8x2kq9ld 的名称改成 web-01',
      steps: [
        { kind: 'tool', tool: 'call', sub: 'cvm DescribeInstances', risk: 'read' },
        { kind: 'approval', action: 'cvm ModifyInstancesAttribute', params: APPROVAL_PARAMS },
        { kind: 'tool', tool: 'call', sub: 'cvm ModifyInstancesAttribute', risk: 'write' },
      ],
      reply: '已完成，实例 ins-8x2kq9ld 现在叫 web-01。',
    },
  ],
  en: [
    {
      id: 'inventory',
      label: 'Inventory',
      desc: 'Instances across regions, as a chart',
      prompt: 'List the CVM instances in Guangzhou, Shanghai and Beijing, and chart them by region and status',
      steps: [
        { kind: 'tool', tool: 'accounts', sub: 'Default account · ap-guangzhou' },
        { kind: 'tool', tool: 'call', sub: 'cvm DescribeInstances · 3 regions', risk: 'read' },
        { kind: 'tool', tool: 'visualize', sub: 'stats · chart' },
      ],
      view: { title: 'CVM instances', items: [
        { kind: 'stats', items: [
          { label: 'Instances', value: 42 },
          { label: 'Running', value: 37, tone: 'success' },
          { label: 'Stopped', value: 4, tone: 'warning' },
          { label: 'Pending', value: 1, tone: 'info' },
        ] },
        { kind: 'chart', chart: 'bar', title: 'Instances by region and status', data: INSTANCES, x: 'Region', series: 'InstanceState' },
      ] },
      reply: '42 instances in total, most of them in Guangzhou (18). 4 are stopped; release them if they are no longer needed to save cost.',
    },
    {
      id: 'cost',
      label: 'Cost',
      desc: 'Six months of bills by product',
      prompt: 'How has the bill for each product changed over the last 6 months?',
      steps: [
        { kind: 'tool', tool: 'search', sub: 'bill summary by product' },
        { kind: 'tool', tool: 'call', sub: 'billing DescribeBillSummaryByProduct × 6', risk: 'read' },
        { kind: 'tool', tool: 'visualize', sub: 'stats · chart' },
      ],
      view: { title: 'Last 6 months', items: [
        { kind: 'stats', items: [
          { label: 'November', value: 13150, unit: 'CNY', format: 'number' },
          { label: 'Month over month', value: '+6.0%', tone: 'warning' },
          { label: 'CVM share', value: 82.8, format: 'percent', tone: 'info' },
        ] },
        { kind: 'chart', chart: 'bar', title: 'Monthly bill by product', data: COST, x: 'Months', y: ['CVM', 'CBS', 'CLB'], unit: 'CNY' },
      ] },
      reply: 'CVM is over 80% of the bill and grew 33% in six months, mostly from instances added since October. CBS and CLB are flat.',
    },
    {
      id: 'security',
      label: 'Security audit',
      desc: 'Risky ports open to the internet',
      prompt: 'Check every security group for rules that open port 22 or 3389 to the internet',
      steps: [
        { kind: 'tool', tool: 'call', sub: 'vpc DescribeSecurityGroups', risk: 'read' },
        { kind: 'tool', tool: 'call', sub: 'vpc DescribeSecurityGroupPolicies × 24', risk: 'read' },
        { kind: 'tool', tool: 'visualize', sub: 'stats · table' },
      ],
      view: { title: 'Security group audit', items: [
        { kind: 'stats', items: [
          { label: 'Security groups', value: 24 },
          { label: 'Inbound rules', value: 186 },
          { label: 'High risk', value: 3, tone: 'danger' },
        ] },
        { kind: 'table', title: 'Remote login ports open to 0.0.0.0/0', data: RULES, columns: [
          { key: 'SecurityGroupId', title: 'Security group' }, { key: 'SecurityGroupName', title: 'Name' },
          { key: 'Port', title: 'Port' }, { key: 'CidrBlock', title: 'Source' }, { key: 'Action', title: 'Action' },
        ] },
      ] },
      reply: 'Found 3 high-risk rules. Narrow their source to your office IP range; I can make the change for you after you approve it.',
    },
    {
      id: 'change',
      label: 'Approved changes',
      desc: 'Writes run only after you approve',
      prompt: 'Rename instance ins-8x2kq9ld to web-01',
      steps: [
        { kind: 'tool', tool: 'call', sub: 'cvm DescribeInstances', risk: 'read' },
        { kind: 'approval', action: 'cvm ModifyInstancesAttribute', params: APPROVAL_PARAMS },
        { kind: 'tool', tool: 'call', sub: 'cvm ModifyInstancesAttribute', risk: 'write' },
      ],
      reply: 'Done. Instance ins-8x2kq9ld is now named web-01.',
    },
  ],
}

/** Same compiler as cloud_visualize, so the demo shows exactly what the agent produces; tests run validateView on every spec. */
export function compileDemo(scenario: DemoScenario): CompiledView | undefined {
  if (!scenario.view) return undefined
  const spec: ViewRoot = { v: 1, ...scenario.view }
  return compileView(spec, { resolve: () => undefined }).view
}
