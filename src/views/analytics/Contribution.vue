<template>
  <div class="page-container">
    <div class="page-header">
      <h2>客户贡献度排名</h2>
    </div>
    
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #1890ff">12</div>
            <div class="stat-label">客户总数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #52c41a">¥2.85M</div>
            <div class="stat-label">总收入</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #722ed1">38</div>
            <div class="stat-label">合作项目数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #fa8c16">2.5年</div>
            <div class="stat-label">平均合作时长</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card>
      <template #header>客户贡献度排行</template>
      <el-table :data="customers" style="width: 100%">
        <el-table-column prop="rank" label="排名" width="80" align="center">
          <template #default="{ $index }">
            <el-tag :type="$index < 3 ? 'danger' : ''">{{ $index + 1 }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="客户名称" width="180" />
        <el-table-column prop="industry" label="行业" width="100" />
        <el-table-column prop="projects" label="项目数" width="100" align="center" />
        <el-table-column prop="amount" label="贡献金额" width="130" align="right">
          <template #default="{ row }">
            <span style="font-weight: 600; color: #52c41a">¥{{ row.amount.toLocaleString() }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="percent" label="占比" width="150">
          <template #default="{ row }">
            <el-progress :percentage="row.percent" :color="getColor(row.percent)" />
          </template>
        </el-table-column>
        <el-table-column prop="level" label="等级" width="100">
          <template #default="{ row }">
            <el-tag :type="row.level === 'VIP' ? 'danger' : row.level === '重点' ? 'warning' : 'info'">
              {{ row.level }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="years" label="合作年限" width="100" />
      </el-table>
    </el-card>
    
    <div ref="chartRef" style="height: 300px; margin-top: 20px"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref(null)

const customers = ref([
  { name: '阿里巴巴', industry: '电商', projects: 5, amount: 1580000, percent: 55, level: 'VIP', years: 3 },
  { name: '招商银行', industry: '金融', projects: 3, amount: 580000, percent: 20, level: 'VIP', years: 2 },
  { name: '美年大健康', industry: '医疗', projects: 2, amount: 320000, percent: 11, level: '重点', years: 1 },
  { name: '字节跳动', industry: '互联网', projects: 2, amount: 280000, percent: 10, level: '重点', years: 1 },
  { name: '京东', industry: '电商', projects: 1, amount: 120000, percent: 4, level: '普通', years: 1 }
])

const getColor = (percent) => {
  if (percent >= 50) return '#ff4d4f'
  if (percent >= 20) return '#fa8c16'
  return '#52c41a'
}

onMounted(() => {
  const chart = echarts.init(chartRef.value)
  chart.setOption({
    title: { text: '客户贡献度分布', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
    series: [{
      type: 'pie',
      radius: '60%',
      data: [
        { value: 1580000, name: '阿里巴巴', itemStyle: { color: '#ff4d4f' } },
        { value: 580000, name: '招商银行', itemStyle: { color: '#fa8c16' } },
        { value: 320000, name: '美年大健康', itemStyle: { color: '#1890ff' } },
        { value: 280000, name: '字节跳动', itemStyle: { color: '#52c41a' } },
        { value: 120000, name: '其他', itemStyle: { color: '#722ed1' } }
      ]
    }]
  })
})
</script>

<style scoped>
.stat-item {
  text-align: center;
  padding: 10px;
  
  .stat-value {
    font-size: 24px;
    font-weight: 600;
  }
  
  .stat-label {
    color: #999;
    margin-top: 5px;
  }
}
</style>
