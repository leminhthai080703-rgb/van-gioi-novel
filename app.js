(function () {
  const cfg = window.VAN_GIOI_SUPABASE || {};
  const ready = !!(cfg.url && cfg.publishableKey && cfg.publishableKey.startsWith('sb_publishable_'));
  const status = document.createElement('div');
  status.id = 'vg-connection-status';
  status.textContent = ready ? 'Đang kiểm tra kết nối dữ liệu…' : 'Bản xem trước · Chưa cấu hình Supabase';
  status.style.cssText = 'position:fixed;right:10px;top:10px;z-index:9999;padding:7px 10px;border-radius:20px;background:#172131;color:#e9c46a;border:1px solid #51452c;font:12px system-ui;max-width:75vw';
  document.addEventListener('DOMContentLoaded', async () => {
    document.body.appendChild(status);
    if (!ready || !window.supabase) return;
    try {
      const client = window.supabase.createClient(cfg.url, cfg.publishableKey);
      window.vanGioiSupabase = client;
      const { error } = await client.from('books').select('id').eq('status', 'published').limit(1);
      if (error) throw error;
      status.textContent = 'Đã kết nối Supabase';
      status.style.color = '#86efac';
      status.style.borderColor = '#276749';
    } catch (err) {
      status.textContent = 'Chưa đọc được dữ liệu · Kiểm tra RLS/cấu hình';
      status.style.color = '#fca5a5';
      console.warn('Vạn Giới Supabase:', err);
    }
  });
})();
