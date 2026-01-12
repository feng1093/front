<template>

    <div>



        <div class="about-page">
            <el-row>
                <el-col :span="12">
                    <el-card>
                                                                                                                                                                                                                                                <img :src="detail.tupian" style="width: 100%;height: 500px;">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </el-card>
                </el-col>
                <el-col :span="12">
                    <el-row>
                                                                                                                                                            
                                <el-col :span="24">
                                    <el-card>名字:{{ detail.mingzi }}</el-card>
                                </el-col>
                                                                                                                                    
                                <el-col :span="24">
                                    <el-card>分类名称:{{ detail.fenleimingcheng }}</el-card>
                                </el-col>
                                                                                
                                <el-col :span="24">
                                    <el-card>介绍:{{ detail.jieshao }}</el-card>
                                </el-col>
                                                                                                                                    
                                <el-col :span="24">
                                    <el-card>地址:{{ detail.dizhi }}</el-card>
                                </el-col>
                                                                                
                                <el-col :span="24">
                                    <el-card>开放时间:{{ detail.kaifangshijian }}</el-card>
                                </el-col>
                                                                                
                                <el-col :span="24">
                                    <el-card>评分:{{ detail.pingfen }}</el-card>
                                </el-col>
                                                                                
                                <el-col :span="24">
                                    <el-card>建议游玩时间:{{ detail.jianyiyouwanshijian }}</el-card>
                                </el-col>
                                                                                
                                <el-col :span="24">
                                    <el-card>建议季节:{{ detail.jianyijijie }}</el-card>
                                </el-col>
                                                                                
                                <el-col :span="24">
                                    <el-card>门票:{{ detail.menpiao }}</el-card>
                                </el-col>
                                                                                                                                <el-col :span="24">
                            <el-card>

                                                                    <el-button v-if="!storeupFlag" type="danger" @click="storeUp(1)">收藏</el-button>
                                    <el-button v-if="storeupFlag" type="danger" @click="storeUp(1)">取消收藏</el-button>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        
                                    <el-button v-if="isAuth('jingdian','我要预约')" type="success" class="btn"
                                                                                   @click="yuyuejiluCrossAddOrUpdateHandler(detail,'cross','','','')"
                                                                         >
                                        我要预约

                                    </el-button>

                                                                                                

                                                                
                                                            </el-card>

                        </el-col>
                    </el-row>


                </el-col>
            </el-row>

            <div style="height: 50px;"></div>
                            
                            
                            
                            
                            
                            
                                                <el-card class="box-card">
                        <p v-html="detail.xiangqing">
                        </p>
                    </el-card>
                
                            
                            
                            
                            
                            
                            
                                                <el-card class="box-card">
                        <p v-html="detail.xiaotieshi">
                        </p>
                    </el-card>
                
            
                                                                                                                                                                                                                                                                                                                                                                                                                    

        </div>







        
            <div style="height: 50px;"></div>
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <span>评论</span>
                    <div class="test" style="">



                        <div lang="en-US" class="gitment-container gitment-editor-container">
                            <div class="gitment-editor-main">
                                <div class="gitment-editor-header">
                                    <nav class="gitment-editor-tabs">
                                        <button class="gitment-editor-tab gitment-selected">编辑</button>
                                    </nav>
                                </div>

                                <div class="gitment-editor-body">
                                    <div class="gitment-editor-write-field">
                                        <textarea placeholder="你想说些什么" v-model="formData.content" title="Login to Comment"></textarea>
                                    </div>


                                    <div class="gitment-editor-preview-field gitment-hidden">
                                        <div class="gitment-editor-preview gitment-markdown"></div>
                                    </div>

                                </div>
                            </div>


                            <div class="gitment-editor-footer">
                                <button class="gitment-editor-submit" title="Login to Comment" @click="addpl()">评论</button>
                            </div>
                        </div>
                        <div lang="en-US" class="gitment-container gitment-comments-container">
                            <ul class="gitment-comments-list">
                                <li class="gitment-comment" v-for="item in pinglunDate " :key="item">
                                    <a class="gitment-comment-avatar">
                                        <img class="gitment-comment-avatar-img" src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg">
                                    </a>
                                    <div class="gitment-comment-main">
                                        <div class="gitment-comment-header">
                                            <a class="gitment-comment-name">
                                                {{item.nickname}}
                                            </a>
                                            <span style="float: right;">{{item.addtime}}</span>

                                        </div>
                                        <div class="gitment-comment-body gitment-markdown"><p>
                                            {{item.content}}
                                        </p></div>
                                    </div>
                                </li>

                            </ul>
                        </div>
                    </div>
                </div>

            </el-card>
        
        

        
                 <yuyuejilu-cross-add-or-update ref="yuyuejiluCrossaddOrUpdate"></yuyuejilu-cross-add-or-update>
    
                
    </div>
</template>


<script setup>

    import { defineAsyncComponent,reactive,ref,toRefs } from 'vue';
    import { toRaw } from "@vue/reactivity";
    import { Key } from '@/stores/auth';
    import { Session } from '@/utils/storage';
    import request from "@/utils/request";
    import {notify,confirm} from '@/utils/element';
    import { isAuth } from '@/utils/utils'
    import { ElLoading } from 'element-plus'


    import { useRoute } from 'vue-router'

        


        
    const route = useRoute()

    const yuyuejiluCrossAddOrUpdate=defineAsyncComponent(()=>import('@/views/yuyuejilu/add-edit.vue'));
        
        
        
    // 打印
    const id=route.params.id
    request({
        url: `jingdian/info/${id}`,
        method: "get"
    }).then((data) => {
        if (data && data.code === 0) {
        state.detail=data.data;
                    isStoreup(id);
                
            getpllist()

            } else {
        notify(data.msg,{type:'error'});
    }
    });

            const state=reactive({
                detail:{},
        user:{},
        pinglunDate:[],
                            storeupFlag:0,
            storeupList:[],
                detailTable:'jingdian',
        formData:{
            userid:"",
            nickname:"",
            refid:"",
            content:""
        },
        detailFlag:false,
    })


    const {detail,user,pinglunDate,detailFlag,
                            storeupFlag,
            storeupList,
                
        detailTable,
        formData,
    } = {...toRefs(state)};

                

        






    let sessionTable = Session.get("tableName")
    request({
        url: sessionTable + '/session',
        method: "get"
    }).then((
            data
    ) => {
        if (data && data.code === 0) {
        state.user = data.data;
    } else {
        notify(data.msg,{type:'error'});


    }
    });




    function download(file) {
        window.open(`${file}`)
    }


    function init(id){
        state.detailFlag=true;
        info(id);
                    isStoreup(id);
            }
    function info(id) {
        request({
            url: `jingdian/info/${id}`,
            method: "get"
        }).then((data) => {
            if (data && data.code === 0) {
            state.detail=data.data;
        } else {
            notify(data.msg,{type:'error'});
        }
    });
    }



      const yuyuejiluCrossaddOrUpdate=ref();

    function  yuyuejiluCrossAddOrUpdateHandler(row, type, statusColumnName, tips, statusColumnValue) {
            Session.set('crossObj', row);
            Session.set('crossTable', 'jingdian');
            Session.set('statusColumnName', statusColumnName);
            Session.set('statusColumnValue', statusColumnValue);
            Session.set('tips', tips);
        if (statusColumnName != '') {
            var obj = Session.get('crossObj');
                                                                                                                                                                                            }

            yuyuejiluCrossaddOrUpdate.value.open('我要预约',row.id,type);


    }


    

        
        function getpllist() {
            request({
                url: `discussjingdian/list`,
                method: "get",
                params: {
                    refid: state.detail.id,
                }
            }).then((data) => {
                if (data && data.code === 0) {
                state.pinglunDate=data.data.list;
            } else {
                notify(data.msg,{type:'error'});
            }
        });
        }





        function addpl(){
            state.formData.nickname=Session.get("adminName")
            state.formData.userid=state.user.id
            state.formData.refid=state.detail.id

            request({
                url: `discussjingdian/save`,
                method: "post",
                data:state.formData
            }).then((data) => {
                if (data && data.code === 0) {
                notify("评论成功",{type:'success'});

                getpllist();
            } else {
                notify(data.msg,{type:'error'});
            }
        });
        }

        
        

        
                function isStoreup(id){
            request({
                url:'storeup/list',
                method:'get',
                params:{
                    page: 1,
                    limit: 1,
                    type: 1,
                    refid: state.detail.id,
                    tablename: state.detailTable,
                    userid: state.user.id
                }
            }).then((data)=>{
                state.storeupList=data.data.list;
            if (data.data.list.length == 1) {
                state.storeupFlag=1;
            }else{
                state.storeupFlag=0;
            }


        })
        }


        function storeUp(type){
            request({
                url:'storeup/list',
                method:'get',
                params:{
                    page: 1,
                    limit: 1,
                    type: 1,
                    refid: state.detail.id,
                    tablename: state.detailTable,
                    userid: state.user.id
                }
            }).then((data)=>{
                state.storeupList=data.data.list;

            if (data.data.list.length == 1) {

                request({
                    url:'storeup/delete',
                    method:'post',
                    data:[data.data.list[0].id]

                }).then((data)=>{
                    notify("取消成功",{type:'warning'});

                state.storeupFlag=0;

            })
            }else{
                request({
                    url:'storeup/save',
                    method:'post',
                    data:{
                        refid: state.detail.id,
                        tablename: state.detailTable,
                           name: state.detail.mingzi,
                                    userid:state.user.id,
                                                                                                                                                                                                                                                picture: state.detail.tupian,
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                }

                }).then((data)=>{
                    notify("收藏成功",{type:'warning'});

                state.storeupFlag=1;

            })
            }
        })
        }

        


        



</script>

<style scoped>

        

                @import '@/assets/pinglun.css';
                
        
</style>
