<template>
	<view class="classifyLayout pageBg">
		<!-- #ifndef MP-TOUTIAO -->
		<custom-nav-bar title="分类"></custom-nav-bar>
		<!-- #endif -->
		
		<view class="banner">
			<image src="/common/images/classify1.jpg" mode="aspectFill"></image>
			<view class="text">
				<view class="title">精选壁纸</view>
				<view class="desc">发现属于你的壁纸</view>
			</view>
		</view>
		
		<view class="search">
			<navigator url="/pages/search/search" class="like">
				<uni-icons type="search" size="18"></uni-icons>
				<text>搜索壁纸</text>
			</navigator>
		</view>
		
		<view class="list">
			<common-title>
				<template #name>热门分类</template>
			</common-title>
			
			<view class="content">
				<view class="item" v-for="item in classifyList" :key="item._id" 
				@click="goClassList(item)">
					<image :src="item.smallPicurl" mode="aspectFill"></image>
					<view class="desc">{{item.name}}</view>
				</view>
			</view>
			
		</view>
		
		<view class="footer">
			<text>更多精彩内容，敬请期待！</text>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import {onShareAppMessage,onShareTimeline} from "@dcloudio/uni-app"
import {apiGetClassify} from "@/api/apis.js"

const classifyList = ref([]);

const getClassify = async ()=>{
	let res =await apiGetClassify();
	classifyList.value = res.data
}

const goClassList = (item)=>{
	uni.navigateTo({
		url:"/pages/classlist/classlist?id="+item._id+"&name="+item.name
	})
}

onShareAppMessage((e)=>{
	return {
		title:"咸虾米壁纸，好看的手机壁纸",
		path:"/pages/classify/classify"
	}
})

onShareTimeline(()=>{
	return {
		title:"咸虾米壁纸，好看的手机壁纸"
	}
})

getClassify();
</script>

<style lang="scss" scoped>
.classifyLayout{
	.banner{
		width: 750rpx;
		height: 380rpx;
		position: relative;
		image{
			width: 100%;
			height: 100%;
		}
		.text{
			position: absolute;
			bottom: 60rpx;
			left: 60rpx;
			.title{
				font-size: 56rpx;
				font-weight: 700;
				color:#fff;
				text-shadow: 0 2rpx 4rpx rgba(0,0,0,0.3);
			}
			.desc{
				font-size: 28rpx;
				color:rgba(255,255,255,0.9);
				margin-top: 10rpx;
			}
		}
	}
	
	.search{
		width: 690rpx;
		height: 80rpx;
		line-height: 80rpx;
		background: #f9f9f9;
		margin: -40rpx auto 0;
		border-radius: 80rpx;
		text-align: center;
		position: relative;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: center;
		.like{
			display: flex;
			align-items: center;
			color:#999;
			font-size: 30rpx;
			:deep(){
				.uni-icons{
					margin-right: 10rpx;
				}
			}
		}
	}
	
	.list{
		padding:50rpx 0;
		.content{
			padding:0 30rpx;
			display: grid;
			gap:30rpx;
			grid-template-columns: repeat(2,1fr);
			.item{
				background: #fff;
				border-radius: 10rpx;
				overflow: hidden;
				image{
					width: 100%;
					height: 300rpx;
				}
				.desc{
					height: 80rpx;
					line-height: 80rpx;
					text-align: center;
					font-size: 30rpx;
					color:#333;
				}
			}
		}
	}
	
	.footer{
		padding:60rpx 0;
		text-align: center;
		text{
			font-size: 26rpx;
			color:#ccc;
		}
	}
}
</style>