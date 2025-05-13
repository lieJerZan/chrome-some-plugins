// 提示弹窗
class Notification {
  static instance = null;
  static getInstance() {
    if (!Notification.instance) {
      Notification.instance = new Notification();
    }
    return Notification.instance;
  }
  showToast(message) {
    let toast = document.createElement("div");
    toast.textContent = message;
    toast.style.position = "fixed";
    toast.style.top = "20px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.backgroundColor = "rgba(0,0,0,0.6)";
    toast.style.color = "white";
    toast.style.padding = "10px 20px";
    toast.style.borderRadius = "5px";
    toast.style.zIndex = "9999";
    document.body.appendChild(toast);
  
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 500);
    }, 3000);
  }
}

// 对应dom的对象
class IdDom {
  IdDom = null;
  constructor(domName) {
    this.IdDom = document.getElementById(domName);
  }
  // 获取dom对象
  getIdDom() {
    return this.IdDom;
  }
  // 添加事件监听
  addEventListener(eventName, callback) {
    this.IdDom.addEventListener(eventName, callback);
  }
}


// 进行设置cookie
const setCookie = (value) => {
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
        // const notifications = Notification.getInstance();
        // notifications.showToast("Cookie 设置成功 🎉");
        chrome.notifications.create({
          type: "basic",
          iconUrl: chrome.runtime.getURL("images/icon.png"), // 你的插件图标
          title: "操作成功",
          message: "Cookie 设置成功 🎉"
        });
      }
    }
  );
};


const btnDomObj = new IdDom("confirm");
const inputDomObj = new IdDom("content");
const tipsDomObj = new IdDom("operate-tip");


btnDomObj.addEventListener("click", (e) => {
  const inputDom = inputDomObj.getIdDom();
  const tipsDom = tipsDomObj.getIdDom();
  if (inputDom.value === "") return (tipsDom.innerText = "请输入内容");
  setCookie(inputDom.value);
  inputDom.value = "";
});
inputDomObj.addEventListener("focus", (e) => {
  const tipsDom = tipsDomObj.getIdDom();
  tipsDom.innerText = "";
});
// 按下enter键触发事件
inputDomObj.addEventListener("keydown", (e) => {
  const btnDom = btnDomObj.getIdDom();
  if (e.keyCode === 13) {
    btnDom.click();
  }
});
