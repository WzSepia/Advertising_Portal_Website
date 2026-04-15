<template>
  <div class="page-container">
    <div class="page-header">
      <h2>合同管理</h2>
      <el-button type="primary">
        <el-icon><Plus /></el-icon>新建合同
      </el-button>
    </div>
    
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :xs="24" :sm="12" :md="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #1890ff">12</div>
            <div class="stat-label">总合同数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #52c41a">¥1,850,000</div>
            <div class="stat-label">合同总额</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #fa8c16">¥620,000</div>
            <div class="stat-label">已收款</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #ff4d4f">3</div>
            <div class="stat-label">待签署</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-table :data="contracts" style="width: 100%" stripe>
      <el-table-column prop="no" label="合同编号" width="150" />
      <el-table-column prop="name" label="合同名称" width="200" />
      <el-table-column prop="customer" label="客户" width="150" />
      <el-table-column prop="amount" label="金额" width="120" align="right">
        <template #default="{ row }">
          ¥{{ row.amount.toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column prop="paid" label="已付" width="120" align="right">
        <template #default="{ row }">
          ¥{{ row.paid.toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === '已签署' ? 'success' : row.status === '待签署' ? 'warning' : 'info'">
            {{ row.status }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="deadline" label="到期日" width="120" />
      <el-table-column label="操作" width="180" fixed="right">
        <template #default>
          <el-button link type="primary">查看</el-button>
          <el-button link type="primary">签署</el-button>
          <el-button link type="primary">提醒</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'

const contracts = ref([
  { no: 'CT-2026-001', name: '品牌升级方案', customer: '阿里巴巴', amount: 280000, paid: 140000, status: '已签署', deadline: '2026-05-01' },
  { no: 'CT-2026-002', name: '年度宣传片', customer: '招商银行', amount: 350000, paid: 350000, status: '已签署', deadline: '2026-04-20' },
  { no: 'CT-2026-003', name: '新品发布会', customer: '美年大健康', amount: 150000, paid: 0, status: '待签署', deadline: '2026-04-18' },
  { no: 'CT-2026-004', name: '社交媒体营销', customer: '阿里巴巴', amount: 80000, paid: 80000, status: '已签署', deadline: '2026-03-30' }
])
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
