
document.addEventListener("DOMContentLoaded", async () => {
  // 登入頁不需要執行頁面保護
  if (window.location.pathname.endsWith("/login.html")) {
    return;
  }

  // 檢查登入狀態
  const { data, error } = await supabaseClient.auth.getSession();

  if (error || !data.session) {
    window.location.href = "login.html";
    return;
  }

  console.log("登入成功：", data.session.user.email);
});
