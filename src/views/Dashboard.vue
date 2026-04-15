<template>
  <div class="dashboard">
    <div class="stat-cards">
      <div class="stat-card" v-for="stat in stats" :key="stat.label">
        <div class="stat-icon" :style="{ background: stat.bg, color: stat.color }">
          <el-icon :size="28"><component :is="stat.icon" /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
    
    <div class="charts-row">
      <div class="chart-card">
        <h3>项目进度概览</h3>
        <div ref="projectChart" style="height: 300px"></div>
      </div>
      <div class="chart-card">
        <h3>财务收入趋势</h3>
        <div ref="financeChart" style="height: 300px"></div>
      </div>
    </div>
    
    <div class="charts-row">
      <div class="chart-card">
        <h3>任务完成情况</h3>
        <div ref="taskChart" style="height: 300px"></div>
      </div>
      <div class="chart-card">
        <h3>客户行业分布</h3>
        <div ref="customerChart" style="height: 300px"></div>
      </div>
    </div>
    
    <div class="page-container" style="margin-top: 20px;">
      <div class="page-header">
        <h2>最新项目动态</h2>
      </div>
      <el-timeline>
        <el-timeline-item timestamp="2026-04-15" placement="top" color="#1890ff">
          <el-card>客户A品牌升级项目 - 进入执行阶段</el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="2026-04-14" placement="top">
          <el-card>客户B年度宣传片 - 素材审阅通过</el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="2026-04-13" placement="top" color="#67C23A">
          <el-card>客户C新品发布会 - 项目结项完成</el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="2026-04-12" placement="top">
          <el-card>客户D社交媒体营销 - 合同签署完成</el-card>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup>
import { ref, shallowRef, onMounted } from 'vue'
import * as echarts from 'echarts'
import { Folder, Money, User, Clock } from '@element-plus/icons-vue'

const projectChart = ref(null)
const financeChart = ref(null)
const taskChart = ref(null)
const customerChart = ref(null)

const stats = shallowRef([
  { label: '进行中项目', value: '12', icon: Folder, bg: '#e6f7ff', color: '#1890ff' },
  { label: '本月收入', value: '¥285,000', icon: Money, bg: '#f6ffed', color: '#52c41a' },
  { label: '活跃客户', value: '38', icon: User, bg: '#fff7e6', color: '#fa8c16' },
  { label: '待处理任务', value: '24', icon: Clock, bg: '#fff1f0', color: '#ff4d4f' }
])

onMounted(() => {
  initProjectChart()
  initFinanceChart()
  initTaskChart()
  initCustomerChart()
})

const initProjectChart = () => {
  const chart = echarts.init(projectChart.value)
  chart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['提案', '执行', '交付', '结算'] },
    xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月'] },
    yAxis: { type: 'value' },
    series: [
      { name: '提案', type: 'bar', data: [5, 6, 4, 7] },
      { name: '执行', type: 'bar', data: [8, 5, 7, 6] },
      { name: '交付', type: 'bar', data: [3, 4, 5, 4] },
      { name: '结算', type: 'bar', data: [2, 3, 4, 5] }
    ]
  })
}

const initFinanceChart = () => {
  const chart = echarts.init(financeChart.value)
  chart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月'] },
    yAxis: { type: 'value', axisLabel: { formatter: '¥{value}' } },
    series: [{
      type: 'line',
      smooth: true,
      data: [120000, 180000, 150000, 285000],
      areaStyle: { color: 'rgba(24, 144, 255, 0.2)' },
      lineStyle: { color: '#1890ff' },
      itemStyle: { color: '#1890ff' }
    }]
  })
}

const initTaskChart = () => {
  const chart = echarts.init(taskChart.value)
  chart.setOption({
    tooltip: { trigger: 'item' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 75, name: '已完成', itemStyle: { color: '#52c41a' } },
        { value: 15, name: '进行中', itemStyle: { color: '#1890ff' } },
        { value: 10, name: '待开始', itemStyle: { color: '#faad14' } }
      ]
    }]
  })
}

const initCustomerChart = () => {
  const chart = echarts.init(customerChart.value)
  chart.setOption({
    tooltip: { trigger: 'item' },
    series: [{
      type: 'pie',
      radius: '60%',
      data: [
        { value: 35, name: '电商', itemStyle: { color: '#1890ff' } },
        { value: 25, name: '金融', itemStyle: { color: '#52c41a' } },
        { value: 20, name: '医疗', itemStyle: { color: '#fa8c16' } },
        { value: 20, name: '其他', itemStyle: { color: '#722ed1' } }
      ]
    }]
  })
}
</script>
