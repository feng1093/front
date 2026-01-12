<template>
    <div>



        <div class="about-page">



                    <h1 style="text-align: center;">{{ detail.title }}</h1>




            <div style="height: 50px;"></div>

                    <el-card class="box-card">
                        <p v-html="detail.content">
                        </p>
                    </el-card>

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

          const state=reactive({
              detail:{},
              user:{},
              pinglunDate:[],
              detailTable:'news',
              formData:{
                  userid:"",
                  nickname:"",
                  refid:"",
                  content:""
              },
              detailFlag:false
          })

    const {detail,user,pinglunDate,detailTable,formData,detailFlag} = {...toRefs(state)};



                  request({
                    url: `news/info/${id}`,
                    method: "get"
                }).then((data) => {
                    if (data && data.code === 0) {
                    state.detail=data.data;
                } else {
                   notify(data.msg,{type:'error'});
                }
            });



    function back(){
        state.detailFlag = false;
        emit('refresh');
    }








</script>

<style scoped>


</style>
