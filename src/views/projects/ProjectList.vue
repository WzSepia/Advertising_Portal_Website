<template>
  <div class="page-container">
    <div class="page-header">
      <h2>项目列表</h2>
      <el-button type="primary">
        <el-icon><Plus /></el-icon>新建项目
      </el-button>
    </div>
    
    <div class="filter-bar">
      <el-input v-model="searchKey" placeholder="搜索项目名称" style="width: 250px">
        <template #prefix><el-icon><Search /></el-icon></template>
      </el-input>
      <el-select v-model="filterStatus" placeholder="项目状态" clearable style="width: 140px">
        <el-option label="提案中" value="proposal" />
        <el-option label="执行中" value="executing" />
        <el-option label="交付中" value="delivering" />
        <el-option label="已结项" value="completed" />
      </el-select>
      <el-select v-model="filterCustomer" placeholder="客户筛选" clearable style="width: 140px">
        <el-option label="阿里巴巴" value="alibaba" />
        <el-option label="招商银行" value="cmb" />
        <el-option label="美年大健康" value="meinian" />
      </el-select>
    </div>
    
    <el-table :data="projects" style="width: 100%; margin-top: 20px" stripe>
      <el-table-column prop="name" label="项目名称" width="200" />
      <el-table-column prop="customer" label="客户" width="150" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)">{{ row.statusText }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="progress" label="进度" width="180">
        <template #default="{ row }">
          <el-progress :percentage="row.progress" :color="getProgressColor(row.progress)" />
        </template>
      </el-table-column>
      <el-table-column prop="budget" label="预算" width="120" align="right">
        <template #default="{ row }">
          ¥{{ row.budget.toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column prop="deadline" label="截止日期" width="120" />
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary">详情</el-button>
          <el-button link type="primary">编辑</el-button>
          <el-button link type="primary">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus, Search } from '@element-plus/icons-vue'

const searchKey = ref('')
const filterStatus = ref('')
const filterCustomer = ref('')

const projects = ref([
  { id: 1, name: '品牌升级方案', customer: '阿里巴巴', status: 'executing', statusText: '执行中', progress: 65, budget: 280000, deadline: '2026-05-01' },
  { id: 2, name: '年度宣传片制作', customer: '招商银行', status: 'delivering', statusText: '交付中', progress: 85, budget: 350000, deadline: '2026-04-20' },
  { id: 3, name: '新品发布会策划', customer: '美年大健康', status: 'proposal', statusText: '提案中', progress: 20, budget: 150000, deadline: '2026-06-15' },
  { id: 4, name: '社交媒体营销', customer: '阿里巴巴', status: 'completed', statusText: '已结项', progress: 100, budget: 80000, deadline: '2026-03-30' }
])

const getStatusType = (status) => {
  const types = { proposal: 'info', executing: 'warning', delivering: 'primary', completed: 'success' }
  return types[status] || 'info'
}

const getProgressColor = (progress) => {
  if (progress >= 80) return '#52c41a'
  if (progress >= 50) return '#1890ff'
  if (progress >= 25) return '#faad14'
  return '#ff4d4f'
}
</script>

<style scoped>
.filter-bar {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}
</style>
