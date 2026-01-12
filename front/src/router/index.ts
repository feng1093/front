
import { createRouter, createWebHistory,createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router';
import { Session } from '@/utils/storage';
import { Key } from '@/stores/auth';

export const dynamicRoutes: RouteRecordRaw[] = [
    {
        path: "/",
        name: "layout", // layout 的 children 数组为用户菜单页面的集合
        redirect: "/home",
        component: () => import('@/layout/index.vue'),
        children: [
            {
                path: "/home",
                name: "home",
                meta: {
                    hideInMenu: false, // 该菜单是否隐藏；true 为隐藏
                    title: "首页",
                    cache: true, // 为true，则缓存菜单
                    icon: "&#xe611;", // 图标
                },
                component: () => import("@/layout/main.vue"),
            },
            {
                path: "/grzx",
                name: "grzx",
                meta: {
                    title: "个人信息",
                    icon: "&#xe7fc;", // 图标
                },
                redirect:'/grzx',
                children: [
                    {
                        path: "/grzx",
                        name: "grzx",
                        meta: {
                            title: "个人信息",
                            icon: "&#xe90f;", // 图标
                        },
                        component: () => import("@/views/grzx/index.vue"),
                    },

                ],
            },
 
            {
                path: "/forum",
                name: "forum",
                meta: {
                    title: "我爱分享管理",
                    icon: "&#xe7fc;", // 图标
                },
                redirect:'/forum',
                children: [
                    {
                        path: "/forum",
                        name: "forum",
                        meta: {
                            title: "我爱分享管理",
                            icon: "&#xe90f;", // 图标
                        },
                        component: () => import("@/views/forum/index.vue"),
                    },
                    {
                        path: "/forumdetail/:id",
                        name: "forumdetail",
                        meta: {
                            title: "详情",
                            icon: "&#xe90f;", // 图标
                        },
                        component: () => import("@/views/forum/detail.vue"),
                    },

                ],
            },


                                                {
                        path: "/news",
                        name: "news",
                        meta: {
                            title: "系统公告",
                            icon: "&#xe7fc;", // 图标
                        },
                        redirect:'/news',
                        children: [
                            {
                                path: "/news",
                                name: "news",
                                meta: {
                                    title: "系统公告",
                                    icon: "&#xe90f;", // 图标
                                },
                                component: () => import("@/views/news/index.vue"),
                            },
                            {
                                path: "/newsdetail/:id",
                                name: "newsdetail",
                                meta: {
                                    title: "系统公告详情",
                                    icon: "&#xe90f;", // 图标
                                },
                                component: () => import("@/views/news/detail.vue"),
                            },

                        ],
                    },

                
                                                {
                        path: "/wodeshouzangguanli",
                        name: "wodeshouzangguanli",
                        meta: {
                            title: "我的收藏",
                            icon: "&#xe7fc;", // 图标
                        },
                        redirect:'/wodeshouzangguanli',
                        children: [
                            {
                                path: "/wodeshouzangguanli",
                                name: "wodeshouzangguanli",
                                meta: {
                                    title: "我的收藏",
                                    icon: "&#xe90f;", // 图标
                                },
                                component: () => import("@/views/storeup/index.vue"),
                            },

                        ],
                    },

                            
                    
                        {
                            path: "/jingdian",
                            name: "jingdian",
                            meta: {
                                title: "景点",
                                icon: "&#xe7fc;", // 图标
                            },
                            redirect:'/jingdian',
                            children: [
                                {
                                    path: "/jingdian",
                                    name: "jingdian",
                                    meta: {
                                        title: "景点",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/jingdian/index.vue"),
                                },
                                {
                                    path: "/jingdiandetail/:id",
                                    name: "jingdiandetail",
                                    meta: {
                                        title: "景点",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/jingdian/detail.vue"),
                                },
                                {
                                    path: "/jingdianlist",
                                    name: "jingdianlist",
                                    meta: {
                                        title: "景点",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/jingdian/list.vue"),
                                },

                            ],
                        },
                                    
                                                {
                        path: "/discussjingdian",
                        name: "/discussjingdian",
                        meta: {
                            title: "景点评论",
                            icon: "&#xe7fc;", // 图标
                        },
                        redirect:'/discussjingdian',
                        children: [
                            {
                                path: "/discussjingdian",
                                name: "discussjingdian",
                                meta: {
                                    title: "景点评论",
                                    icon: "&#xe90f;", // 图标
                                },
                                component: () => import("@/views/discussjingdian/index.vue"),
                            },

                        ],
                    },

                
                            
                    
                        {
                            path: "/fenlei",
                            name: "fenlei",
                            meta: {
                                title: "分类",
                                icon: "&#xe7fc;", // 图标
                            },
                            redirect:'/fenlei',
                            children: [
                                {
                                    path: "/fenlei",
                                    name: "fenlei",
                                    meta: {
                                        title: "分类",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/fenlei/index.vue"),
                                },
                                {
                                    path: "/fenleidetail/:id",
                                    name: "fenleidetail",
                                    meta: {
                                        title: "分类",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/fenlei/detail.vue"),
                                },
                                {
                                    path: "/fenleilist",
                                    name: "fenleilist",
                                    meta: {
                                        title: "分类",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/fenlei/list.vue"),
                                },

                            ],
                        },
                                    
                            
                    
                        {
                            path: "/yuyuejilu",
                            name: "yuyuejilu",
                            meta: {
                                title: "预约记录",
                                icon: "&#xe7fc;", // 图标
                            },
                            redirect:'/yuyuejilu',
                            children: [
                                {
                                    path: "/yuyuejilu",
                                    name: "yuyuejilu",
                                    meta: {
                                        title: "预约记录",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/yuyuejilu/index.vue"),
                                },
                                {
                                    path: "/yuyuejiludetail/:id",
                                    name: "yuyuejiludetail",
                                    meta: {
                                        title: "预约记录",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/yuyuejilu/detail.vue"),
                                },
                                {
                                    path: "/yuyuejilulist",
                                    name: "yuyuejilulist",
                                    meta: {
                                        title: "预约记录",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/yuyuejilu/list.vue"),
                                },

                            ],
                        },
                                    
                            
                    
                        {
                            path: "/yonghu",
                            name: "yonghu",
                            meta: {
                                title: "用户",
                                icon: "&#xe7fc;", // 图标
                            },
                            redirect:'/yonghu',
                            children: [
                                {
                                    path: "/yonghu",
                                    name: "yonghu",
                                    meta: {
                                        title: "用户",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/yonghu/index.vue"),
                                },
                                {
                                    path: "/yonghudetail/:id",
                                    name: "yonghudetail",
                                    meta: {
                                        title: "用户",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/yonghu/detail.vue"),
                                },
                                {
                                    path: "/yonghulist",
                                    name: "yonghulist",
                                    meta: {
                                        title: "用户",
                                        icon: "&#xe90f;", // 图标
                                    },
                                    component: () => import("@/views/yonghu/list.vue"),
                                },

                            ],
                        },
                                    
                        {
                path: "/config",
                name: "config",
                meta: {
                    title: "系统管理",
                    icon: "&#xe7fc;", // 图标
                },
                redirect:'/config',
                children: [
                    {
                        path: "/config",
                        name: "config",
                        meta: {
                            title: "轮播图列表",
                            icon: "&#xe90f;", // 图标
                        },
                        component: () => import("@/views/config/index.vue"),
                    },

                ],
            },



            {
                path: '/401',
                name: 'NoPermission',
                component: () => import('@/views/error/401.vue'),
                meta: {
                    title: '401页面',
                    icon: 'ele-Warning',
                    cache: true,
                    hidden: false,
                }
            },
            {
                path: '/:path(.*)*', //  404匹配不存在的路由
                name: 'NotFound',
                component: () => import('@/views/error/404.vue'),
                meta: {
                    title: '未找到此页面',
                    cache: true,
                    hidden: true,
                }
            },

        ],
    },
    {
        path:'/login',
        name:'Login',
        component:()=>import('@/views/login/index.vue')
    }

]

const router = createRouter({
    // 参数获取的是 vite.config.ts 中base 属性值
    history: createWebHashHistory(),
    routes: dynamicRoutes,
});


router.beforeEach((to,from)=>{
    // const token = localStorage.getItem('token');
    //用户未登录，且跳转的目标路由不是登陆页面：则跳转登录页面/login


    // const token=Session.get(Key.accessTokenKey);
    // console.log(token);
    // if(!token && (to.path !=='/login')){
    //     //通过return返回一个跳转的路由对象，重定向到指定路由
    //     //  return router.push({path:'/login'});
    //     //  return {path:'/login'}


    //     return {path:'/login'}


    // }
    //已登录,正常进入目标路由
    return true;


})

// 路由后置守卫

export default router
