<template>
  <div class="page-container">
    <div class="page-header">
      <h2>任务看板</h2>
      <div class="header-actions">
        <el-select v-model="viewMode" style="width: 120px; margin-right: 10px">
          <el-option label="敏捷模式" value="agile" />
          <el-option label="瀑布模式" value="waterfall" />
        </el-select>
        <el-button type="primary">
          <el-icon><Plus /></el-icon>新建任务
        </el-button>
      </div>
    </div>
    
    <div class="kanban-board">
      <div class="kanban-column" v-for="column in columns" :key="column.id">
        <div class="column-header">
          <span class="column-title">{{ column.title }}</span>
          <el-badge :value="column.tasks.length" type="primary" />
        </div>
        <div class="column-content">
          <el-card
            v-for="task in column.tasks"
            :key="task.id"
            class="task-card"
            shadow="hover"
            @click="handleTaskClick(task)"
          >
            <div class="task-title">{{ task.title }}</div>
            <div class="task-project">{{ task.project }}</div>
            <div class="task-footer">
              <el-tag size="small" :type="getPriorityType(task.priority)">
                {{ task.priority }}
              </el-tag>
              <el-avatar :size="24">{{ task.assignee[0] }}</el-avatar>
            </div>
          </el-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'

const viewMode = ref('agile')

const columns = ref([
  {
    id: 'todo',
    title: '待开始',
    tasks: [
      { id: 1, title: '设计首页UI方案', project: '品牌升级', priority: '高', assignee: '张设计' },
      { id: 2, title: '撰写宣传文案', project: '年度宣传片', priority: '中', assignee: '李文案' }
    ]
  },
  {
    id: 'doing',
    title: '进行中',
    tasks: [
      { id: 3, title: '制作主视觉图', project: '品牌升级', priority: '高', assignee: '张设计' },
      { id: 4, title: '视频剪辑', project: '年度宣传片', priority: '高', assignee: '王制作' }
    ]
  },
  {
    id: 'review',
    title: '审核中',
    tasks: [
      { id: 5, title: '海报设计稿', project: '新品发布会', priority: '中', assignee: '赵设计' }
    ]
  },
  {
    id: 'done',
    title: '已完成',
    tasks: [
      { id: 6, title: '项目需求文档', project: '品牌升级', priority: '低', assignee: '刘经理' },
      { id: 7, title: '竞品分析报告', project: '社交营销', priority: '中', assignee: '孙分析' }
    ]
  }
])

const getPriorityType = (priority) => {
  const types = { '高': 'danger', '中': 'warning', '低': 'info' }
  return types[priority] || 'info'
}

const handleTaskClick = (task) => console.log('点击任务', task)
</script>

<style scoped>
.header-actions {
  display: flex;
  align-items: center;
}

.kanban-board {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  padding-bottom: 20px;
}

.kanban-column {
  flex: 0 0 280px;
  background: #f5f5f5;
  border-radius: 8px;
  padding: 12px;
  
  .column-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    padding: 0 5px;
    
    .column-title {
      font-weight: 600;
      color: #333;
    }
  }
  
  .column-content {
    min-height: 400px;
  }
}

.task-card {
  margin-bottom: 10px;
  cursor: pointer;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-2px);
  }
  
  .task-title {
    font-weight: 500;
    margin-bottom: 8px;
  }
  
  .task-project {
    font-size: 12px;
    color: #999;
    margin-bottom: 10px;
  }
  
  .task-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
