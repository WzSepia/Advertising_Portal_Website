<template>
  <div class="page-container">
    <div class="page-header">
      <h2>开票与收款管理</h2>
      <el-button type="primary">
        <el-icon><Plus /></el-icon>新建账单
      </el-button>
    </div>
    
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #1890ff">¥2,850,000</div>
            <div class="stat-label">应收总额</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #52c41a">¥1,850,000</div>
            <div class="stat-label">已收款</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #fa8c16">¥650,000</div>
            <div class="stat-label">待收款</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="6">
        <el-card shadow="hover">
          <div class="stat-item">
            <div class="stat-value" style="color: #ff4d4f">¥350,000</div>
            <div class="stat-label">逾期金额</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card>
      <template #header>
        <el-tabs v-model="activeTab">
          <el-tab-pane label="待收款" name="pending" />
          <el-tab-pane label="已收款" name="received" />
          <el-tab-pane label="逾期" name="overdue" />
        </el-tabs>
      </template>
      
      <el-table :data="currentBills" style="width: 100%">
        <el-table-column prop="no" label="账单编号" width="150" />
        <el-table-column prop="customer" label="客户" width="150" />
        <el-table-column prop="project" label="项目" width="180" />
        <el-table-column prop="amount" label="金额" width="120" align="right">
          <template #default="{ row }">
            ¥{{ row.amount.toLocaleString() }}
          </template>
        </el-table-column>
        <el-table-column prop="dueDate" label="到期日" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === '已逾期' ? 'danger' : 'warning'">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default>
            <el-button link type="primary">查看</el-button>
            <el-button link type="primary">催款</el-button>
            <el-button link type="success">确认收款</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'

const activeTab = ref('pending')

const bills = ref([
  { no: 'INV-2026-001', customer: '阿里巴巴', project: '品牌升级方案', amount: 140000, dueDate: '2026-04-20', status: '待收款' },
  { no: 'INV-2026-002', customer: '招商银行', project: '年度宣传片', amount: 175000, dueDate: '2026-04-25', status: '待收款' },
  { no: 'INV-2026-003', customer: '美年大健康', project: '新品发布会', amount: 75000, dueDate: '2026-04-10', status: '已逾期' },
  { no: 'INV-2026-004', customer: '阿里巴巴', project: '社交媒体营销', amount: 80000, dueDate: '2026-04-15', status: '已逾期' },
  { no: 'INV-2026-005', customer: '招商银行', project: '年度宣传片', amount: 350000, dueDate: '2026-03-30', status: '已收款' },
  { no: 'INV-2026-006', customer: '阿里巴巴', project: '品牌升级方案', amount: 140000, dueDate: '2026-03-15', status: '已收款' }
])

const currentBills = computed(() => {
  if (activeTab.value === 'pending') return bills.value.filter(b => b.status === '待收款')
  if (activeTab.value === 'received') return bills.value.filter(b => b.status === '已收款')
  if (activeTab.value === 'overdue') return bills.value.filter(b => b.status === '已逾期')
  return bills.value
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
