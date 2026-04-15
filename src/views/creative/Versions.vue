<template>
  <div class="page-container">
    <div class="page-header">
      <h2>版本控制</h2>
    </div>
    
    <el-card>
      <template #header>
        <div class="card-header">
          <span>文件: 品牌升级主视觉</span>
          <el-button type="primary" size="small">
            <el-icon><Upload /></el-icon>上传新版本
          </el-button>
        </div>
      </template>
      
      <el-table :data="versions" style="width: 100%">
        <el-table-column prop="version" label="版本号" width="100" />
        <el-table-column prop="name" label="文件名" width="200" />
        <el-table-column prop="uploader" label="上传人" width="100" />
        <el-table-column prop="time" label="上传时间" width="160" />
        <el-table-column prop="size" label="文件大小" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === '当前版本' ? 'success' : 'info'">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="comment" label="版本说明" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" :disabled="row.status === '当前版本'">设为当前</el-button>
            <el-button link type="primary">预览</el-button>
            <el-button link type="primary">下载</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <el-card style="margin-top: 20px">
      <template #header>版本对比</template>
      <div class="compare-area">
        <div class="compare-panel">
          <h4>版本 v2</h4>
          <img src="https://picsum.photos/400/250?random=1" alt="v2">
        </div>
        <div class="compare-arrow">
          <el-icon :size="32"><Right /></el-icon>
        </div>
        <div class="compare-panel">
          <h4>版本 v3 (当前)</h4>
          <img src="https://picsum.photos/400/250?random=2" alt="v3">
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Upload, Right } from '@element-plus/icons-vue'

const versions = ref([
  { version: 'v3', name: '品牌升级主视觉_v3.psd', uploader: '张设计师', time: '2026-04-15 10:30', size: '48MB', status: '当前版本', comment: '根据反馈调整背景渐变' },
  { version: 'v2', name: '品牌升级主视觉_v2.psd', uploader: '张设计师', time: '2026-04-12 15:20', size: '45MB', status: '', comment: '修改标题字体大小' },
  { version: 'v1', name: '品牌升级主视觉_v1.psd', uploader: '张设计师', time: '2026-04-08 09:00', size: '42MB', status: '', comment: '初始版本' }
])
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.compare-area {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  
  .compare-panel {
    flex: 1;
    max-width: 400px;
    text-align: center;
    
    h4 {
      margin-bottom: 10px;
      color: #666;
    }
    
    img {
      width: 100%;
      border-radius: 8px;
      border: 2px solid #eee;
    }
  }
  
  .compare-arrow {
    color: #999;
  }
}
</style>
