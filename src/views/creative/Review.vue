<template>
  <div class="page-container">
    <div class="page-header">
      <h2>在线协作审阅</h2>
      <el-button type="primary">
        <el-icon><Plus /></el-icon>发起审阅
      </el-button>
    </div>
    
    <el-row :gutter="20">
      <el-col :xs="24" :md="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>当前审阅: 品牌升级主视觉_v3</span>
              <el-tag type="warning">待审阅</el-tag>
            </div>
          </template>
          <div class="preview-area">
            <img src="https://picsum.photos/800/400" alt="preview" style="width: 100%">
            <div class="annotation-marker" style="top: 30%; left: 40%;" @click="showComment(1)">
              <span>1</span>
            </div>
            <div class="annotation-marker" style="top: 60%; left: 70%;" @click="showComment(2)">
              <span>2</span>
            </div>
          </div>
        </el-card>
        
        <el-card style="margin-top: 20px">
          <template #header>批注列表</template>
          <div v-for="comment in comments" :key="comment.id" class="comment-item">
            <div class="comment-header">
              <el-avatar :size="32">{{ comment.user[0] }}</el-avatar>
              <span class="comment-user">{{ comment.user }}</span>
              <span class="comment-time">{{ comment.time }}</span>
            </div>
            <div class="comment-content">
              <el-tag v-if="comment.type === '指正'" type="danger" size="small">{{ comment.type }}</el-tag>
              <el-tag v-else type="success" size="small">{{ comment.type }}</el-tag>
              {{ comment.text }}
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :md="8">
        <el-card>
          <template #header>审阅信息</template>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="文件">品牌升级主视觉_v3.psd</el-descriptions-item>
            <el-descriptions-item label="版本">v3</el-descriptions-item>
            <el-descriptions-item label="发起人">张三</el-descriptions-item>
            <el-descriptions-item label="发起时间">2026-04-15</el-descriptions-item>
            <el-descriptions-item label="截止时间">2026-04-18</el-descriptions-item>
            <el-descriptions-item label="状态">
              <el-tag type="warning">待审阅</el-tag>
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
        
        <el-card style="margin-top: 20px">
          <template #header>审阅人员</template>
          <div v-for="reviewer in reviewers" :key="reviewer.name" class="reviewer-item">
            <el-avatar :size="32">{{ reviewer.name[0] }}</el-avatar>
            <span>{{ reviewer.name }}</span>
            <el-tag :type="reviewer.status === '已审阅' ? 'success' : 'info'" size="small">
              {{ reviewer.status }}
            </el-tag>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'

const comments = ref([
  { id: 1, user: '李经理', time: '2小时前', type: '指正', text: '背景色建议调整为渐变效果' },
  { id: 2, user: '王总监', time: '4小时前', type: '建议', text: '标题字体可以再大一些' },
  { id: 3, user: '张设计师', time: '1天前', type: '确认', text: '已修改' }
])

const reviewers = ref([
  { name: '李经理', status: '已审阅' },
  { name: '王总监', status: '待审阅' },
  { name: '张设计师', status: '已审阅' }
])

const showComment = (id) => console.log('显示批注', id)
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.preview-area {
  position: relative;
  border: 1px solid #eee;
  border-radius: 4px;
  
  .annotation-marker {
    position: absolute;
    width: 24px;
    height: 24px;
    background: rgba(24, 144, 255, 0.8);
    color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    cursor: pointer;
    transform: translate(-50%, -50%);
    
    &:hover {
      background: #1890ff;
    }
  }
}

.comment-item {
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
  
  .comment-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
    
    .comment-user {
      font-weight: 500;
    }
    
    .comment-time {
      color: #999;
      font-size: 12px;
    }
  }
  
  .comment-content {
    padding-left: 42px;
    line-height: 1.6;
  }
}

.reviewer-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  
  span:first-of-type {
    flex: 1;
  }
}
</style>
