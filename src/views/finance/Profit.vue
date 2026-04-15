<template>
  <div class="page-container">
    <div class="page-header">
      <h2>利润分析</h2>
    </div>
    
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #1890ff">¥2,850,000</div>
            <div class="stat-label">总收入</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #ff4d4f">¥1,920,000</div>
            <div class="stat-label">总成本</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #52c41a">¥930,000</div>
            <div class="stat-label">总利润</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #722ed1">32.6%</div>
            <div class="stat-label">利润率</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>成本构成分析</template>
          <div ref="costChart" style="height: 300px"></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>项目利润排行</template>
          <div ref="profitChart" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card style="margin-top: 20px">
      <template #header>成本明细统计</template>
      <el-table :data="costBreakdown" style="width: 100%">
        <el-table-column prop="category" label="成本类别" width="150" />
        <el-table-column prop="amount" label="金额" width="150" align="right">
          <template #default="{ row }">
            ¥{{ row.amount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="percent" label="占比" width="120">
          <template #default="{ row }">
            <el-progress :percentage="row.percent" :color="row.color" />
          </template>
        </el-table-column>
        <el-table-column prop="description" label="说明" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const costChart = ref(null)
const profitChart = ref(null)

const costBreakdown = ref([
  { category: '人力成本', amount: 850000, percent: 44, color: '#1890ff', description: '设计、执行团队薪资' },
  { category: '外包制作', amount: 420000, percent: 22, color: '#52c41a', description: '第三方制作服务费用' },
  { category: '物料采购', amount: 350000, percent: 18, color: '#fa8c16', description: '印刷、制作物料' },
  { category: '场地差旅', amount: 200000, percent: 10, color: '#722ed1', description: '活动场地、差旅费用' },
  { category: '其他费用', amount: 100000, percent: 6, color: '#eb2f96', description: '水电、办公、税费等' }
])

onMounted(() => {
  const cost = echarts.init(costChart.value)
  cost.setOption({
    tooltip: { trigger: 'item', formatter: '{b}: ¥{c} ({d}%)' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 850000, name: '人力成本', itemStyle: { color: '#1890ff' } },
        { value: 420000, name: '外包制作', itemStyle: { color: '#52c41a' } },
        { value: 350000, name: '物料采购', itemStyle: { color: '#fa8c16' } },
        { value: 200000, name: '场地差旅', itemStyle: { color: '#722ed1' } },
        { value: 100000, name: '其他费用', itemStyle: { color: '#eb2f96' } }
      ]
    }]
  })
  
  const profit = echarts.init(profitChart.value)
  profit.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['品牌升级', '年度宣传片', '新品发布会', '社交营销'] },
    yAxis: { type: 'value', axisLabel: { formatter: '¥{value}' } },
    series: [{
      type: 'bar',
      data: [
        { value: 98000, itemStyle: { color: '#52c41a' } },
        { value: 125000, itemStyle: { color: '#52c41a' } },
        { value: 45000, itemStyle: { color: '#52c41a' } },
        { value: 28000, itemStyle: { color: '#52c41a' } }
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
    font-size: 22px;
    font-weight: 600;
  }
  
  .stat-label {
    color: #999;
    margin-top: 5px;
  }
}
</style>
