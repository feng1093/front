<script setup lang="ts">
     import { defineAsyncComponent,reactive,ref,toRefs } from 'vue';
     import { toRaw } from "@vue/reactivity";
     import { Key } from '@/stores/auth';
     import { Session } from '@/utils/storage';
     import request from "@/utils/request";
     import {notify,confirm} from '@/utils/element';
     import { isAuth } from '@/utils/utils';
     import * as XLSX from "xlsx";

const state=reactive({
    query:{
            title:'',

    },
    page:{
        current:1,
        size:10,
        total:0
    },
             tableList:[],
    ids:[],
    isdel:true,
    showFlag:true

})
const { query,tableList,page,isdel,showFlag} = {...toRefs(state)};

  //进入执行
  getDateList();
//获取列表
function getDateList(){
   const params={
            page: state.page.current,
            limit: state.page.size,
        }


        if (state.query.title != '' && state.query.title != undefined) {
                   params['title'] = '%' + state.query.title + '%'
        }
    request({
        url:'forum/flist?isdone=开放&sort=addtime&order=desc',
        method:'get',
        params
     }).then(({data})=>{

       state.page.total=data.total;
       state.tableList=data.list;
         })
}


















</script>

<template>
        <el-card shadow="never" class="index">



            <div class="container">
        <h1>论坛</h1>
        <div class="news-item"  v-for="(item,index) in tableList" :key="item.id">
            <div class="title" @click="detail(item.id)">{{item.title}}</div>
            <div class="date">{{item.addtime}}</div>

        </div>

    </div>


    <m-page :page="page" style="text-align: center;" @pageChange="getDateList"/>


        </el-card>


</template>

<style scoped>
    .el-row.is-justify-end {
        justify-content: center;
    }
body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
        }
        .container {
            width: 100%;
            margin: 0 auto;
            background-color: #fff;
            padding: 20px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        h1 {
            text-align: center;
            color: #333;
        }
        .news-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #ddd;
            padding: 10px 0;
        }
        .news-item:last-child {
            border-bottom: none;
        }
        .news-item .title {
            flex: 3;
            font-size: 1.5em;
            color: #333;
        }
        .news-item .date {
            flex: 1;
            font-size: 0.9em;
            color: #999;
            text-align: right;
        }
        .news-item .description {
            flex: 3;
            color: #666;
            margin-top: 5px;
        }


</style>
