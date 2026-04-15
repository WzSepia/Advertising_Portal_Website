<template>
  <div class="layout-container">
    <!-- 手机端遮罩 -->
    <div v-if="isMobileMenuOpen" class="mobile-overlay" @click="isMobileMenuOpen = false"></div>
    
    <!-- 侧边栏 -->
    <el-aside :width="isCollapse ? '64px' : '220px'" :class="['sidebar', { 'mobile-open': isMobileMenuOpen }]">
      <div class="logo">
        <img src="@/assets/logo.png" alt="logo" v-if="!isCollapse">
        <span v-if="!isCollapse">广告管理平台</span>
        <el-icon v-else><Platform /></el-icon>
      </div>
      <el-menu
        :default-active="$route.path"
        :collapse="isCollapse"
        :collapse-transition="false"
        router
        class="sidebar-menu"
      >
        <el-menu-item index="/dashboard" @click="isMobileMenuOpen = false">
          <el-icon><DataAnalysis /></el-icon>
          <span>工作台</span>
        </el-menu-item>
        
        <el-sub-menu index="/customers">
          <template #title>
            <el-icon><User /></el-icon>
            <span>客户管理</span>
          </template>
          <el-menu-item index="/customers" @click="isMobileMenuOpen = false">客户列表</el-menu-item>
          <el-menu-item index="/customers/satisfaction" @click="isMobileMenuOpen = false">满意度调查</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/projects">
          <template #title>
            <el-icon><Folder /></el-icon>
            <span>项目管理</span>
          </template>
          <el-menu-item index="/projects" @click="isMobileMenuOpen = false">项目列表</el-menu-item>
          <el-menu-item index="/projects/contracts" @click="isMobileMenuOpen = false">合同管理</el-menu-item>
          <el-menu-item index="/projects/lifecycle" @click="isMobileMenuOpen = false">生命周期</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/creative">
          <template #title>
            <el-icon><Brush /></el-icon>
            <span>创意管理</span>
          </template>
          <el-menu-item index="/creative/materials" @click="isMobileMenuOpen = false">素材库</el-menu-item>
          <el-menu-item index="/creative/review" @click="isMobileMenuOpen = false">协作审阅</el-menu-item>
          <el-menu-item index="/creative/versions" @click="isMobileMenuOpen = false">版本控制</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/finance">
          <template #title>
            <el-icon><Money /></el-icon>
            <span>财务管理</span>
          </template>
          <el-menu-item index="/finance/budget" @click="isMobileMenuOpen = false">预算管理</el-menu-item>
          <el-menu-item index="/finance/profit" @click="isMobileMenuOpen = false">利润分析</el-menu-item>
          <el-menu-item index="/finance/invoice" @click="isMobileMenuOpen = false">开票收款</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/team">
          <template #title>
            <el-icon><UserFilled /></el-icon>
            <span>团队协作</span>
          </template>
          <el-menu-item index="/team/kanban" @click="isMobileMenuOpen = false">任务看板</el-menu-item>
          <el-menu-item index="/team/hours" @click="isMobileMenuOpen = false">工时统计</el-menu-item>
          <el-menu-item index="/team/communication" @click="isMobileMenuOpen = false">沟通协作</el-menu-item>
        </el-sub-menu>
        
        <el-sub-menu index="/analytics">
          <template #title>
            <el-icon><TrendCharts /></el-icon>
            <span>数据分析</span>
          </template>
          <el-menu-item index="/analytics/roi" @click="isMobileMenuOpen = false">ROI分析</el-menu-item>
          <el-menu-item index="/analytics/contribution" @click="isMobileMenuOpen = false">客户贡献度</el-menu-item>
          <el-menu-item index="/analytics/performance" @click="isMobileMenuOpen = false">团队绩效</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    
    <!-- 主内容区 -->
    <el-container class="main-container">
      <!-- 头部 -->
      <el-header class="header">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="toggleMobileMenu">
            <Fold v-if="!isCollapse" />
            <Expand v-else />
          </el-icon>
        </div>
        <div class="header-right">
          <el-input placeholder="搜索..." class="search-input">
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-badge :value="3" class="notification-badge">
            <el-icon class="notification-icon"><Bell /></el-icon>
          </el-badge>
          <el-dropdown>
            <span class="user-info">
              <el-avatar :size="32">管</el-avatar>
              <span class="username">管理员</span>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>个人中心</el-dropdown-item>
                <el-dropdown-item>系统设置</el-dropdown-item>
                <el-dropdown-item divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <!-- 内容区 -->
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import {
  Platform, DataAnalysis, User, Folder, Brush, Money, UserFilled, 
  TrendCharts, Fold, Expand, Bell, Search
} from '@element-plus/icons-vue'

const isCollapse = ref(false)
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<style lang="scss" scoped>
.layout-container {
  display: flex;
  height: 100vh;
}

.sidebar {
  background: #001529;
  transition: width 0.3s;
  overflow-x: hidden;
  
  .logo {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 16px;
    font-weight: bold;
    border-bottom: 1px solid rgba(255,255,255,0.1);
    
    img {
      width: 32px;
      height: 32px;
      margin-right: 8px;
    }
  }
  
  .sidebar-menu {
    border-right: none;
    background: #001529;
    
    :deep(.el-menu-item),
    :deep(.el-sub-menu__title) {
      color: rgba(255,255,255,0.7);
      
      &:hover {
        background: rgba(255,255,255,0.1);
        color: #fff;
      }
    }
    
    :deep(.el-menu-item.is-active) {
      background: #1890ff;
      color: #fff;
    }
    
    // 子菜单样式
    :deep(.el-sub-menu .el-menu) {
      background: #000c17;
      
      .el-menu-item {
        color: rgba(255,255,255,0.65);
        background: #000c17;
        
        &:hover {
          background: rgba(255,255,255,0.1);
          color: #fff;
        }
        
        &.is-active {
          background: #1890ff;
          color: #fff;
        }
      }
    }
    
    :deep(.el-sub-menu__title) {
      color: rgba(255,255,255,0.7);
      
      &:hover {
        background: rgba(255,255,255,0.1);
        color: #fff;
      }
    }
  }
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.header {
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);
  
  .header-left {
    .collapse-btn {
      font-size: 20px;
      cursor: pointer;
      color: #666;
      
      &:hover {
        color: #1890ff;
      }
    }
  }
  
  .header-right {
    display: flex;
    align-items: center;
    gap: 20px;
    
    .search-input {
      width: 200px;
    }
    
    .notification-badge {
      cursor: pointer;
      
      .notification-icon {
        font-size: 20px;
        color: #666;
      }
    }
    
    .user-info {
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      
      .username {
        color: #333;
      }
    }
  }
}

.main-content {
  background: #f0f2f5;
  padding: 20px;
  overflow-y: auto;
}

// 手机端遮罩
.mobile-overlay {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
}

// 响应式布局
@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 100;
    transform: translateX(-100%);
    transition: transform 0.3s;
    
    &.mobile-open {
      transform: translateX(0);
    }
  }
  
  .search-input {
    display: none;
  }
}
</style>
