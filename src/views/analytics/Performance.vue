<template>
  <div class="page-container">
    <div class="page-header">
      <h2>团队绩效评估</h2>
    </div>
    
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #1890ff">18</div>
            <div class="stat-label">团队成员</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #52c41a">92%</div>
            <div class="stat-label">任务完成率</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #722ed1">85%</div>
            <div class="stat-label">创意产出效率</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #fa8c16">4.6</div>
            <div class="stat-label">平均评分</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>任务完成率</template>
          <div ref="completeChart" style="height: 300px"></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card>
          <template #header>创意产出效率</template>
          <div ref="creativeChart" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card style="margin-top: 20px">
      <template #header>员工绩效明细</template>
      <el-table :data="performance" style="width: 100%">
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="department" label="部门" width="100" />
        <el-table-column prop="taskComplete" label="任务完成" width="120" align="center">
          <template #default="{ row }">
            <el-progress :percentage="row.taskComplete" :color="getColor(row.taskComplete)" />
          </template>
        </el-table-column>
        <el-table-column prop="creativeOutput" label="创意产出" width="120" align="center">
          <template #default="{ row }">
            <el-progress :percentage="row.creativeOutput" :color="getColor(row.creativeOutput)" />
          </template>
        </el-table-column>
        <el-table-column prop="quality" label="质量评分" width="120" align="center">
          <template #default="{ row }">
            <el-rate v-model="row.quality" disabled text-color="#ff9900" />
          </template>
        </el-table-column>
        <el-table-column prop="score" label="综合评分" width="100" align="center">
          <template #default="{ row }">
            <span :style="{ color: row.score >= 90 ? '#52c41a' : row.score >= 80 ? '#1890ff' : '#fa8c16' }">
              {{ row.score }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="评级" width="100">
          <template #default="{ row }">
            <el-tag :type="row.rating === '优秀' ? 'success' : row.rating === '良好' ? 'primary' : 'warning'">
              {{ row.rating }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const completeChart = ref(null)
const creativeChart = ref(null)

const performance = ref([
  { name: '张设计', department: '设计部', taskComplete: 95, creativeOutput: 88, quality: 4.8, score: 92, rating: '优秀' },
  { name: '王制作', department: '制作部', taskComplete: 90, creativeOutput: 85, quality: 4.5, score: 88, rating: '良好' },
  { name: '李文案', department: '创意部', taskComplete: 88, creativeOutput: 92, quality: 4.7, score: 90, rating: '优秀' },
  { name: '赵设计', department: '设计部', taskComplete: 82, creativeOutput: 78, quality: 4.2, score: 82, rating: '良好' },
  { name: '刘经理', department: '项目部', taskComplete: 95, creativeOutput: 75, quality: 4.0, score: 85, rating: '良好' },
  { name: '孙分析', department: '策略部', taskComplete: 80, creativeOutput: 70, quality: 4.3, score: 80, rating: '良好' }
])

const getColor = (percent) => {
  if (percent >= 90) return '#52c41a'
  if (percent >= 75) return '#1890ff'
  return '#fa8c16'
}

onMounted(() => {
  const complete = echarts.init(completeChart.value)
  complete.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'category', data: ['张设计', '王制作', '李文案', '赵设计', '刘经理', '孙分析'] },
    yAxis: { type: 'value', max: 100 },
    series: [{
      type: 'bar',
      data: [95, 90, 88, 82, 95, 80],
      itemStyle: { color: '#1890ff' },
      label: { show: true, position: 'top', formatter: '{c}%' }
    }]
  })
  
  const creative = echarts.init(creativeChart.value)
  creative.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: { type: 'category', data: ['张设计', '王制作', '李文案', '赵设计', '刘经理', '孙分析'] },
    yAxis: { type: 'value', max: 100 },
    series: [{
      type: 'bar',
      data: [88, 85, 92, 78, 75, 70],
      itemStyle: { color: '#722ed1' },
      label: { show: true, position: 'top', formatter: '{c}%' }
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
