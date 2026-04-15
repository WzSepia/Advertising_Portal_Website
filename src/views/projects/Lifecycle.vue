<template>
  <div class="page-container">
    <div class="page-header">
      <h2>项目生命周期跟踪</h2>
    </div>
    
    <el-steps :active="currentStep" align-center style="margin: 40px 0">
      <el-step title="提案阶段" description="需求调研、方案设计" />
      <el-step title="商务确认" description="合同签署、预算审批" />
      <el-step title="执行阶段" description="创意制作、开发实施" />
      <el-step title="交付验收" description="内部审核、客户确认" />
      <el-step title="结算归档" description="款项结算、资料归档" />
    </el-steps>
    
    <el-card style="margin-top: 30px">
      <template #header>
        <div class="card-header">
          <span>项目: 品牌升级方案</span>
          <el-select v-model="currentStep" style="width: 150px">
            <el-option :value="0" label="提案阶段" />
            <el-option :value="1" label="商务确认" />
            <el-option :value="2" label="执行阶段" />
            <el-option :value="3" label="交付验收" />
            <el-option :value="4" label="结算归档" />
          </el-select>
        </div>
      </template>
      
      <el-timeline>
        <el-timeline-item timestamp="2026-04-10" placement="top" color="#1890ff">
          <h4>进入执行阶段</h4>
          <p>客户确认最终方案，开始执行</p>
        </el-timeline-item>
        <el-timeline-item timestamp="2026-04-05" placement="top">
          <h4>合同签署完成</h4>
          <p>首付款50%已到账</p>
        </el-timeline-item>
        <el-timeline-item timestamp="2026-04-01" placement="top" color="#67C23A">
          <h4>提案通过</h4>
          <p>客户确认创意方向</p>
        </el-timeline-item>
        <el-timeline-item timestamp="2026-03-25" placement="top">
          <h4>项目启动</h4>
          <p>完成需求调研，提交初步方案</p>
        </el-timeline-item>
      </el-timeline>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const currentStep = ref(2)
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
