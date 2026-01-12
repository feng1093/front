<script setup lang='ts'>
    import { defineAsyncComponent,reactive,ref,toRefs,nextTick,onMounted } from 'vue';
    import { toRaw } from "@vue/reactivity";
    import { Key } from '@/stores/auth';
    import { Session } from '@/utils/storage';
    import request from "@/utils/request";
    import {notify} from '@/utils/element';
    import { isAuth } from '@/utils/utils'
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay as SwiperAutoplay, Pagination as SwiperPagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

    // const indexlunbo=defineAsyncComponent(()=>import('@/layout/indexlunbo.vue'));
    // const indexwz=defineAsyncComponent(()=>import('@/layout/indexwz.vue'));
    // const indexleibiao=defineAsyncComponent(()=>import('@/layout/indexliebiao.vue'));

 const selectedCategory = ref('');
    const state=reactive({
               tableList:[],
               fenleiList:[],
               jingdianList:[],
               gonglvList:[],
               newsList:[],
                        jingdianrecommendList: [],
                username:'',
        user:{}
    })

    const {
     tableList  ,
           fenleiList  ,
           jingdianList,
           gonglvList,
           newsList,
                        jingdianrecommendList,
                username,
        user

    } = {...toRefs(state)};


  async function getpagelist(){
      try {
     
        request({
          url:'config/list',
          method:'get'
        }).then((data)=>{
          state.tableList.length=0;
          state.tableList=data.data.list;
        })
        nextTick(()=>{})
      } catch (error) {

      }finally{
  
      }
    }

    async function getfenleilist(){
      try {
     
        request({
          url:'fenlei/list',
          method:'get'
        }).then((data)=>{
          state.fenleiList.length=0;
          state.fenleiList=data.data.list;
        })
        nextTick(()=>{})
      } catch (error) {

      }finally{
  
      }
    }


    async function getjingdianlist(){
      try {
      const params={}

        if (selectedCategory.value != '' && selectedCategory.value != undefined) {
          params['fenleimingcheng'] = '%' + selectedCategory.value + '%'
        }

        request({
          url:'jingdian/list',
          method:'get',
          params
        }).then((data)=>{
          state.jingdianList.length=0;
          state.jingdianList=data.data.list;
        })
        nextTick(()=>{})
      } catch (error) {

      }finally{
  
      }
    }

     async function getgonglvlist(){
      try {
     
        request({
          url:'jingdian/list',
          method:'get'
        }).then((data)=>{
          state.gonglvList.length=0;
          state.gonglvList=data.data.list;
        })
        nextTick(()=>{})
      } catch (error) {

      }finally{
  
      }
    }

    async function getnewslist(){
      try {
     
        request({
          url:'news/list',
          method:'get'
        }).then((data)=>{
          state.newsList.length=0;
          state.newsList=data.data.list;
        })
        nextTick(()=>{})
      } catch (error) {

      }finally{
  
      }
    }


    const chaxun=(mingcheng:string)=>{
      selectedCategory.value=mingcheng;
      getjingdianlist();
    }

    onMounted(()=>{
      getpagelist();
      getfenleilist();
      getjingdianlist();
      getgonglvlist();
      getnewslist();
    })



   
    state.username=Session.get("adminName");
    if(state.username){
        let sessionTable = Session.get("tableName")
        request({
            url: sessionTable + '/session',
            method: "get"
        }).then((data) => {
            if (data && data.code === 0) {
            state.user = data.data;

                            request({
                    url:'jingdian/recommendList',
                    method:'POST',
                    params:{
                        num: 6,
                        userId:data.data.id,
                    }
                }).then((data)=>{
                    state.jingdianrecommendList=data.data;
            })

            

        } else {
            notify(data.msg,{type:'error'});
        }
    });



    }



const advantages = ref([
  { icon: 'https://res.klook.com/image/upload/fl_lossy.progressive,q_85/c_fill,w_112,h_112/v1663655841/ued/platform/Discover_the_possibilities.webp', title: '发掘玩乐灵感', desc: '玩乐体验，带你发现更好玩的世界' },
  { icon: 'https://res.klook.com/image/upload/fl_lossy.progressive,q_85/c_fill,w_112,h_112/v1663655837/ued/platform/Enjoy_deals_delights.webp', title: '畅享超值优惠', desc: '全网超低价，开心囤货不吃亏' },
  { icon: 'https://res.klook.com/image/upload/fl_lossy.progressive,q_85/c_fill,w_112,h_112/v1663655837/ued/platform/Exploring_made_easy.webp', title: '预订简单快捷', desc: '热门活动免排队、快速出票' },
  { icon: 'https://res.klook.com/image/upload/fl_lossy.progressive,q_85/c_fill,w_112,h_112/v1663655837/ued/platform/Travel_you_can_trust.webp', title: '旅行口碑保证', desc: '真实活动评价，专业客服团队' },
]);

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.animated-section').forEach(section => {
    observer.observe(section);
  });
});

</script>

<template>

<div class="bg-white text-gray-800">
  <main class="max-w-screen-xl mx-auto">
    <!-- Hero Section -->
    <section class="relative h-[550px] flex items-center">
      <!-- Left side content -->
      <div class="w-1/2 pl-10 z-10">
        <div class="text-xs uppercase tracking-widest text-gray-500 mb-2">旅游指南</div>
        <h1 class="text-7xl font-bold" style="font-family: 'Serif';">挪威</h1>
        <p class="mt-4 max-w-md text-gray-600">
          罗弗敦是挪威的一个群岛，以其壮观的风景而闻名，山峰像獠牙一样从天而降。
        </p>
        <div class="mt-8 flex space-x-4">
          <div class="text-gray-500">
            <div class="text-xs uppercase tracking-widest">面积</div>
            <div class="text-lg font-semibold text-black">1,227 KM²</div>
          </div>
          <div class="text-gray-500">
            <div class="text-xs uppercase tracking-widest">人口</div>
            <div class="text-lg font-semibold text-black">24,500</div>
          </div>
        </div>
        <div class="mt-10 flex space-x-2">
          <button class="bg-blue-600 text-white px-8 py-4 flex items-center justify-between w-48 hover:bg-blue-700 transition-colors">
            <span>查找酒店</span>
            <i class="fas fa-arrow-right"></i>
          </button>
          <button class="bg-gray-100 text-gray-800 px-8 py-4 flex items-center justify-between w-48 hover:bg-gray-200 transition-colors">
            <span>查找航班</span>
          </button>
        </div>
      </div>


        <!-- Right side image -->
      <div class="absolute right-0 top-0 h-full w-1/2">
        <Swiper
            :modules="[SwiperAutoplay, SwiperPagination, Navigation]"
            :slides-per-view="1"
            :loop="true"
            :autoplay="{ delay: 4000, disableOnInteraction: false }"
            class="h-full"
        >
          <SwiperSlide v-for="slide in tableList" :key="slide.id">
            <img :src="slide.value" :alt="slide.name" class="w-full h-full object-cover" />
          </SwiperSlide>
        </Swiper>
      </div>

      <!-- Social Links -->
      <div class="absolute bottom-10 left-10 flex space-x-6 text-sm">
        <a href="#" class="hover:text-black">Facebook</a>
        <a href="#" class="hover:text-black">Instagram</a>
      </div>

        <!-- Vertical Nav -->
       <div class="absolute right-10 top-1/2 transform -translate-y-1/2 flex flex-col items-center space-y-8 z-10">
           <span class="text-gray-400 text-sm transform -rotate-90">Contact</span>
           <div class="w-px h-16 bg-gray-300"></div>
           <span class="text-gray-400 text-sm transform -rotate-90">Menu</span>
       </div>

        <!-- Scroll indicators -->
      <div class="absolute right-10 bottom-10 flex flex-col items-center space-y-4 z-10">
        <button class="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-black">
           <i class="fas fa-chevron-up"></i>
        </button>
        <button class="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-black">
           <i class="fas fa-chevron-down"></i>
        </button>
      </div>
    </section>

        <!-- Categories Section -->
    <section class="py-20 px-10">
        <h2 class="text-center text-3xl font-bold mb-12" style="font-family: 'Serif';">探索热门目的地</h2>
        <div class="flex justify-center space-x-8">
          <button
          @click="chaxun('')"
          :class="['px-6 py-2 rounded-full text-sm font-semibold transition-colors', selectedCategory === '' ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200']">
          查看更多
          </button>
          <button 
            v-for="category in fenleiList" 
            :key="category.id"
            :class="['px-6 py-2 rounded-full text-sm font-semibold transition-colors', selectedCategory === category.fenleimingcheng ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200']"
            @click="chaxun(category.fenleimingcheng)"
          >
            {{ category.fenleimingcheng }}
          </button>
        </div>
</section>

    <!-- Destinations Grid -->
    <section class="px-10 pb-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="activity in jingdianList" :key="activity.id" class="group">
            <router-link :to="`/jingdiandetail/`+activity.id">
              <div class="overflow-hidden rounded-lg">
                <img :src="activity.tupian" :alt="activity.mingcheng" class="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"/>
              </div>
              <div class="mt-4">
                <h3 class="text-lg font-semibold">{{ activity.mingcheng }}</h3>
                <p class="text-sm text-gray-500">{{ activity.fenleimingcheng }}</p>
              </div>
            </router-link>
          </div>
        </div>
      </section>


<!-- Guides Section -->
      <section class="bg-gray-50 py-20 px-10">
        <h2 class="text-center text-3xl font-bold mb-12" style="font-family: 'Serif';">旅行攻略</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="theme in newsList" :key="theme.id" :class="group">
              <router-link :to="`/newsdetail/`+theme.id">
                  <div class="relative inline-block">
                    <img :src="theme.picture" :alt="theme.title" class="w-48 h-64 object-cover rounded-lg shadow-lg"/>
                  </div>
                <p class="mt-4 font-semibold">{{ theme.introduction }}</p>
              </router-link>
          </div>
        </div>
      </section>

   
      <section class="py-20 px-10">
      <h2 class="text-center text-3xl font-bold mb-12" style="font-family: 'Serif';">最新资讯</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="dest in gonglvList" :key="dest.id" class="group">
             <router-link :to="`/gonglvedetail/`+dest.id" class="shadow">
                <div class="overflow-hidden rounded-lg">
                  <img :src="dest.tupian" :alt="dest.mingcheng" />
                </div>
                <div class="p-6 bg-white shadow-md rounded-b-lg">
                  <h3 class="text-xl font-semibold mb-2">{{ dest.mingcheng }}</h3>
                  <p class="text-gray-600">{{ dest.miaoshu }}</p>
                <span class="font-semibold text-blue-600 hover:text-blue-800">查看详情</span>
                </div>
              </router-link>
          </div>
        </div>
      </section>



<!-- Personalized Recommendations -->

<section  class="bg-gray-50 py-20 px-10">
    <h2 class="text-center text-3xl font-bold mb-12" style="font-family: 'Serif';">景点推荐</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="movie in jingdianrecommendList" :key="movie.id" class="bg-white rounded-lg shadow-lg overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-2 group">
          <router-link :to="`/jingdiandetail/`+movie.id">
        
            <div class="relative">
                <span v-for="(value, key, ind) in movie" :key="ind">
                <img v-if="ind==3" :src="value"  alt="" class="w-full h-64 object-cover">
                </span>
            </div>
            <div class="p-6">
                <span  v-for="(value, key, ind) in movie" :key="ind">
                  <h3 v-if="ind==2" class="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{{ value }}</h3>
                </span>
            </div>

          </router-link>
      </div>
    </div>

</section>
  
    </main>
  </div>
</template>

<style  scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');
 
</style>
