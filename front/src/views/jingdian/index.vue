<script setup lang='ts'>
    import { defineAsyncComponent,reactive,ref,toRefs } from 'vue';
    import { toRaw } from "@vue/reactivity";
    import { Key } from '@/stores/auth';
    import { Session } from '@/utils/storage';
    import request from "@/utils/request";
    import {notify} from '@/utils/element';
    import { isAuth } from '@/utils/utils'
    import { ElLoading } from 'element-plus'
    const AddEdit=defineAsyncComponent(()=>import('@/views/jingdian/add-edit.vue'));
 const LunBo=defineAsyncComponent(()=>import('@/layout/lunbo.vue'));
    const state=reactive({

        dataList: [],
        searchForm:{
            biaoti:'',

        },
                page:{
            current:1,
            size:10,
            total:0
        },
        showFlag:true,
    })

    const ragRef=ref();
    const ragRefInstance=ref();
    const {dataList,searchForm,page,showFlag
            } = {...toRefs(state)};

    getDataList()

        
        
    function download(file) {
        window.open(`${file}`)
    }
        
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


                                                                                                        if (state.searchForm.mingzi != '' && state.searchForm.mingzi != undefined) {
                        params['mingzi'] = '%' + state.searchForm.mingzi + '%'
                    }
                                                                                                                                                                                                                                                                                                                                                

            request({
                url:'jingdian/list',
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

    const editRef=ref();

    function add(){
        editRef.value.open('新增','add');
    }
    function handleEdit(row:any){
        editRef.value.open('修改','up',row);
    }
    function handleDelete(row:any){

        request({
            url:`jingdian/delete`,
            method:'post',
            data:[row.id]
        }).then(({data})=>{
            notify("删除成功",{type:'success'});
        getDateList();

    })
    }

</script>

<template ref="ragRefInstance">

    <LunBo/>

    <div>
        <div class="title">
            <!-- 文字 -->
            <h3>景点</h3>
        </div>




        <div class="text news" >


            <el-form inline :model="searchForm" label-suffix=":">

                                    

                                    

                                                                                        <el-form-item label="名字"  prop="mingzi">
                                <el-input v-model="searchForm.mingzi" maxlength="100" placeholder="请输入标题" clearable style="width: 200px;"/>
                            </el-form-item>

                        
                                            

                                    

                                    

                                    

                                    

                                    

                                    

                                    

                                    

                                    

                                    

                                    

                                <el-form-item >
                    <el-button icon="ele-Search" @click="handleQuery()" style="width: 60px;" type="primary">查询</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="text news" ref="ragRef">
            <!-- 列表 -->




                    <div class="text-list" v-for="(item,index) in dataList" :key="index">
                        <!-- 图片 -->
                        <div class="list-img">

                            <router-link :to="`/jingdiandetail/`+item.id" class="shadow">
                                                                                                                                                                                                                                                <!-- <router-link :to="'/news/detail/'+item.id"> -->
                                <img  v-if="item.tupian"  :src="item.tupian?item.tupian.split(',')[0]:''"  alt="">
                                <!-- </router-link> -->
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        </router-link>
                        </div>
                        <!-- 内容 -->








                <div class="list-text">


                    <div>

                        <h3>{{item.mingzi}}</h3>
                     </div>
                    <div>
                        <p style="color: red" v-if="item.price">￥{{item.price}}</p>
                    </div>









        </div>
        </div>
        </div>
        </div>
            <div>
                <m-page :page="page" style="text-align: center;" @pageChange="getDataList"/>
                <AddEdit ref="editRef" @refresh="getDateList"/>
            </div>

        </template>

<style  scoped>
    @import '@/assets/news.css';
    .el-row.is-justify-end {
        justify-content: center;
    }

</style>
