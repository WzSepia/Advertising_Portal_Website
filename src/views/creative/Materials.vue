<template>
  <div class="page-container">
    <div class="page-header">
      <h2>素材库</h2>
      <el-button type="primary">
        <el-icon><Upload /></el-icon>上传素材
      </el-button>
    </div>
    
    <div class="filter-bar">
      <el-input v-model="searchKey" placeholder="搜索素材名称" style="width: 250px">
        <template #prefix><el-icon><Search /></el-icon></template>
      </el-input>
      <el-select v-model="filterType" placeholder="素材类型" clearable style="width: 140px">
        <el-option label="图片" value="image" />
        <el-option label="视频" value="video" />
        <el-option label="文案" value="text" />
        <el-option label="设计稿" value="design" />
      </el-select>
      <el-select v-model="filterProject" placeholder="关联项目" clearable style="width: 160px">
        <el-option label="品牌升级方案" value="p1" />
        <el-option label="年度宣传片" value="p2" />
      </el-select>
    </div>
    
    <div class="material-grid">
      <el-card v-for="item in materials" :key="item.id" class="material-card" shadow="hover">
        <div class="material-preview">
          <img v-if="item.type === 'image'" :src="item.url" alt="preview">
          <div v-else-if="item.type === 'video'" class="video-placeholder">
            <el-icon :size="40"><VideoPlay /></el-icon>
          </div>
          <div v-else class="text-placeholder">
            <el-icon :size="40"><Document /></el-icon>
          </div>
        </div>
        <div class="material-info">
          <h4>{{ item.name }}</h4>
          <div class="material-meta">
            <el-tag size="small">{{ item.typeText }}</el-tag>
            <span>{{ item.size }}</span>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Upload, Search, VideoPlay, Document } from '@element-plus/icons-vue'

const searchKey = ref('')
const filterType = ref('')
const filterProject = ref('')

const materials = ref([
  { id: 1, name: '主视觉图_v1', type: 'image', typeText: '图片', url: 'https://picsum.photos/200', size: '2.5MB' },
  { id: 2, name: '宣传片素材', type: 'video', typeText: '视频', url: '', size: '156MB' },
  { id: 3, name: '品牌文案初稿', type: 'text', typeText: '文案', url: '', size: '15KB' },
  { id: 4, name: '设计稿源文件', type: 'design', typeText: '设计稿', url: 'https://picsum.photos/200', size: '45MB' },
  { id: 5, name: 'LOGO矢量图', type: 'image', typeText: '图片', url: 'https://picsum.photos/200', size: '1.2MB' },
  { id: 6, name: '产品介绍视频', type: 'video', typeText: '视频', url: '', size: '89MB' }
])
</script>

<style scoped>
.filter-bar {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.material-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.material-card {
  cursor: pointer;
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-5px);
  }
  
  .material-preview {
    height: 120px;
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 10px;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .video-placeholder, .text-placeholder {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f5f5f5;
      color: #999;
    }
  }
  
  .material-info {
    h4 {
      font-size: 14px;
      margin-bottom: 8px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    
    .material-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #999;
      font-size: 12px;
    }
  }
}
</style>
