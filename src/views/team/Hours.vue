<template>
  <div class="page-container">
    <div class="page-header">
      <h2>工时统计</h2>
    </div>
    
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #1890ff">1,856</div>
            <div class="stat-label">本月总工时</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #52c41a">98.2%</div>
            <div class="stat-label">完成率</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #fa8c16">45.6</div>
            <div class="stat-label">人均日工时</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #ff4d4f">3人</div>
            <div class="stat-label">高负荷</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20">
      <el-col :xs="24" :lg="14">
        <el-card>
          <template #header>员工工时统计</template>
          <div ref="workloadChart" style="height: 300px"></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="10">
        <el-card>
          <template #header>工作量负荷分析</template>
          <div ref="loadChart" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card style="margin-top: 20px">
      <template #header>工时明细</template>
      <el-table :data="workHours" style="width: 100%">
        <el-table-column prop="name" label="员工" width="120" />
        <el-table-column prop="project" label="项目" width="180" />
        <el-table-column prop="task" label="任务" />
        <el-table-column prop="hours" label="工时" width="80" align="center" />
        <el-table-column prop="date" label="日期" width="120" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'

const workloadChart = ref(null)
const loadChart = ref(null)

const workHours = ref([
  { name: '张设计', project: '品牌升级', task: '设计首页UI', hours: 8, date: '2026-04-15' },
  { name: '王制作', project: '年度宣传片', task: '视频剪辑', hours: 6, date: '2026-04-15' },
  { name: '李文案', project: '新品发布会', task: '撰写宣传稿', hours: 4, date: '2026-04-15' },
  { name: '赵设计', project: '社交营销', task: '海报设计', hours: 5, date: '2026-04-14' }
])

onMounted(() => {
  const workload = echarts.init(workloadChart.value)
  workload.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['张设计', '王制作', '李文案', '赵设计', '刘经理', '孙分析'] },
    yAxis: { type: 'value', name: '工时' },
    series: [{
      type: 'bar',
      data: [
        { value: 168, itemStyle: { color: '#1890ff' } },
        { value: 156, itemStyle: { color: '#1890ff' } },
        { value: 145, itemStyle: { color: '#52c41a' } },
        { value: 152, itemStyle: { color: '#1890ff' } },
        { value: 98, itemStyle: { color: '#fa8c16' } },
        { value: 120, itemStyle: { color: '#52c41a' } }
      ]
    }]
  })
  
  const load = echarts.init(loadChart.value)
  load.setOption({
    tooltip: { trigger: 'item' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 20, name: '高负荷', itemStyle: { color: '#ff4d4f' } },
        { value: 30, name: '正常', itemStyle: { color: '#52c41a' } },
        { value: 10, name: '低负荷', itemStyle: { color: '#fa8c16' } }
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
