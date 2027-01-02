/* VẠN GIỚI — Trang chủ kết nối Supabase: chỉ đọc dữ liệu đã xuất bản. */
(() => {
  "use strict";
  const cfg = window.VAN_GIOI_SUPABASE || {};
  const status = document.createElement("div");
  status.id = "vg-connection-status";
  status.style.cssText = "position:fixed;right:10px;top:10px;z-index:9999;padding:7px 10px;border-radius:20px;background:#172131;color:#e9c46a;border:1px solid #51452c;font:12px system-ui;max-width:75vw";
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const views = v => { const n=Number(v||0); return n>=1e6?(n/1e6).toFixed(1).replace(".0","")+"M":n>=1e3?(n/1e3).toFixed(1).replace(".0","")+"K":new Intl.NumberFormat("vi-VN").format(n); };
  const date = v => { const d=new Date(v); return v && !Number.isNaN(d.getTime()) ? new Intl.DateTimeFormat("vi-VN").format(d) : "Chưa rõ"; };

  function init() {
    document.body.appendChild(status);
    const library=document.getElementById("library"), search=document.getElementById("search");
    const genres=document.getElementById("genres"), sorts=document.getElementById("sorts");
    if(!library||!search||!genres||!sorts) return;

    const area=document.createElement("div");
    area.id="vg-live-books";
    area.style.marginTop="16px";
    area.innerHTML='<div class="section-head"><h2 style="font-size:16px">TRUYỆN TRONG THƯ VIỆN</h2><span id="vg-count" class="muted">Đang tải…</span></div><div id="vg-list"></div><p id="vg-empty" class="muted" style="display:none;text-align:center;padding:18px 8px"></p>';
    library.appendChild(area);
    const list=area.querySelector("#vg-list"), count=area.querySelector("#vg-count"), empty=area.querySelector("#vg-empty");
    const state={books:[],genre:"Tất cả",sort:"Mới cập nhật",query:""};

    function render(){
      let rows=state.books.filter(b=>{
        const q=state.query.trim().toLocaleLowerCase("vi");
        const tags=Array.isArray(b.tags)?b.tags:[];
        const text=[b.title,b.author,b.genre,...tags].filter(Boolean).join(" ").toLocaleLowerCase("vi");
        const genreValues=[b.genre,...tags].filter(Boolean).map(x=>String(x).toLocaleLowerCase("vi"));
        return (!q||text.includes(q))&&(state.genre==="Tất cả"||genreValues.some(x=>x.includes(state.genre.toLocaleLowerCase("vi"))));
      });
      if(state.sort==="Mới thêm") rows.sort((a,b)=>new Date(b.created_at||0)-new Date(a.created_at||0));
      else if(state.sort==="Lượt xem"||state.sort==="Đề cử") rows.sort((a,b)=>Number(b.view_count||0)-Number(a.view_count||0));
      else rows.sort((a,b)=>new Date(b.updated_at||b.created_at||0)-new Date(a.updated_at||a.created_at||0));
      count.textContent=rows.length+" truyện";
      list.innerHTML=rows.map(b=>{
        const title=esc(b.title||"Chưa đặt tên"), author=esc(b.author||"Chưa rõ tác giả");
        const genre=esc(b.genre||"Chưa phân loại"), tags=Array.isArray(b.tags)&&b.tags.length?" · "+esc(b.tags.slice(0,2).join(" · ")):"";
        const cover=b.cover_url?'<img src="'+esc(b.cover_url)+'" alt="Bìa '+title+'" loading="lazy" style="width:72px;height:96px;object-fit:cover;border-radius:7px;flex:0 0 72px">':'<div class="cover">'+title+'</div>';
        return '<a class="bookrow vg-live-book" href="book-detail.html?id='+encodeURIComponent(b.id)+'" style="text-decoration:none;color:inherit">'+cover+'<div class="bookinfo"><strong>'+title+'</strong><div class="muted">'+author+' · '+genre+tags+'</div><div class="muted">'+views(b.view_count)+' lượt xem · Cập nhật '+date(b.updated_at||b.created_at)+'</div></div></a>';
      }).join("");
      empty.style.display=rows.length?"none":"block";
      empty.textContent=state.books.length?"Không tìm thấy truyện phù hợp. Hãy thử từ khóa hoặc thể loại khác.":"Thư viện hiện chưa có truyện được xuất bản.";
    }

    search.addEventListener("input",()=>{state.query=search.value;render();});
    genres.addEventListener("click",e=>{const btn=e.target.closest("button");if(!btn)return;genres.querySelectorAll("button").forEach(x=>x.classList.remove("active"));btn.classList.add("active");state.genre=btn.textContent.trim();render();});
    sorts.addEventListener("click",e=>{const btn=e.target.closest("button");if(!btn)return;sorts.querySelectorAll("button").forEach(x=>x.classList.remove("active"));btn.classList.add("active");state.sort=btn.textContent.trim();render();});

    async function load(){
      if(!cfg.url||!cfg.publishableKey||!window.supabase){status.textContent="Chưa cấu hình Supabase";count.textContent="Chưa kết nối";empty.style.display="block";empty.textContent="Chưa cấu hình kết nối dữ liệu.";return;}
      status.textContent="Đang tải dữ liệu truyện…";
      try{
        const client=window.supabase.createClient(cfg.url,cfg.publishableKey);
        window.vanGioiSupabase=client;
        const {data,error}=await client.from("books").select("id,title,author,description,cover_url,genre,tags,status,completion_status,view_count,created_at,updated_at").eq("status","published").order("updated_at",{ascending:false}).limit(100);
        if(error)throw error;
        state.books=Array.isArray(data)?data:[];
        render();
        status.textContent="Đã kết nối Supabase";status.style.color="#86efac";status.style.borderColor="#276749";
      }catch(err){
        console.error("Vạn Giới — lỗi tải truyện:",err);
        status.textContent="Chưa tải được dữ liệu";status.style.color="#fca5a5";status.style.borderColor="#7f1d1d";
        count.textContent="Lỗi tải dữ liệu";empty.style.display="block";empty.textContent="Không tải được danh sách truyện. Hãy kiểm tra quyền đọc (RLS) của bảng books.";
      }
    }
    load();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
