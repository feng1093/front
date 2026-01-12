
<script setup lang="ts">
import {menu} from '@/utils/menu'
import { toRaw } from "@vue/reactivity";
import { Session } from '@/utils/storage';
import { ref,reactive,toRefs,defineAsyncComponent,onMounted,watch } from "vue";
import {GetUsersToken} from '@/api/auth'
   import {useRoute,useRouter} from 'vue-router'
   import { Key } from '@/stores/auth';
const Register=defineAsyncComponent(()=>import('@/views/register/index.vue'));
const Login=defineAsyncComponent(()=>import('@/views/login/index.vue'));

   const route=useRoute();
   const router = useRouter();
const state=reactive({
  menuList: [],
  role:"",
  user: {} as any,
islogin:''
})
state.role = Session.get('role')
const { menuList,role,user,islogin} = {...toRefs(state)};
const menus = menu.list()
state.menuList = toRaw(menus);
 if(Session.get(Key.isLoingKey)==null){
    state.islogin='0';
}else{
    state.islogin=Session.get(Key.isLoingKey);
}
console.log(state.menuList);

   function menuHandler(name:any) {
      name = '/'+name
      router.push(name)
    }

       if(state.islogin=='1'){
        getutoken();
    }


    async function getutoken(){
  try {
    const {data} = await GetUsersToken();
    state.user=data;
      } catch (error) {

     }

    }
    

const LoginRef=ref();
function dl(){
  LoginRef.value.showlogin();
}
const RegisterRef=ref();
function  register(tableName) {
  RegisterRef.value.open(tableName);
}

    function tc(){
       Session.remove(Key.accessTokenKey);
       Session.remove("tableName");
        Session.remove("role");
        Session.remove("adminName");
        Session.set(Key.isLoingKey,'0');
        state.islogin='0';
       router.push("/")
    }
</script>
<template>

<nav class="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
  <div class="max-w-screen-xl mx-auto px-4 h-20 flex items-center justify-between">
    <div class="flex items-center space-x-8">
      <span class="text-3xl font-bold" style="font-family: 'Serif';">基Spark的旅游景点数据分析系统的设计与实现</span>

      <div class="hidden md:flex items-center space-x-6" v-if="islogin=='1'">
        <a style="margin-right: 24px;cursor:pointer;" @click="menuHandler('home')" class="text-gray-600 hover:text-red-600">首页</a>
        <!-- Logged in nav -->

        <div v-if="islogin=='1'" class="contents">
          <div v-for="item in menuList" :key="item.roleName" class="contents">
            <span v-if="role==item.roleName" class="contents">

                <span v-for="(menu,index1) in item.frontMenu" :key="index1" class="contents">
                    <a style="margin-right: 24px;cursor:pointer;" class="text-gray-600 hover:text-black cursor-pointer" v-for=" (child,sort) in menu.child" :key="sort" @click="menuHandler(child.tableName)">{{ menu.menu}} </a>
               </span>
            </span>
        </div>


                  <a  @click="menuHandler('grzx')" class="text-gray-600 hover:text-black cursor-pointer">个人中心</a>
      </div>

          <!-- Logged out nav -->
        <div  v-if="islogin=='0'" class="contents">

          <div v-for="item in menuList" :key="item.roleName"  class="contents">
            <span v-if="'游客'==item.roleName" class="contents">

                  <a style="margin-right: 24px;cursor:pointer;" class="text-gray-600 hover:text-red-600">首页</a>
                <span   class="contents" v-for="(menu,index1) in item.ykMenu" :key="index1">
                  <a  style="margin-right: 24px;cursor:pointer;" class="text-gray-600 hover:text-black cursor-pointer" v-for=" (child,sort) in menu.child" :key="sort" @click="menuHandler(child.tableName)">{{ menu.menu}} </a>
               </span>

            </span>
          </div>
        </div>
      </div>
    </div>




    <div class="flex items-center space-x-6">
      <div v-if="islogin=='0'" class="flex items-center space-x-6">
          <button   @click="dl()" class="text-gray-600 hover:text-black transition-colors">
            <span>登录</span>
          </button>

                  <button v-if="islogin=='0'" @click="register('yonghu')" class="px-5 py-2 border border-black text-black hover:bg-black hover:text-white transition-colors duration-200 text-sm font-semibold">
            <span>注册用户</span>
          </button>
              </div>

      <div v-if="islogin=='1'" class="flex items-center space-x-4">
          <span class="text-gray-600">你好, {{ user.yonghuzhanghao || user.zhanghao || '' }}</span>
          <button  @click="tc()" class="px-5 py-2 border border-black text-black hover:bg-black hover:text-white transition-colors duration-200 text-sm font-semibold">
            <span>退出</span>
          </button>
      </div>
    </div>
  </div>
</nav>


  <Register ref="RegisterRef" v-if="islogin=='0'"></Register>
  <Login ref="LoginRef" v-if="islogin=='0'"></Login>



</template>

<style scoped>

</style>
