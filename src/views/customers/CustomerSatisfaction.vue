<template>
  <div class="page-container">
    <div class="page-header">
      <h2>客户满意度调查</h2>
      <el-button type="primary">
        <el-icon><Plus /></el-icon>发起调查
      </el-button>
    </div>
    
    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-icon" style="background: #e6f7ff; color: #1890ff">
          <el-icon :size="28"><Star /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">4.6</div>
          <div class="stat-label">平均满意度</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #f6ffed; color: #52c41a">
          <el-icon :size="28"><CircleCheck /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">92%</div>
          <div class="stat-label">满意率</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #fff7e6; color: #fa8c16">
          <el-icon :size="28"><ChatDotRound /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">45</div>
          <div class="stat-label">已回复</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background: #fff1f0; color: #ff4d4f">
          <el-icon :size="28"><Warning /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">8</div>
          <div class="stat-label">待回复</div>
        </div>
      </div>
    </div>
    
    <div ref="chartRef" style="height: 300px; margin-top: 20px"></div>
    
    <div class="page-container" style="margin-top: 20px;">
      <div class="page-header">
        <h2>反馈列表</h2>
      </div>
      <el-table :data="feedbacks" style="width: 100%">
        <el-table-column prop="customer" label="客户" width="150" />
        <el-table-column prop="project" label="项目" width="150" />
        <el-table-column prop="score" label="满意度" width="100">
          <template #default="{ row }">
            <el-rate v-model="row.score" disabled text-color="#ff9900" />
          </template>
        </el-table-column>
        <el-table-column prop="comment" label="反馈意见" />
        <el-table-column prop="date" label="提交时间" width="120" />
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { Plus, Star, CircleCheck, ChatDotRound, Warning } from '@element-plus/icons-vue'

const chartRef = ref(null)

const feedbacks = ref([
  { customer: '阿里巴巴', project: '品牌升级', score: 5, comment: '服务专业，交付及时', date: '2026-04-14' },
  { customer: '招商银行', project: '年度宣传', score: 4, comment: '创意很好，希望能更创新', date: '2026-04-12' },
  { customer: '美年大健康', project: '产品推广', score: 5, comment: '非常满意', date: '2026-04-10' }
])

onMounted(() => {
  const chart = echarts.init(chartRef.value)
  chart.setOption({
    title: { text: '满意度评分分布', left: 'center' },
    tooltip: { trigger: 'item' },
    series: [{
      type: 'pie',
      radius: '50%',
      data: [
        { value: 35, name: '非常满意(5分)', itemStyle: { color: '#52c41a' } },
        { value: 25, name: '满意(4分)', itemStyle: { color: '#1890ff' } },
        { value: 10, name: '一般(3分)', itemStyle: { color: '#faad14' } },
        { value: 3, name: '不满意(2分)', itemStyle: { color: '#fa8c16' } },
        { value: 2, name: '非常不满意(1分)', itemStyle: { color: '#ff4d4f' } }
      ]
    }]
  })
})
</script>
