"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const api_apis = require("../../api/apis.js");
if (!Array) {
  const _easycom_custom_nav_bar2 = common_vendor.resolveComponent("custom-nav-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_common_title2 = common_vendor.resolveComponent("common-title");
  (_easycom_custom_nav_bar2 + _easycom_uni_icons2 + _easycom_common_title2)();
}
const _easycom_custom_nav_bar = () => "../../components/custom-nav-bar/custom-nav-bar.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_common_title = () => "../../components/common-title/common-title.js";
if (!Math) {
  (_easycom_custom_nav_bar + _easycom_uni_icons + _easycom_common_title)();
}
const _sfc_main = {
  __name: "classify",
  setup(__props) {
    const classifyList = common_vendor.ref([]);
    const getClassify = async () => {
      let res = await api_apis.apiGetClassify();
      classifyList.value = res.data;
    };
    const goClassList = (item) => {
      common_vendor.index.navigateTo({
        url: "/pages/classlist/classlist?id=" + item._id + "&name=" + item.name
      });
    };
    common_vendor.onShareAppMessage((e) => {
      return {
        title: "咸虾米壁纸，好看的手机壁纸",
        path: "/pages/classify/classify"
      };
    });
    common_vendor.onShareTimeline(() => {
      return {
        title: "咸虾米壁纸，好看的手机壁纸"
      };
    });
    getClassify();
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          title: "分类"
        }),
        b: common_assets._imports_0,
        c: common_vendor.p({
          type: "search",
          size: "18"
        }),
        d: common_vendor.f(classifyList.value, (item, k0, i0) => {
          return {
            a: item.smallPicurl,
            b: common_vendor.t(item.name),
            c: item._id,
            d: common_vendor.o(($event) => goClassList(item), item._id)
          };
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-6bcfa975"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/classify/classify.js.map
