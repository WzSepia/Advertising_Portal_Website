<template>
  <div class="page-container">
    <div class="page-header">
      <h2>项目ROI分析</h2>
    </div>
    
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #1890ff">¥2.85M</div>
            <div class="stat-label">总投资额</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #52c41a">¥3.85M</div>
            <div class="stat-label">总收益</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #722ed1">135%</div>
            <div class="stat-label">平均ROI</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #fa8c16">3.5月</div>
            <div class="stat-label">平均回报周期</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>各项目ROI对比</template>
          <div ref="roiChart" style="height: 300px"></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>ROI趋势分析</template>
          <div ref="trendChart" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card style="margin-top: 20px">
      <template #header>项目ROI明细</template>
      <el-table :data="roiData" style="width: 100%">
        <el-table-column prop="project" label="项目" width="180" />
        <el-table-column prop="customer" label="客户" width="150" />
        <el-table-column prop="investment" label="投入" width="120" align="right">
          <template #default="{ row }">
            ¥{{ row.investment.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="return" label="收益" width="120" align="right">
          <template #default="{ row }">
            ¥{{ row.return.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="roi" label="ROI" width="100">
          <template #default="{ row }">
            <span :style="{ color: row.roi >= 100 ? '#52c41a' : '#ff4d4f' }">{{ row.roi }}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="period" label="回报周期" width="100" />
        <el-table-column label="评级" width="100">
          <template #default="{ row }">
            <el-rate v-model="row.rating" disabled text-color="#ff9900" />
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const roiChart = ref(null)
const trendChart = ref(null)

const roiData = ref([
  { project: '年度宣传片', customer: '招商银行', investment: 350000, return: 520000, roi: 148, period: '3月', rating: 5 },
  { project: '品牌升级方案', customer: '阿里巴巴', investment: 280000, return: 380000, roi: 135, period: '4月', rating: 4 },
  { project: '社交媒体营销', customer: '阿里巴巴', investment: 80000, return: 150000, roi: 187, period: '2月', rating: 5 },
  { project: '新品发布会', customer: '美年大健康', investment: 150000, return: 180000, roi: 120, period: '5月', rating: 4 }
])

onMounted(() => {
  const roi = echarts.init(roiChart.value)
  roi.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: ['投入', '收益'], bottom: 0 },
    xAxis: { type: 'category', data: ['品牌升级', '年度宣传片', '新品发布会', '社交营销'] },
    yAxis: { type: 'value', axisLabel: { formatter: '¥{value}' } },
    series: [
      { name: '投入', type: 'bar', data: [280000, 350000, 150000, 80000], itemStyle: { color: '#1890ff' } },
      { name: '收益', type: 'bar', data: [380000, 520000, 180000, 150000], itemStyle: { color: '#52c41a' } }
    ]
  })
  
  const trend = echarts.init(trendChart.value)
  trend.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['1月', '2月', '3月', '4月'] },
    yAxis: { type: 'value', axisLabel: { formatter: '{value}%' } },
    series: [{
      type: 'line',
      smooth: true,
      data: [125, 130, 132, 135],
      areaStyle: { color: 'rgba(82, 196, 26, 0.2)' },
      lineStyle: { color: '#52c41a' },
      itemStyle: { color: '#52c41a' }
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
