<template>
  <div class="page-container">
    <div class="page-header">
      <h2>预算管理</h2>
      <el-button type="primary">
        <el-icon><Plus /></el-icon>编制预算
      </el-button>
    </div>
    
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :xs="24" :sm="8">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #1890ff">¥2,850,000</div>
            <div class="stat-label">总预算</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="8">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #52c41a">¥1,920,000</div>
            <div class="stat-label">已执行</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="8">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #fa8c16">67.4%</div>
            <div class="stat-label">执行率</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <div ref="chartRef" style="height: 350px; margin-bottom: 20px"></div>
    
    <el-card>
      <template #header>预算明细</template>
      <el-table :data="budgets" style="width: 100%">
        <el-table-column prop="project" label="项目" width="180" />
        <el-table-column prop="category" label="预算类别" width="120" />
        <el-table-column prop="budget" label="预算金额" width="130" align="right">
          <template #default="{ row }">
            ¥{{ row.budget.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="spent" label="已支出" width="130" align="right">
          <template #default="{ row }">
            ¥{{ row.spent.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="remaining" label="剩余" width="130" align="right">
          <template #default="{ row }">
            <span :style="{ color: row.remaining < 0 ? '#ff4d4f' : '#52c41a' }">
              ¥{{ row.remaining.toLocaleString() }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="执行进度" width="200">
          <template #default="{ row }">
            <el-progress :percentage="Math.round(row.spent / row.budget * 100)" :color="getProgressColor(row)" />
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { Plus } from '@element-plus/icons-vue'

const chartRef = ref(null)

const budgets = ref([
  { project: '品牌升级方案', category: '人力成本', budget: 120000, spent: 95000, remaining: 25000 },
  { project: '品牌升级方案', category: '物料采购', budget: 80000, spent: 72000, remaining: 8000 },
  { project: '年度宣传片', category: '人力成本', budget: 180000, spent: 150000, remaining: 30000 },
  { project: '年度宣传片', category: '外包制作', budget: 100000, spent: 100000, remaining: 0 },
  { project: '新品发布会', category: '场地物料', budget: 60000, spent: 35000, remaining: 25000 }
])

const getProgressColor = (row) => {
  const percent = row.spent / row.budget * 100
  if (percent >= 100) return '#ff4d4f'
  if (percent >= 80) return '#fa8c16'
  return '#52c41a'
}

onMounted(() => {
  const chart = echarts.init(chartRef.value)
  chart.setOption({
    title: { text: '预算 vs 实际支出对比', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['预算', '实际支出'], bottom: 0 },
    xAxis: { type: 'category', data: ['品牌升级', '年度宣传片', '新品发布会', '社交营销'] },
    yAxis: { type: 'value', axisLabel: { formatter: '¥{value}' } },
    series: [
      { name: '预算', type: 'bar', data: [280000, 350000, 150000, 80000] },
      { name: '实际支出', type: 'bar', data: [245000, 320000, 95000, 72000] }
    ]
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
