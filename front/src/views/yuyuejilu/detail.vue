<template>

    <div>



        <div class="about-page">
            <el-row>
                <el-col :span="12">
                    <el-card>
                                                                                                                                                                                                                                                                                                                                                                    </el-card>
                </el-col>
                <el-col :span="12">
                    <el-row>
                                                                                                                                                            
                                <el-col :span="24">
                                    <el-card>名称:{{ detail.mingcheng }}</el-card>
                                </el-col>
                                                                                
                                <el-col :span="24">
                                    <el-card>预约时间:{{ detail.yuyueshijian }}</el-card>
                                </el-col>
                                                                                
                                <el-col :span="24">
                                    <el-card>时间段:{{ detail.shijianduan }}</el-card>
                                </el-col>
                                                                                                                                <el-col :span="24">
                            <el-card>

                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        

                                                                
                                                            </el-card>

                        </el-col>
                    </el-row>


                </el-col>
            </el-row>

            <div style="height: 50px;"></div>
                            
                            
                            
                            
                            
                            
            
                                                                                                                                                                                    

        </div>







        
        

        
             
                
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
    request({
        url: `yuyuejilu/info/${id}`,
        method: "get"
    }).then((data) => {
        if (data && data.code === 0) {
        state.detail=data.data;
                    } else {
        notify(data.msg,{type:'error'});
    }
    });

            const state=reactive({
                detail:{},
        user:{},
        pinglunDate:[],
                        detailTable:'yuyuejilu',
        formData:{
            userid:"",
            nickname:"",
            refid:"",
            content:""
        },
        detailFlag:false,
    })


    const {detail,user,pinglunDate,detailFlag,
                        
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
            }
    function info(id) {
        request({
            url: `yuyuejilu/info/${id}`,
            method: "get"
        }).then((data) => {
            if (data && data.code === 0) {
            state.detail=data.data;
        } else {
            notify(data.msg,{type:'error'});
        }
    });
    }





        
        

        
        


        



</script>

<style scoped>

        

                
        
</style>
