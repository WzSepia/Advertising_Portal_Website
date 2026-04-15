<template>
  <div class="page-container">
    <div class="page-header">
      <h2>客户列表</h2>
      <el-button type="primary">
        <el-icon><Plus /></el-icon>新增客户
      </el-button>
    </div>
    
    <div class="search-bar">
      <el-input v-model="searchKey" placeholder="搜索客户名称/联系人" style="width: 300px">
        <template #prefix><el-icon><Search /></el-icon></template>
      </el-input>
      <el-select v-model="filterIndustry" placeholder="行业筛选" clearable style="width: 150px">
        <el-option label="电商" value="电商" />
        <el-option label="金融" value="金融" />
        <el-option label="医疗" value="医疗" />
        <el-option label="教育" value="教育" />
        <el-option label="其他" value="其他" />
      </el-select>
      <el-select v-model="filterLevel" placeholder="客户等级" clearable style="width: 150px">
        <el-option label="VIP客户" value="VIP" />
        <el-option label="重点客户" value="重点" />
        <el-option label="普通客户" value="普通" />
      </el-select>
    </div>
    
    <el-table :data="filteredCustomers" style="width: 100%; margin-top: 20px" stripe>
      <el-table-column prop="name" label="客户名称" width="180" />
      <el-table-column prop="industry" label="行业" width="100" />
      <el-table-column prop="contact" label="联系人" width="120" />
      <el-table-column prop="phone" label="联系电话" width="140" />
      <el-table-column prop="level" label="客户等级" width="100">
        <template #default="{ row }">
          <el-tag :type="row.level === 'VIP' ? 'danger' : row.level === '重点' ? 'warning' : 'info'">
            {{ row.level }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="projects" label="合作项目" width="100" align="center" />
      <el-table-column prop="cooperationAmount" label="合作金额" width="120" align="right">
        <template #default="{ row }">
          ¥{{ row.cooperationAmount.toLocaleString() }}
        </template>
      </el-table-column>
      <el-table-column prop="lastContact" label="最近联系" width="120" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="handleView(row)">查看</el-button>
          <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
          <el-button link type="primary" @click="handleHistory(row)">历史</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <el-pagination
      v-model:current-page="currentPage"
      :page-size="pageSize"
      :total="total"
      layout="total, prev, pager, next"
      style="margin-top: 20px; justify-content: flex-end"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus, Search } from '@element-plus/icons-vue'

const searchKey = ref('')
const filterIndustry = ref('')
const filterLevel = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(3)

const customers = ref([
  { id: 1, name: '阿里巴巴', industry: '电商', contact: '张经理', phone: '138****8888', level: 'VIP', projects: 5, cooperationAmount: 1500000, lastContact: '2026-04-10' },
  { id: 2, name: '招商银行', industry: '金融', contact: '李总监', phone: '139****6666', level: 'VIP', projects: 3, cooperationAmount: 980000, lastContact: '2026-04-08' },
  { id: 3, name: '美年大健康', industry: '医疗', contact: '王总', phone: '137****5555', level: '重点', projects: 2, cooperationAmount: 450000, lastContact: '2026-04-05' }
])

const filteredCustomers = computed(() => {
  return customers.value.filter(c => {
    const matchName = c.name.includes(searchKey.value) || c.contact.includes(searchKey.value)
    const matchIndustry = !filterIndustry.value || c.industry === filterIndustry.value
    const matchLevel = !filterLevel.value || c.level === filterLevel.value
    return matchName && matchIndustry && matchLevel
  })
})

const handleView = (row) => console.log('查看', row)
const handleEdit = (row) => console.log('编辑', row)
const handleHistory = (row) => console.log('历史', row)
</script>

<style scoped>
.search-bar {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}
</style>
