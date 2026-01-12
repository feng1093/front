<script setup lang='ts'>
    import { defineAsyncComponent,reactive,ref,toRefs } from 'vue';
    import { toRaw } from "@vue/reactivity";
    import { Key } from '@/stores/auth';
    import { Session } from '@/utils/storage';
    import request from "@/utils/request";
    import {notify} from '@/utils/element';
    import { isAuth } from '@/utils/utils'
    import { ElLoading } from 'element-plus'



    const state=reactive({

        dataList: [],
        searchForm:{
            title:'',

        },

        page:{
            current:1,
            size:10,
            total:0
        },
        showFlag:true
    })

    const ragRef=ref();
    const ragRefInstance=ref();
    const {dataList,searchForm,page,showFlag} = {...toRefs(state)};

    getDataList()







    function getDataList(){

        ragRefInstance.value = ElLoading.service({
            target: ragRef.value,
            body: true,
            text: 'Loading...',
        })
        const params={
            page: state.page.current,
            limit: state.page.size,
        }



                if (state.searchForm.title != '' && state.searchForm.title != undefined) {
                    params['title'] = '%' + state.searchForm.title + '%'
                }



        request({
            url:'news/list',
            method:'get',
            params
        }).then((data)=>{
            ragRefInstance.value.close()
        state.page.total=data.data.total;
        state.dataList=data.data.list;

    })
    }

    function handleQuery(){
        getDataList()
    }


</script>

<template ref="ragRefInstance">

    <div class="title">
        <!-- 文字 -->
        <h3>系统公告</h3>
    </div>


   <div>

    <div class="text news" >
        <el-form inline :model="searchForm" label-suffix=":">


            <el-form-item label="标题"  prop="title">
                <el-input v-model="searchForm.title" maxlength="100" placeholder="请输入标题" clearable style="width: 200px;"/>
            </el-form-item>
            <el-form-item>

                <el-button icon="ele-Search" @click="handleQuery()" style="width: 60px;" type="primary">查询</el-button>
            </el-form-item>
        </el-form>
    </div>
    <div class="text news" ref="ragRef">
        <!-- 列表 -->


        <div class="text-list" v-for="(item,index) in dataList" :key="index">
            <!-- 图片 -->
            <div class="list-img">



                 <router-link :to="'/newsdetail/'+item.id">
                <img :src="item.picture?item.picture.split(',')[0]:''" @click="detail(item.id)" alt="">
                 </router-link>

            </div>
            <!-- 内容 -->
            <div class="list-text">


                        <div>
                            <h3>{{item.title}}</h3>
                         </div>
        </div>
        </div>
    </div>


    <m-page :page="page" style="text-align: center;" @pageChange="getDataList"/>
   </div>

</template>

<style  scoped>
    @import '@/assets/news.css';
    .el-row.is-justify-end {
        justify-content: center;
    }

</style>
