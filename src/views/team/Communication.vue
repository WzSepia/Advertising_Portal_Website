<template>
  <div class="page-container">
    <div class="page-header">
      <h2>沟通协作</h2>
    </div>
    
    <el-row :gutter="20">
      <el-col :xs="24" :lg="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>项目沟通群</span>
              <el-button size="small" type="primary">发起会议</el-button>
            </div>
          </template>
          
          <div class="chat-list">
            <div v-for="msg in messages" :key="msg.id" :class="['chat-item', { 'is-me': msg.isMe }]">
              <el-avatar v-if="!msg.isMe" :size="36">{{ msg.user[0] }}</el-avatar>
              <div class="chat-content">
                <div class="chat-header">
                  <span class="chat-user">{{ msg.user }}</span>
                  <span class="chat-time">{{ msg.time }}</span>
                </div>
                <div class="chat-bubble">
                  <template v-if="msg.type === 'text'">{{ msg.content }}</template>
                  <img v-else-if="msg.type === 'image'" :src="msg.content" style="max-width: 200px; border-radius: 4px;">
                </div>
              </div>
            </div>
          </div>
          
          <div class="chat-input">
            <el-input v-model="inputMsg" placeholder="输入消息..." @keyup.enter="sendMessage">
              <template #append>
                <el-button @click="sendMessage">发送</el-button>
              </template>
            </el-input>
            <div class="chat-tools">
              <el-button text><el-icon><Picture /></el-icon>图片</el-button>
              <el-button text><el-icon><Files /></el-icon>文件</el-button>
              <el-button text><el-icon><Calendar /></el-icon>日程</el-button>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="8">
        <el-card>
          <template #header>群组成员</template>
          <div v-for="member in members" :key="member.name" class="member-item">
            <div class="member-info">
              <el-avatar :size="32">{{ member.name[0] }}</el-avatar>
              <span>{{ member.name }}</span>
            </div>
            <el-tag :type="member.online ? 'success' : 'info'" size="small">
              {{ member.online ? '在线' : '离线' }}
            </el-tag>
          </div>
        </el-card>
        
        <el-card style="margin-top: 20px">
          <template #header>项目文件</template>
          <div v-for="file in files" :key="file.name" class="file-item">
            <el-icon><Document /></el-icon>
            <div class="file-info">
              <div class="file-name">{{ file.name }}</div>
              <div class="file-meta">{{ file.size }} · {{ file.time }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Picture, Files, Calendar, Document } from '@element-plus/icons-vue'

const inputMsg = ref('')

const messages = ref([
  { id: 1, user: '张设计', time: '10:30', content: '各位，品牌升级方案第一版已完成，请查看', type: 'text', isMe: false },
  { id: 2, user: '李经理', time: '10:32', content: '收到，我先看一下', type: 'text', isMe: false },
  { id: 3, user: '我', time: '10:35', content: '好的，有问题随时沟通', type: 'text', isMe: true },
  { id: 4, user: '王总监', time: '11:00', content: 'https://picsum.photos/400/300', type: 'image', isMe: false }
])

const members = ref([
  { name: '张设计', online: true },
  { name: '李经理', online: true },
  { name: '王总监', online: true },
  { name: '赵设计', online: false },
  { name: '刘经理', online: false }
])

const files = ref([
  { name: '品牌升级方案_v1.pdf', size: '2.5MB', time: '今天 10:30' },
  { name: '设计源文件.zip', size: '45MB', time: '今天 10:25' },
  { name: '需求文档.docx', size: '156KB', time: '昨天 15:00' }
])

const sendMessage = () => {
  if (!inputMsg.value.trim()) return
  messages.value.push({
    id: Date.now(),
    user: '我',
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    content: inputMsg.value,
    type: 'text',
    isMe: true
  })
  inputMsg.value = ''
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-list {
  height: 400px;
  overflow-y: auto;
  padding: 15px 0;
}

.chat-item {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
  
  &.is-me {
    flex-direction: row-reverse;
    
    .chat-content {
      align-items: flex-end;
    }
    
    .chat-bubble {
      background: #1890ff;
      color: #fff;
    }
  }
  
  .chat-content {
    display: flex;
    flex-direction: column;
    max-width: 70%;
    
    .chat-header {
      display: flex;
      gap: 10px;
      align-items: center;
      margin-bottom: 5px;
      
      .chat-user {
        font-weight: 500;
        font-size: 13px;
      }
      
      .chat-time {
        color: #999;
        font-size: 12px;
      }
    }
    
    .chat-bubble {
      background: #f5f5f5;
      padding: 10px 15px;
      border-radius: 8px;
      line-height: 1.5;
    }
  }
}

.chat-input {
  border-top: 1px solid #eee;
  padding-top: 15px;
  
  .chat-tools {
    display: flex;
    gap: 10px;
    margin-top: 10px;
  }
}

.member-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  
  .member-info {
    display: flex;
    align-items: center;
    gap: 10px;
  }
}

.file-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
  
  .file-info {
    flex: 1;
    
    .file-name {
      font-size: 14px;
    }
    
    .file-meta {
      font-size: 12px;
      color: #999;
    }
  }
}
</style>
