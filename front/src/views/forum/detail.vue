<template>
        <div class="container">
            <div class="header">

                <h1>{{detail.title}}</h1>
                <div class="meta">发布时间：{{detail.addtime}} | 作者：{{detail.username}}</div>
            </div>
            <div class="content" v-html="detail.content">



            </div>


            <div style="width: 50px;"></div>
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
                                                {{item.username}}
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

    // 打印
    const id=route.params.id

    const state=reactive({
        detail:{},
        user:{},
        pinglunDate:[],
        detailTable:'${tableName}',
        formData:{
            userid:"",
            nickname:"",
            refid:"",
            content:""
        },
        detailFlag:false
    })

    const {detail,user,pinglunDate,detailTable,formData,detailFlag} = {...toRefs(state)};


    const emit = defineEmits(['refresh']);





    let sessionTable = Session.get("tableName")
    request({
        url: sessionTable + '/session',
        method: "get"
    }).then((data) => {
        if (data && data.code === 0) {
        state.user = data.data;
    } else {
        notify(data.msg,{type:'error'});
    }
    });









        request({
            url: `forum/list/${id}`,
            method: "get"
        }).then((data) => {
            if (data && data.code === 0) {
            state.detail=data.data;
            state.pinglunDate=data.data.childs;
        } else {
            notify(data.msg,{type:'error'});
        }
    });

   function addpl(){

            request({
            url:'forum/add',
            method:'post',
            data:{
                username: Session.get("adminName"),
                userid:state.user.id,
                parentid:state.detail.id,
                content:state.formData.content
            }
        }).then((data)=>{
            if (data && data.code === 0) {
               notify("评论成功",{type:"success"})

            info(state.detail.id);
        } else {

        }
    })

    }

    function back(){
        state.detailFlag = false;
        emit('refresh');
    }








</script>

<style scoped>
    @import '@/assets/pinglun.css';
    body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        margin: 0;
        padding: 0;
    }
    .container {
        width: 80%;
        margin: 20px auto;
        background-color: #fff;
        padding: 20px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }
    .header {
        text-align: center;
        margin-bottom: 20px;
    }
    .header h1 {
        font-size: 2em;
        color: #333;
    }
    .header .meta {
        font-size: 0.9em;
        color: #777;
    }
    .content {
        line-height: 1.6;
        color: #444;
    }
    .content img {
        max-width: 100%;
        height: auto;
        display: block;
        margin: 20px auto;
    }
    .footer {
        text-align: center;
        margin-top: 20px;
        padding-top: 10px;
        border-top: 1px solid #ddd;
        color: #777;
        font-size: 0.9em;
    }

</style>
