<template>
	<view class="userLayout pagegb" v-if="Userinfo">
		<view :style="{ height: getNavBarHeight() + 'px' }"></view>
		<!-- 个人信息 -->
		<view class="userInfo">
			<view class="avatar">
				<image src="/static/images/xxmLogo.png" mode="aspectFill"></image>
			</view>
			<view class="ip">{{ Userinfo.IP }}</view>
			<view class="address">来自：{{ Userinfo.address.city }}
			</view>
		</view>
		<!-- 部分信息 -->
		<view class="section">
			<!-- 1 -->
			<navigator url="/pages/classlist/classlist?name=我的下载&type=download" class="list">
				<view class="row">
					<view class="left">
						<uni-icons type="download-filled" size="20" color="#28b389"></uni-icons>
						<view class="text">我的下载</view>
					</view>
					<view class="right">
						<view class="text">{{ Userinfo.downloadSize }}</view>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</view>
			</navigator>
			<!-- 2 -->
			<navigator url="/pages/classlist/classlist?name=我的评分&type=score" class="list">
				<view class="row">
					<view class="left">
						<uni-icons type="star-filled" size="20" color="#28b389"></uni-icons>
						<view class="text">我的评分</view>
					</view>
					<view class="right">
						<view class="text">{{ Userinfo.scoreSize }}</view>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</view>
			</navigator>
			<!-- 3 -->
			<view class="list">
				<view class="row">
					<view class="left">
						<uni-icons type="weixin" size="20" color="#28b389"></uni-icons>
						<view class="text">我的客服</view>
					</view>
					<view class="right">
						<view class="text">33</view>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
						<!-- #ifdef MP-->
						<button open-type="contact">我的客服</button>
						<!-- #endif -->

						<!-- #ifndef MP-->
						<button @click="clickContact">拨打电话</button>
						<!-- #endif -->

					</view>
				</view>
			</view>
		</view>

		<view class="section">
			<!-- 1 -->
			<view class="list">
				<navigator url="/pages/notice/detail?id=653507c6466d417a3718e94b&name=订阅更新" class="row">
					<view class="left">
						<uni-icons type="vip-filled" size="20" color="#28b389"></uni-icons>
						<view class="text">订阅更新</view>
					</view>
					<view class="right">
						<view class="text">33</view>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</navigator>
			</view>
			<!-- 2 -->
			<view class="list">
				<navigator url="/pages/notice/detail?id=6536358ce0ec19c8d67fbe82&name=常见问题" class="row">
					<view class="left">
						<uni-icons type="info-filled" size="20" color="#28b389"></uni-icons>
						<view class="text">常见问题</view>
					</view>
					<view class="right">
						<view class="text">33</view>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</navigator>
			</view>
		</view>
	</view>
	<view class="loadingLayout" v-else>
		<uni-load-more status="loading"></uni-load-more>

	</view>
</template>

<script setup>
import { ref } from "vue"
import { getNavBarHeight } from "../../utils/system.js"
import { apiUserInfo } from "@/api/apis.js"
// 拨打电话
const clickContact = () => {
	uni.makePhoneCall({
		phoneNumber: "19262480225"
	})
}
const Userinfo = ref(null)
// 获取个人信息
const getuserinfo = () => {
	apiUserInfo().then(res => {
		console.log(res)
		Userinfo.value = res.data
	})
}
getuserinfo()
</script>

<style lang="scss" scoped>
.userLayout {
	.userInfo {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		padding: 60rpx 0;

		.avatar {
			border-radius: 50%;
			width: 160rpx;
			height: 160rpx;
			overflow: hidden;

			image {
				width: 100%;
				height: 100%;
			}

		}

		.ip {
			font-size: 44rpx;
			color: #333;
			padding: 20rpx 0 5rpx;
		}

		.address {
			font-size: 28rpx;
			color: #aaa;
		}
	}

	.section {
		width: 690rpx;
		margin: 50rpx auto;
		border-radius: 10rpx;
		border: 1px solid #eee;
		box-shadow: 0 0 30rpx rgba(0, 0, 0, 0.05);

		.list {
			.row {
				display: flex;
				justify-content: space-between;
				padding: 0 30rpx;
				height: 100rpx;
				border-bottom: 1px solid #eee;
				position: relative;
				background-color: #fff;

				&:last-child {
					border-bottom: 0;
				}

				.left {
					display: flex;
					align-items: center;

					.text {
						color: #666;
					}
				}

				.right {
					display: flex;
					align-items: center;

					.text {
						font-size: 28rpx;
						color: #aaa;
					}
				}

				button {
					position: absolute;
					left: 0;
					top: 0;
					width: 100%;
					height: 100rpx;
					opacity: 0;
				}

			}
		}
	}

}
</style>