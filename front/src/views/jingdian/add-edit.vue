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
                                                                            mingzi: false,
                                                tupian: false,
                                                fenleimingcheng: false,
                                                jieshao: false,
                                                xiangqing: false,
                                                dizhi: false,
                                                kaifangshijian: false,
                                                pingfen: false,
                                                jianyiyouwanshijian: false,
                                                jianyijijie: false,
                                                menpiao: false,
                                                xiaotieshi: false,
                               },
        formData:{} as any,

                                                                                                                        fenleimingchengOptions: [],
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
                                                                                                                    , fenleimingchengOptions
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
                                                                                                                                    if (o == 'mingzi') {
                            state.formData.mingzi = obj[o];
                            state.roisfalg.mingzi = true;
                            continue;
                        }
                                                                                if (o == 'tupian') {
                            state.formData.tupian = obj[o];
                            state.roisfalg.tupian = true;
                            continue;
                        }
                                                                                if (o == 'fenleimingcheng') {
                            state.formData.fenleimingcheng = obj[o];
                            state.roisfalg.fenleimingcheng = true;
                            continue;
                        }
                                                                                if (o == 'jieshao') {
                            state.formData.jieshao = obj[o];
                            state.roisfalg.jieshao = true;
                            continue;
                        }
                                                                                if (o == 'xiangqing') {
                            state.formData.xiangqing = obj[o];
                            state.roisfalg.xiangqing = true;
                            continue;
                        }
                                                                                if (o == 'dizhi') {
                            state.formData.dizhi = obj[o];
                            state.roisfalg.dizhi = true;
                            continue;
                        }
                                                                                if (o == 'kaifangshijian') {
                            state.formData.kaifangshijian = obj[o];
                            state.roisfalg.kaifangshijian = true;
                            continue;
                        }
                                                                                if (o == 'pingfen') {
                            state.formData.pingfen = obj[o];
                            state.roisfalg.pingfen = true;
                            continue;
                        }
                                                                                if (o == 'jianyiyouwanshijian') {
                            state.formData.jianyiyouwanshijian = obj[o];
                            state.roisfalg.jianyiyouwanshijian = true;
                            continue;
                        }
                                                                                if (o == 'jianyijijie') {
                            state.formData.jianyijijie = obj[o];
                            state.roisfalg.jianyijijie = true;
                            continue;
                        }
                                                                                if (o == 'menpiao') {
                            state.formData.menpiao = obj[o];
                            state.roisfalg.menpiao = true;
                            continue;
                        }
                                                                                if (o == 'xiaotieshi') {
                            state.formData.xiaotieshi = obj[o];
                            state.roisfalg.xiaotieshi = true;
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
                url:`jingdian/${!state.formData.id ? "save" : "update"}`,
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


                    


                    


                    


                                async function handleUploadImg(options: any){
                // console.log('handleUploadImg', options);
                try {
                    loadding.value = true;
                    const form = new FormData();
                    form.append('file', options.file);
                    form.append('data', JSON.stringify({sourceType: 'goods_img'}));
                    // 开始上传
                    const data = await uploadImg(form);

                    // 上传成功 , 将上传成功的图片地址赋值回显出来
                    const name=base.get().url;
                    formData.value.tupian = name+'upload/'+ data.file;
                } catch(e) {

                } finally {
                    loadding.value = false;
                }
            }
            


                                                        
                    request({
                        url: `option/fenlei/fenleimingcheng`,
                        method: "get"
                    }).then((data) => {
                        if (data && data.code === 0) {
                        state.fenleimingchengOptions = data.data;
                    } else {
                        notify(data.msg,{type:'error'});
                    }
                    });
                                                        
            


                    


                    


                    


                    


                    


                    


                    


                    


                    


        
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
                                                                                                            
                        <el-form-item label="名字" prop="mingzi" :rules="{required: true, message: '名字为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.mingzi" maxlength="30" clearable show-word-limit placeholder="请输入名字" :readonly="roisfalg.mingzi"/>
                        </el-form-item>
                                                                                                                        

                                                                                <el-form-item label="图片" prop="tupian" :rules="{required: true, message: '为必填项', trigger: 'blur'}">

                            <el-upload
                                    class="avatar-uploader"
                                    accept="image/png,image/jpg,image/jpeg"
                                    action="#"
                                    :show-file-list="false"
                                    :http-request="handleUploadImg"
                            >
                                <img style="width: 100px;height: 100px;" v-if="formData.tupian" :src="formData.tupian" class="avatar" />
                                <el-icon v-else class="avatar-uploader-icon"><ele-Plus /></el-icon>

                            </el-upload>
                        </el-form-item>


                                                                                <el-form-item label="分类名称" prop="fenleimingcheng" :rules="{required: true, message: '分类名称为必选项！', trigger: 'blur'}">
                            <el-select
                                    v-model="formData.fenleimingcheng"
                                    clearable
                                    placeholder="请选择分类名称"
                                    style="width: 240px"
                            >
                                <el-option
                                        v-for="(item,index) in fenleimingchengOptions"
                                        v-bind:key="index"
                                        :label="item"
                                        :value="item"
                                />
                            </el-select>
                        </el-form-item>

                                                                                <el-form-item label="介绍" prop="jieshao">
                            <el-input v-model="formData.jieshao" maxlength="100" clearable show-word-limit type="textarea" />
                        </el-form-item>


                                                                                <el-form-item label="详情" prop="xiangqing">

                            <Editor v-model="formData.xiangqing"/>

                        </el-form-item>

                                                                                <el-form-item label="地址" prop="dizhi">
                            <el-input v-model="formData.dizhi" maxlength="100" clearable show-word-limit type="textarea" />
                        </el-form-item>


                                                                                <el-form-item label="开放时间" prop="kaifangshijian">
                            <el-input v-model="formData.kaifangshijian" maxlength="100" clearable show-word-limit type="textarea" />
                        </el-form-item>


                                                        
                        <el-form-item label="评分" prop="pingfen" :rules="{required: true, message: '评分为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.pingfen" maxlength="30" clearable show-word-limit placeholder="请输入评分" :readonly="roisfalg.pingfen"/>
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item label="建议游玩时间" prop="jianyiyouwanshijian" :rules="{required: true, message: '建议游玩时间为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.jianyiyouwanshijian" maxlength="30" clearable show-word-limit placeholder="请输入建议游玩时间" :readonly="roisfalg.jianyiyouwanshijian"/>
                        </el-form-item>
                                                                                                                        

                                                                                <el-form-item label="建议季节" prop="jianyijijie">
                            <el-input v-model="formData.jianyijijie" maxlength="100" clearable show-word-limit type="textarea" />
                        </el-form-item>


                                                                                <el-form-item label="门票" prop="menpiao">
                            <el-input v-model="formData.menpiao" maxlength="100" clearable show-word-limit type="textarea" />
                        </el-form-item>


                                                                                <el-form-item label="小贴士" prop="xiaotieshi">

                            <Editor v-model="formData.xiaotieshi"/>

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
