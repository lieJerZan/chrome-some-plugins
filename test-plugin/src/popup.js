const btnDom = document.getElementById("confirm");
const inputDom = document.getElementById("content");
const tipsDom = document.getElementById("operate-tip");

const setCookie = (value) => {
  console.log("jer=================", value);
  chrome.cookies.set(
    {
      url: "https://super.xiaoe-tech.com/",
      name: "laravel_session",
      value,
      path: "/",
      secure: true,
      httpOnly: true,
    },
    function (cookie) {
      if (chrome.runtime.lastError) {
        console.error("设置 Cookie 失败:", chrome.runtime.lastError);
      } else {
        console.log("Cookie 设置成功:", cookie);
        chrome.notifications.create({
          type: "basic",
          iconUrl: chrome.runtime.getURL("images/test_icon.png"), // 你的插件图标
          title: "操作成功",
          message: "Cookie 设置成功 🎉"
        });
      }
    }
  );
};

btnDom.addEventListener("click", (e) => {
  if (inputDom.value === "") return (tipsDom.innerText = "请输入内容");
  setCookie(inputDom.value);
  inputDom.value = "";
});
inputDom.addEventListener("focus", (e) => {
  tipsDom.innerText = "";
});
// 按下enter键触发事件
inputDom.addEventListener("keydown", (e) => {
  if (e.keyCode === 13) {
    btnDom.click();
  }
});
