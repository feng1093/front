<script setup lang="ts">
    import { defineAsyncComponent,reactive,ref,toRefs } from 'vue';
    import base from "@/utils/base";
    import { uploadImg } from '@/api/common/media';
    import request from "@/utils/request";
    import {notify} from '@/utils/element'
    import { Session } from '@/utils/storage';
    const Editor=defineAsyncComponent(()=>import('@/components/editor/index.vue'));
                                                                                                                                    const formRef=ref();
    const state=reactive({
        loadding:false,//加载框
        visible:false,//隐藏显示
        roisfalg:{
                                                                            mingcheng: false,
                                                yuyueshijian: false,
                                                shijianduan: false,
                                                userid: false,
                               },
        formData:{} as any,

                                                                                                                        shijianduanOptions: [],
                                                                                                                                                                                title:'新增',
        type:'add',
        id:''
    })
    const initData={

    }
    const {
        loadding,
        visible,
        formData,
        title,
        type,
        id,
        roisfalg
                                                                                                                    , shijianduanOptions
                                                                                                                                                                            } = {...toRefs(state)};


    function open(title:string,id:any,type:string,formData?:any)
    {

        state.title = title;
        state.type = type;
        state.id = id;
        state.formData = {...formData,...initData }
        ;
        state.visible = true;
        if (state.type == 'cross') {
            var obj = Session.get('crossObj');
            for (var o in obj) {
                                                                                                                                    if (o == 'mingcheng') {
                            state.formData.mingcheng = obj[o];
                            state.roisfalg.mingcheng = true;
                            continue;
                        }
                                                                                if (o == 'yuyueshijian') {
                            state.formData.yuyueshijian = obj[o];
                            state.roisfalg.yuyueshijian = true;
                            continue;
                        }
                                                                                if (o == 'shijianduan') {
                            state.formData.shijianduan = obj[o];
                            state.roisfalg.shijianduan = true;
                            continue;
                        }
                                                                                if (o == 'userid') {
                            state.formData.userid = obj[o];
                            state.roisfalg.userid = true;
                            continue;
                        }
                                                }


        }
    }

    const emit = defineEmits(['refresh']);

    const close=()=>{
        state.visible=false;
    }

    function submitForm(){
        formRef.value?.validate((valid:boolean)=>{

            if(!valid) return;
            state.loadding=true;
            request({
                url:`yuyuejilu/${!state.formData.id ? "save" : "update"}`,
                method:'post',
                data:state.formData
            }).then(({data})=>{
                notify("操作成功",{type:'success'});
            state.loadding=false;
            close();
            emit("refresh");
        })



        })

    }

    defineExpose({
        open
    })


                    


                    


                    


                    


                                                                                                state.shijianduanOptions='上午!下午'.split('!')
                                    
            


                    


        
</script>

<template>
    <el-dialog :title="`${title}`" v-model="visible"
               center draggable :before-close="close" width="1000px"
               :close-on-click-modal="false" destroy-on-close>
        <div v-loading="loadding">
            <el-form ref="formRef" :model="formData"
                     label-width="85px" label-right="right"
                     label-suffix=":" status-icon
            >
                                                                                                            
                        <el-form-item label="名称" prop="mingcheng" :rules="{required: true, message: '名称为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.mingcheng" maxlength="30" clearable show-word-limit placeholder="请输入名称" :readonly="roisfalg.mingcheng"/>
                        </el-form-item>
                                                                                                                        

                                                                                <el-form-item label="预约时间" prop="yuyueshijian"  :rules="{required: true, message: '预约时间为必填项', trigger: 'blur'}">

                            <el-date-picker
                                    v-model="formData.yuyueshijian"
                                    type="date"
                                    format="YYYY/MM/DD"
                                    value-format="YYYY-MM-DD"
                                    placeholder="预约时间"
                            />


                        </el-form-item>
                                                                                <el-form-item label="时间段" prop="shijianduan" :rules="{required: true, message: '时间段为必选项！', trigger: 'blur'}">
                            <el-select
                                    v-model="formData.shijianduan"
                                    clearable
                                    placeholder="请选择时间段"
                                    style="width: 240px"
                            >
                                <el-option
                                        v-for="(item,index) in shijianduanOptions"
                                        v-bind:key="index"
                                        :label="item"
                                        :value="item"
                                />
                            </el-select>
                        </el-form-item>

                                                                        


                
            </el-form>
            <el-row justify="center" class="mt10">
                <el-button @click="close">取 消</el-button>
                <el-button @click="submitForm" type="primary">保 存</el-button>
            </el-row>
        </div>
    </el-dialog>

            
            
            
            
            
            
    

</template>

<style lang="scss" scoped>


                                                                                                                                    .avatar-uploader{
        border:1px solid #e4e6e9
    }

    .avatar-uploader .el-upload {
        border: 1px dashed var(--el-border-color);
        border-radius: 6px;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: var(--el-transition-duration-fast);
    }

    .avatar-uploader .el-upload:hover {
        border-color: var(--el-color-primary);
    }

    .el-icon.avatar-uploader-icon {
        font-size: 28px;
        color: #8c939d;
        width: 178px;
        height: 178px;
        text-align: center;
    }
</style>
