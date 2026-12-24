
const SUPABASE_URL = "https://nmnftmpvbijoxifkqekr.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_GrLeGFtqMmDgnYRNXwAnpQ_t99PcF8I";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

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
