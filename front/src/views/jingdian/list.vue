<script setup lang="ts">
    import { defineAsyncComponent,reactive,ref,toRefs,onMounted,computed } from 'vue';
    import { toRaw } from "@vue/reactivity";
    import { Key } from '@/stores/auth';
    import { Session } from '@/utils/storage';
    import request from "@/utils/request";
    import {notify,confirm} from '@/utils/element';
    import { isgrAuth } from '@/utils/utils';
    import {exportExcel} from '@/utils/exportExcel';
    import printJS from 'print-js'

    const AddEdit=defineAsyncComponent(()=>import('@/views/jingdian/add-edit.vue'));



        







    const state=reactive({
        query:{
          userid:"",
                                                                            mingzi:'',
                                                                                                                                                                                                                                                
    },
    page:{
        current:1,
                size:10,
                total:0
    },
                        exportList:[],
                    tableList:[],
            ids:[],
            isdel:true,
        
            })
    const { query,tableList,page,isdel
                    ,exportList
                                  } = {...toRefs(state)};

    //进入执行
 let sessionTable = Session.get("tableName")
        request({
            url: sessionTable + '/session',
            method: "get"
        }).then((
                data
        ) => {
            if (data && data.code === 0) {

            state.query.userid=data.data.id;
            getDateList();
        } else {
            notify(data.msg,{type:'error'});
        }
    });
    //获取列表
    function getDateList(){
        const params={
            page: state.page.current,
            limit: state.page.size,
            userid:state.query.userid
                                }


                                                                            if (state.query.mingzi != '' && state.query.mingzi != undefined) {
                    params['mingzi'] = '%' + state.query.mingzi + '%'
                }
                                                                                                                                                                                                                                                        request({
            url:'jingdian/page',
            method:'get',
            params
        }).then(({data})=>{

            state.page.total=data.total;
        state.tableList=data.list;
                    for (let i = 0; i < state.tableList.length; i++) {
                state.exportList.push({
                                                                                                                                    mingzi: state.tableList[i].mingzi,
                                                                                tupian: state.tableList[i].tupian,
                                                                                fenleimingcheng: state.tableList[i].fenleimingcheng,
                                                                                jieshao: state.tableList[i].jieshao,
                                                                                xiangqing: state.tableList[i].xiangqing,
                                                                                dizhi: state.tableList[i].dizhi,
                                                                                kaifangshijian: state.tableList[i].kaifangshijian,
                                                                                pingfen: state.tableList[i].pingfen,
                                                                                jianyiyouwanshijian: state.tableList[i].jianyiyouwanshijian,
                                                                                jianyijijie: state.tableList[i].jianyijijie,
                                                                                menpiao: state.tableList[i].menpiao,
                                                                                xiaotieshi: state.tableList[i].xiaotieshi,
                                                })
            }
            })
    }
    //查询
    function handleQuery(){
        getDateList();
    }

    function download(file) {
        window.open(`${file}`)
    }

    //删除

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

    const multipleSelection = ref<[]>([]);

    function handleSelectionChange(val:any){
        multipleSelection.value=val;
        const list=toRaw(multipleSelection.value)
        list.forEach((item)=>{
            state.ids.push(item.id);
    })

        if(list.length==0){
            state.ids=[];
            state.isdel=true
        }else{
            state.isdel=false
        }

    }


    function listdel(){
        const ids=toRaw(state.ids)
        request({
            url:`jingdian/delete`,
            method:'post',
            data:ids
        }).then(({data})=>{
            notify("删除成功",{type:'success'});
        getDateList();

    })
    }


    const users=Session.get(Key.userInfoKey);

    const editRef=ref();

    function add(){
        editRef.value.open('新增','','add');
    }
    function handleEdit(row:any){
        editRef.value.open('修改',row.id,'up',row);
    }

        

        
        const exportBtn = () => {

            if (!state.exportList) {
                return;
            }

            console.log(state.exportList);

            const titleArr = [
                
                    

                
                    

                
                    
                        '名字',

                    

                
                    
                        '图片',

                    

                
                    
                        '分类名称',

                    

                
                    
                        '介绍',

                    

                
                    
                        '详情',

                    

                
                    
                        '地址',

                    

                
                    
                        '开放时间',

                    

                
                    
                        '评分',

                    

                
                    
                        '建议游玩时间',

                    

                
                    
                        '建议季节',

                    

                
                    
                        '门票',

                    

                
                    
                        '小贴士',

                    

                            ]
            exportExcel(state.exportList,'景点',titleArr,'景点');
        };

        


        
    

</script>

<template>
    <el-card shadow="never" class="index">
        <template #header>
            <div class="card_header">

                <b>列表</b>
            </div>
        </template>
        <div class="layout-padding">
            <el-form inline :model="query" label-suffix=":">
                <el-form-item label="用户ID"  prop="yonghuming">
                            <el-input readonly="true" v-model="query.userid" maxlength="100" placeholder="用户ID" clearable style="width: 200px;"/>
                        </el-form-item>
                                                                                                            
                        <el-form-item label="名字"  prop="yonghuming">
                            <el-input v-model="query.mingzi" maxlength="100" placeholder="请输入名字" clearable style="width: 200px;"/>
                        </el-form-item>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                <el-form-item>
                    <el-button icon="ele-Search" @click="handleQuery()" type="primary">查询</el-button>
                    <el-button v-if="isgrAuth('jingdian','删除')" icon="ele-Delete" @click="listdel()" :disabled="isdel" type="danger">多选删除</el-button>
                    <el-button v-if="isgrAuth('jingdian','新增')" icon="ele-Plus" type="success" @click="add()">新增</el-button>
                                            <el-button v-if="isgrAuth('jingdian','导出')" icon="ele-Bottom" type="primary" @click="exportBtn()">导出</el-button>
                                                                            </el-form-item>
            </el-form>

            <el-table
                    class="w100"
                    ref="tableListRef"
                    :data="tableList"
                    border
                    stripe
                    @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" />



                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="mingzi" label="名字">

                                    <template #default="{row}">
                                        {{row.mingzi}}
                                    </template>

                                </el-table-column>

                                                                                                                                    

                            <el-table-column header-align="center"  align="center" prop="tupian" label="图片">

                                <template #default="{row}">
                                    <img v-if="row.tupian" :src="row.tupian" width="100" height="100">
                                    <div v-else>无图片</div>
                                </template>

                            </el-table-column>
                                                                                                                                                                    <el-table-column header-align="center"  align="center" prop="fenleimingcheng" label="分类名称">

                                    <template #default="{row}">
                                        {{row.fenleimingcheng}}
                                    </template>

                                </el-table-column>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="pingfen" label="评分">

                                    <template #default="{row}">
                                        {{row.pingfen}}
                                    </template>

                                </el-table-column>

                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="jianyiyouwanshijian" label="建议游玩时间">

                                    <template #default="{row}">
                                        {{row.jianyiyouwanshijian}}
                                    </template>

                                </el-table-column>

                                                                                                                                                                                                                                                                                                                                                        <el-table-column fixed="right" align="center" label="操作" width="160">
                    <template #default="{row}">
                        <el-button v-if="isgrAuth('jingdian','修改')" icon="ele-Edit" @click.stop="handleEdit(row)" type="warning" link>修改</el-button>
                        <el-popconfirm  v-if="isgrAuth('jingdian','删除')"  width="auto" @confirm="handleDelete(row)"  :title="`确定永久删除吗？`">
                            <template #reference>
                                <el-button icon="ele-Delete" type="danger" link>删除</el-button>
                            </template>
                        </el-popconfirm>
                    </template>
                </el-table-column>
            </el-table>

            <!-- 分页 -->
            <m-page :page="page" @pageChange="getDateList"/>

            <AddEdit ref="editRef" @refresh="getDateList"/>
        </div>
    </el-card>

    
</template>

<style scoped>

</style>
