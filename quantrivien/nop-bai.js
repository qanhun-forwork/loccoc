/* Bộ tài liệu nộp cuối kỳ: file số liệu XLSX dựng từ đúng bộ số đang hiện trên slide (số đã chốt hoặc số trực tiếp),
   để PDF slide và file XLSX luôn khớp nhau. Dùng các biến của baocao.html: CHE, CHOT, SONG, KPI, MT6B, KH, TEN, LINK, NGUON, NHOM, BAT_DAU.
   Tên ảnh minh chứng (cột "Ảnh minh chứng") trùng với sheet MinhChung và thư mục <MA>_MinhChung. */
var XLSX_CDN="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
function maNop(){var m="";try{m=localStorage.getItem("lc_ma_nop")||""}catch(x){}
 m=prompt("Mã lớp và nhóm để đặt tên file (theo đề: LopXX_NhomYY)",m||"Lop05_Nhom03");
 if(!m)return "";m=m.trim().replace(/\s+/g,"_");try{localStorage.setItem("lc_ma_nop",m)}catch(x){}return m}
function napXlsx(){return window.XLSX?Promise.resolve():new Promise(function(ok,loi){var s=document.createElement("script");s.src=XLSX_CDN;s.onload=ok;s.onerror=function(){loi(new Error("Không tải được thư viện XLSX"))};document.head.appendChild(s)})}
function dmy(t){return t?t.slice(8,10)+"/"+t.slice(5,7)+"/"+t.slice(0,4):""}

// ảnh minh chứng cho từng con số: [mã ảnh, kênh, con số, nơi chụp]
var MC=[
 ["MC01_FB_NguoiTheoDoi","Facebook","Người theo dõi Fanpage (tổng hiện tại)","Meta Business Suite → Thông tin chi tiết → Đối tượng: số người theo dõi Trang"],
 ["MC02_FB_LuotXem","Facebook","Lượt xem","Meta Business Suite → Thông tin chi tiết → Tổng quan, chọn Facebook, khoảng ngày = khoảng báo cáo"],
 ["MC03_FB_TuongTac","Facebook","Lượt tương tác với nội dung","Cùng màn hình MC02 (ô Lượt tương tác với nội dung)"],
 ["MC04_FB_BaiDang","Facebook","Số bài đăng theo tuần","Meta Business Suite → Nội dung → Bài viết & thước phim, lọc khoảng ngày"],
 ["MC05_IG_NguoiTheoDoi","Instagram","Người theo dõi (tổng hiện tại)","Trang hồ sơ @loccoc.com.vn hoặc Business Suite → Đối tượng (Instagram)"],
 ["MC06_IG_LuotXem","Instagram","Lượt xem (gồm cả quảng cáo)","Meta Business Suite → Thông tin chi tiết → Tổng quan, chọn Instagram, khoảng ngày = khoảng báo cáo"],
 ["MC07_IG_TuongTac","Instagram","Lượt tương tác với nội dung","Cùng màn hình MC06"],
 ["MC08_IG_BaiDang","Instagram","Số bài đăng theo tuần","Meta Business Suite → Nội dung, chọn Instagram, lọc khoảng ngày"],
 ["MC09_TT_NguoiTheoDoi","TikTok","Người theo dõi","TikTok Studio → Phân tích → Người theo dõi"],
 ["MC10_TT_LuotXem","TikTok","Lượt xem (tổng các video)","TikTok Studio → Bài đăng (lượt xem từng video) + dashboard /quantrivien → TikTok"],
 ["MC11_TT_TuongTac","TikTok","Thích + bình luận + chia sẻ","TikTok Studio → Phân tích → Tổng quan, khoảng ngày = khoảng báo cáo"],
 ["MC12_TT_Video","TikTok","Số video theo tuần","TikTok Studio → Bài đăng (danh sách video có ngày đăng)"],
 ["MC13_Web_TruyCapNgoai","Landing page","Truy cập từ bên ngoài (theo nguồn)","loccoc.com.vn/quantrivien → Lượt truy cập → Nguồn truy cập; trước 24/10: Vercel Analytics → Referrers"],
 ["MC14_Web_Form","Landing page","Số form gửi (đơn đặt trước + liên hệ)","loccoc.com.vn/quantrivien → Tổng quan (che số điện thoại, email khách)"],
 ["MC15_QC_Instagram","Quảng cáo","Chi phí, lượt xem, click quảng cáo Instagram","Ứng dụng Instagram → Quảng cáo → Thông tin chi tiết từng quảng cáo"],
 ["MC16_QC_Facebook","Quảng cáo","Chi phí, hiển thị, click quảng cáo Facebook","Trình quản lý quảng cáo Meta, khoảng ngày chạy"],
 ["MC17_4NenTang","Cả 4 kênh","Giao diện 4 nền tảng (slide 04)","Có sẵn: fb.jpg, ig.jpg, tt.jpg, web.jpg"],
 ["MC18_TinNhan_KhachQuangCao","Instagram","4 khách nhắn tin từ quảng cáo (slide phụ lục 12)","Có sẵn: 2 ảnh hộp thư Instagram (đã che tên, ảnh đại diện)"]];

function dungBang(S,MA){
 var K=S.k,W=K.web,kh=dmy(S.tu)+" – "+dmy(S.den),ty=function(a,b){return b?a/b:0},X=XLSX.utils;
 var wb=X.book_new();
 // ghi sheet: rows = mảng dòng; fmt = {cột: định dạng số}; w = độ rộng cột
 function sheet(ten,rows,w,fmt){var ws=X.aoa_to_sheet(rows);ws["!cols"]=w.map(function(x){return {wch:x}});
  if(fmt)Object.keys(fmt).forEach(function(c){var ci=X.decode_col(c);for(var r=0;r<rows.length;r++){var a=X.encode_cell({r:r,c:ci});if(ws[a]&&ws[a].t==="n")ws[a].z=fmt[c]}});
  X.book_append_sheet(wb,ws,ten);return ws}
 var dau=function(t){return [[t],["Nhóm "+NHOM.ten+" · "+NHOM.lop+" · Khoảng số liệu "+kh+" · "+(CHE==="chot"?"Số đã chốt lúc "+new Date(S.luc).toLocaleString("vi-VN"):"Số trực tiếp lúc "+new Date(S.luc).toLocaleString("vi-VN"))],[]]};

 /* 1. KPI_TongHop */
 var R=dau("KPI TỔNG HỢP · Mục tiêu – Kết quả – % đạt");
 R.push(["Nhóm KPI","Kênh","Chỉ số","Mục tiêu","Kết quả","% đạt","Đánh giá","Cách tính / ghi chú","Nguồn số liệu","Ảnh minh chứng"]);
 var dong=function(nhom,p,chi,mt,kq,ghi,mc,nguon){R.push([nhom,typeof p==="string"&&TEN[p]?TEN[p]:p,chi,mt,kq,mt?ty(kq,mt):"",mt?(kq>=mt?"Đạt":"Chưa đạt"):"Theo dõi",ghi||"",nguon||(TEN[p]?NGUON[p]:""),mc||""])};
 var mcP={fb:["MC01_FB_NguoiTheoDoi","MC02_FB_LuotXem","MC03_FB_TuongTac","MC04_FB_BaiDang"],ig:["MC05_IG_NguoiTheoDoi","MC06_IG_LuotXem","MC07_IG_TuongTac","MC08_IG_BaiDang"],tt:["MC09_TT_NguoiTheoDoi","MC10_TT_LuotXem","MC11_TT_TuongTac","MC12_TT_Video"]};
 var erDong=[];
 ["fb","ig","tt"].forEach(function(p){var k=K[p],m=KPI[p],mc=mcP[p];
  dong("6A · KPI chung",p,"Người theo dõi",m.fol,k.fol,"Tổng hiện tại, kênh lập từ 0",mc[0]);
  dong("6A · KPI chung",p,"Lượt xem (Views)",m.xem,k.xem,kh+(p==="ig"&&k.qcXem?"; gồm "+k.qcXem+" lượt xem từ quảng cáo":""),mc[1]);
  var tu=k.erHuu?k.tuongTac-k.qcTt:k.tuongTac,xe=k.erHuu?k.xem-k.qcXem:k.xem;
  R.push(["6A · KPI chung",TEN[p],"Tương tác ÷ lượt xem"+(k.erHuu?" (organic)":""),m.er,k.er,ty(k.er,m.er),k.er>=m.er?"Đạt":"Chưa đạt",
   tu+" tương tác ÷ "+xe+" lượt xem"+(k.erHuu?" (đã trừ "+k.qcXem+" lượt xem, "+k.qcTt+" tương tác từ quảng cáo)":p==="tt"?" (thích + bình luận + chia sẻ)":""),NGUON[p],mc[1]+", "+mc[2]]);erDong.push(R.length);
  var bt=k.baiTuan;if(bt){var dat=bt.filter(function(x){return x>=m.bai}).length;
   dong("6A · KPI chung",p,"Tần suất đăng ≥ "+m.bai+(p==="tt"?" video":" bài")+"/tuần (số tuần đạt)",bt.length,dat,"Số bài theo tuần: "+bt.join("-"),mc[3])}
  else R.push(["6A · KPI chung",TEN[p],"Tần suất đăng","","","","Chưa có số","Chưa có danh sách bài từ API","",mc[3]])});
 dong("6A · KPI chung","web","Truy cập landing page từ bên ngoài",KPI.web,W.ngoai,"Phiên có nguồn (mạng xã hội, tìm kiếm, link giới thiệu, UTM organic); bỏ truy cập trực tiếp và phiên quảng cáo trả phí. Bộ đếm "+W.ngoaiDem+" + Vercel trước "+dmy(W.demTu)+" "+W.ngoaiVc,"MC13_Web_TruyCapNgoai");
 dong("6A · KPI chung","Cả 3 kênh","Tổng người theo dõi",KPI.tong,K.fb.fol+K.ig.fol+K.tt.fol,"FB "+K.fb.fol+" + IG "+K.ig.fol+" + TikTok "+K.tt.fol,"MC01, MC05, MC09","Meta Business Suite, TikTok Studio");
 dong("6B · Mục tiêu riêng","fb","Lượt tương tác",MT6B.fbTt,K.fb.tt6B,kh,"MC03_FB_TuongTac");
 dong("6B · Mục tiêu riêng","ig","Lượt xem",MT6B.igXem,K.ig.xem6B,kh,"MC06_IG_LuotXem");
 dong("6B · Mục tiêu riêng","tt","Lượt chia sẻ video","",K.tt.cs,"Proposal không đặt con số; tỉ lệ chia sẻ ÷ lượt xem = "+(Math.round(ty(K.tt.cs,K.tt.xem)*1000)/10)+"%","MC11_TT_TuongTac");
 dong("6B · Mục tiêu riêng","web","Lượt gửi form",MT6B.form,W.form,W.don+" đơn đặt trước + "+W.lh+" liên hệ","MC14_Web_Form");
 R.push([]);R.push(["Quảng cáo trả phí (tách riêng, không cộng vào KPI organic)"]);
 R.push(["Kênh","Bài quảng cáo","Từ","Đến","Đã chi (đ)","Hiển thị","Lượt xem","Click liên kết","CPC (đ)","CTR","Đơn trong ngày chạy","CPA (đ/đơn)","Mã UTM","Ảnh minh chứng"]);
 var qcDau=R.length;
 (S.qc||[]).forEach(function(q){var fb=/^f/i.test(q.kenh||"");R.push([fb?"Facebook":"Instagram",q.ten,dmy(q.tu),dmy(q.den||q.tu),q.chi||"",q.ht!=null?q.ht:"",q.xem!=null?q.xem:"",q.clk!=null?q.clk:"",
  q.clk&&q.chi?Math.round(q.chi/q.clk):"",q.clk&&q.ht?q.clk/q.ht:"",q.don!=null?q.don:"",q.don&&q.chi?Math.round(q.chi/q.don):"",q.utm||"",fb?"MC16_QC_Facebook":"MC15_QC_Instagram"])});
 if(!(S.qc||[]).length)R.push(["Không chạy quảng cáo"]);
 var ws=sheet("KPI_TongHop",R,[18,16,40,11,11,9,11,60,30,32],{D:"#,##0",E:"#,##0"});
 // định dạng % cho cột % đạt, dòng ER và CTR
 for(var r=4;r<qcDau-2;r++){var a=XLSX.utils.encode_cell({r:r,c:5});if(ws[a]&&ws[a].t==="n")ws[a].z="0.0%"}
 erDong.forEach(function(r){["D","E"].forEach(function(c){var a=c+r;if(ws[a])ws[a].z="0.00%"})});
 for(r=qcDau;r<R.length;r++)["E","F","G","H","I","K","L"].forEach(function(c){var a=c+(r+1);if(ws[a]&&ws[a].t==="n")ws[a].z="#,##0"}),(function(a){if(ws[a]&&ws[a].t==="n")ws[a].z="0.00%"})("J"+(r+1));

 /* 2. TheoTuan */
 R=dau("SỐ LIỆU THEO TUẦN · 4 kênh");
 R.push(["Tuần","Từ","Đến","FB lượt xem","FB người theo dõi cuối tuần","FB bài kế hoạch","FB bài đã đăng","IG lượt xem","IG người theo dõi cuối tuần","IG bài kế hoạch","IG bài đã đăng",
  "TikTok lượt xem","TikTok người theo dõi cuối tuần","TikTok video kế hoạch","TikTok video đã đăng","Web lượt truy cập (phiên)","Web form gửi"]);
 var tDau=R.length;
 S.tuan.forEach(function(w,i){var row=["T"+w.i,dmy(w.tu),dmy(w.den)];
  ["fb","ig","tt"].forEach(function(p){var k=K[p];row.push(k.tuan[i].xem,k.tuan[i].fol,KH[p][i]!=null?KH[p][i]:"",k.baiTuan?k.baiTuan[i]:"")});
  row.push(W.tuan[i].phien,W.tuan[i].form);R.push(row)});
 var tCuoi=R.length,col=function(c){return XLSX.utils.encode_col(c)};
 var tong=["Tổng","",""];for(var c=3;c<17;c++)tong.push([4,8,12].indexOf(c)>-1?"":{f:"SUM("+col(c)+(tDau+1)+":"+col(c)+tCuoi+")"});R.push(tong);
 R.push([]);
 R.push(["Ghi chú: lượt xem theo tuần lấy theo ngày từ API (Meta Graph API, TikTok API) nên cộng các tuần có thể lệch với tổng ở KPI_TongHop, vốn đọc trên dashboard gốc của nền tảng (Business Suite, TikTok Studio) để khớp khi mở nền tảng thực."]);
 R.push(["Người theo dõi cuối tuần = tổng hiện tại trừ số theo dõi mới sau tuần đó. Lượt truy cập web trước "+dmy(W.demTu)+" lấy số khách theo ngày của Vercel Analytics, từ "+dmy(W.demTu)+" lấy bộ đếm loccoc.com.vn. Kế hoạch: Content Plan – Lộc Cộc (8 tuần)."]);
 sheet("TheoTuan",R,[7,11,11,11,12,10,10,11,12,10,10,11,12,10,10,13,10],{D:"#,##0",E:"#,##0",H:"#,##0",I:"#,##0",L:"#,##0",M:"#,##0",P:"#,##0"});

 /* 3. MinhChung */
 var giaTri={MC01_FB_NguoiTheoDoi:K.fb.fol,MC02_FB_LuotXem:K.fb.xem,MC03_FB_TuongTac:K.fb.tuongTac,MC04_FB_BaiDang:K.fb.baiTuan?K.fb.baiTuan.reduce(function(s,x){return s+x},0):"",
  MC05_IG_NguoiTheoDoi:K.ig.fol,MC06_IG_LuotXem:K.ig.xem,MC07_IG_TuongTac:K.ig.tuongTac,MC08_IG_BaiDang:K.ig.baiTuan?K.ig.baiTuan.reduce(function(s,x){return s+x},0):"",
  MC09_TT_NguoiTheoDoi:K.tt.fol,MC10_TT_LuotXem:K.tt.xem,MC11_TT_TuongTac:K.tt.tuongTac,MC12_TT_Video:K.tt.baiTuan.reduce(function(s,x){return s+x},0),
  MC13_Web_TruyCapNgoai:W.ngoai,MC14_Web_Form:W.form,
  MC15_QC_Instagram:(S.qc||[]).filter(function(q){return !/^f/i.test(q.kenh||"")}).reduce(function(s,q){return s+(q.chi||0)},0),
  MC16_QC_Facebook:(S.qc||[]).filter(function(q){return /^f/i.test(q.kenh||"")}).reduce(function(s,q){return s+(q.chi||0)},0)};
 R=dau("MINH CHỨNG · tên ảnh trùng tên file trong thư mục "+MA+"_MinhChung");
 R.push(["STT","Tên ảnh (không đuôi)","Kênh","Con số chứng minh","Giá trị trên slide / XLSX","Khoảng ngày","Chụp ở đâu","Yêu cầu ảnh","Đã có ảnh"]);
 MC.forEach(function(m,i){var co=/^Có sẵn/.test(m[3]);R.push([i+1,m[0],m[1],m[2],giaTri[m[0]]!=null?giaTri[m[0]]:"",/NguoiTheoDoi/.test(m[0])?"Tại ngày "+dmy(S.den):kh,m[3],
  "Thấy rõ tên tài khoản @loccoc.com.vn và khoảng ngày; số trên ảnh phải trùng cột E",co?"Có":"Chưa"])});
 R.push([]);R.push(["Ảnh pháp lý đặt trong thư mục con PhapLy: xem cột “Ảnh minh chứng” ở sheet PhapLy."]);
 R.push(["Nhiều ảnh cho một con số: thêm hậu tố _a, _b (ví dụ MC17_4NenTang_a.jpg)."]);
 sheet("MinhChung",R,[5,30,13,40,14,24,70,52,10],{E:"#,##0"});

 /* 4. PhapLy */
 R=dau("RÀ SOÁT TUÂN THỦ PHÁP LÝ");
 R.push(["STT","Hạng mục","Yêu cầu","Lộc Cộc đã làm","Căn cứ pháp lý","Tình trạng","Ảnh minh chứng (thư mục PhapLy)","Link kiểm tra"]);
 [["Thông tin trung thực","Không gây hiểu nhầm về việc bán hàng thật","Chân trang web và email xác nhận ghi rõ: dự án học tập, không thu tiền, không giao hàng","Luật Quảng cáo 2012 (sửa đổi 2025); Luật Bảo vệ quyền lợi người tiêu dùng 2023","Đạt","PL03_ChanTrang_DuAnMonHoc; PL04_Email_KhongThuTien","https://www.loccoc.com.vn"],
  ["Công khai hợp tác","Ghi rõ bài hợp tác / KOL trả phí","Không có bài hợp tác hay KOL trả phí","Luật 75/2025/QH15; Nghị định 55/2024","Không phát sinh","",""],
  ["Dữ liệu cá nhân","Có sự đồng ý trước khi thu thập; công bố mục đích xử lý","Form có ô đồng ý bắt buộc + trang Chính sách bảo mật (thêm 08/11, tự phát hiện và khắc phục); dashboard quản trị yêu cầu đăng nhập, phân quyền, có nhật ký truy cập","Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15","Đã khắc phục (08/11)","PL01_Form_TruocSau0811_a, _b; PL02_ChinhSachBaoMat; PL06_NhatKyTruyCap","https://www.loccoc.com.vn/#/chinh-sach-bao-mat"],
  ["Nội dung AI","Gắn nhãn nội dung tạo bằng AI","Bật nhãn AI trên mọi bài dùng ảnh/video AI (ví dụ video quy trình làm guốc trên TikTok 16/10)","Luật Trí tuệ nhân tạo 134/2025/QH15","Đạt","PL05_NhanAI_TikTok",LINK.tt?"https://www."+LINK.tt:""],
  ["Bản quyền tài nguyên","Nhạc, font, ảnh có quyền sử dụng","Nhạc từ thư viện của nền tảng; font Plus Jakarta Sans (giấy phép OFL); ảnh sản phẩm tự chụp / tự tạo","Luật Sở hữu trí tuệ","Đạt","PL07_BanQuyen (tuỳ chọn)",""],
  ["Minigame, bán hàng","Công bố thể lệ trước, kết quả sau; không thu tiền","Minigame #CanMoiOutfit dời sang khoảng 20/11; đơn hàng trên web chỉ thử nghiệm, không thu tiền","Luật Thương mại điện tử 122/2025/QH15","Nhóm cập nhật","PL08_Minigame_TheLe (nếu đã chạy)",""]]
 .forEach(function(r,i){R.push([i+1].concat(r))});
 sheet("PhapLy",R,[5,22,36,60,40,20,46,40]);

 /* 5. TuKiem */
 R=dau("TỰ KIỂM & ĐÁNH GIÁ ĐÓNG GÓP");
 R.push(["A. Tự kiểm bộ tài liệu nộp"]);
 R.push(["STT","Hạng mục","Yêu cầu","Tự kiểm","Ghi chú"]);
 var nC=document.querySelectorAll('.sl:not([data-pl]):not([data-cuoi])').length,nP=document.querySelectorAll('.sl[data-pl]').length;
 [["Slide PDF","Tối đa 20 slide nội dung; phụ lục minh chứng sau slide cuối",nC<=20?"Đạt":"Chưa đạt",nC+" slide nội dung + "+nP+" trang phụ lục + slide Cảm ơn"],
  ["Slide PDF","Tên file "+MA+"_CuoiKy_BaoCao.pdf; trình bày bằng web thì nộp kèm link","Đạt","Link web: https://www.loccoc.com.vn/baocao"],
  ["File XLSX","Đủ 5 sheet KPI_TongHop, TheoTuan, MinhChung, PhapLy, TuKiem","Đạt","Thêm sheet Link_UTM cho tài liệu 3"],
  ["File XLSX","Số liệu cập nhật đến thời điểm chốt, khớp slide",CHE==="chot"?"Đạt":"Kiểm tra lại","Xuất lúc "+new Date().toLocaleString("vi-VN")+" từ "+(CHE==="chot"?"số đã chốt":"số trực tiếp (nên chốt rồi xuất lại)")],
  ["Ảnh minh chứng","Thư mục "+MA+"_MinhChung; tên ảnh trùng sheet MinhChung; thấy rõ tên tài khoản và khoảng ngày","Nhóm kiểm",""],
  ["Ảnh pháp lý","Đặt trong thư mục con PhapLy","Nhóm kiểm",""],
  ["Link 4 nền tảng","Fanpage, Instagram, TikTok, landing page đang hoạt động","Nhóm kiểm","Xem sheet Link_UTM"],
  ["Dashboard","Link dashboard đo lường landing page + danh sách link UTM đã dùng","Đạt","Xem sheet Link_UTM"],
  ["Thời hạn","Nộp đủ 3 tài liệu chậm nhất 1 tiếng trước giờ thuyết trình","Nhóm kiểm",""]].forEach(function(r,i){R.push([i+1].concat(r))});
 R.push([]);R.push(["B. Đánh giá tỷ trọng đóng góp của từng thành viên (tổng = 100%)"]);
 R.push(["STT","Họ và tên","Vai trò / phụ trách","Công việc chính đã làm","Tỷ trọng đóng góp (%)","Tự đánh giá (thang 10)","Nhóm đánh giá (thang 10)","Ghi chú"]);
 var bDau=R.length+1;
 NHOM.tv.forEach(function(t,i){R.push([i+1,t.replace(/\s*\(.*\)$/,""),/nhóm trưởng/.test(t)?"Nhóm trưởng":"","","","","",""])});
 R.push(["","Tổng","","",{f:"SUM(E"+bDau+":E"+(R.length)+")"},"","",""]);
 var wt=sheet("TuKiem",R,[5,28,40,50,20,20,22,30]);
 for(r=bDau;r<=R.length;r++){var a="E"+r;if(wt[a])wt[a].z="0%"}

 /* 6. Link_UTM (tài liệu 3) */
 R=dau("LINK 4 NỀN TẢNG + DASHBOARD + UTM");
 R.push(["Hạng mục","Link","Ghi chú"]);
 [["Facebook Fanpage","https://www.facebook.com/loccoc.com.vn",""],["Instagram","https://www.instagram.com/loccoc.com.vn/",""],["TikTok","https://www.tiktok.com/@loccoc.com.vn",""],
  ["Landing page","https://www.loccoc.com.vn",""],
  ["Dashboard đo lường landing page","https://www.loccoc.com.vn/quantrivien","Thống kê tự xây (bộ đếm loccoc.com.vn + Vercel Web Analytics); cần đăng nhập, nhóm cấp tài khoản quyền “xem” cho giảng viên"],
  ["Báo cáo slide (web)","https://www.loccoc.com.vn/baocao","Cần đăng nhập dashboard trước; bản PDF là "+MA+"_CuoiKy_BaoCao.pdf"],
  ["Chính sách bảo mật","https://www.loccoc.com.vn/#/chinh-sach-bao-mat","Minh chứng pháp lý"]].forEach(function(r){R.push(r)});
 R.push([]);R.push(["Link UTM đã dùng"]);
 R.push(["Mã chiến dịch (utm_campaign)","Link","Nguồn / phương tiện","Dùng cho","Thời gian","Số phiên ghi nhận"]);
 var daCo={};
 (S.qc||[]).filter(function(q){return q.utm}).forEach(function(q){var src=/^f/i.test(q.kenh||"")?"facebook":"instagram";daCo[src+" / paid / "+q.utm]=1;
  R.push([q.utm,"https://loccoc.com.vn/?utm_source="+src+"&utm_medium=paid&utm_campaign="+encodeURIComponent(q.utm)+"#/",src+" / paid","Quảng cáo: "+q.ten,dmy(q.tu)+" – "+dmy(q.den||q.tu),q.utmPhien!=null?q.utmPhien:""])});
 Object.keys(W.nguon||{}).filter(function(k){return /^utm: /.test(k)}).forEach(function(k){var p=k.slice(5).split(" / ");if(daCo[p.join(" / ")])return;
  var u="https://loccoc.com.vn/?utm_source="+encodeURIComponent(p[0]||"")+(p[1]?"&utm_medium="+encodeURIComponent(p[1]):"")+(p[2]?"&utm_campaign="+encodeURIComponent(p[2]):"")+"#/";
  R.push([p[2]||"",u,(p[0]||"")+(p[1]?" / "+p[1]:""),"Ghi nhận trong bộ đếm web",kh,W.nguon[k]])});
 R.push([]);R.push(["Cách gắn UTM: tham số đặt TRƯỚC dấu #, ví dụ https://loccoc.com.vn/?utm_source=instagram&utm_medium=social&utm_campaign=ten-bai#/basic"]);
 sheet("Link_UTM",R,[34,90,26,50,24,16]);
 return wb}

function xuatXlsx(){var S=CHE==="chot"&&CHOT?CHOT.du:SONG;if(!S){alert("Chưa tải xong số liệu.");return}
 if(CHE!=="chot"&&!confirm("Đang xem số trực tiếp (chưa chốt). Đề yêu cầu XLSX khớp với PDF đã nộp: nên bấm “Số đã chốt” rồi xuất. Vẫn xuất số trực tiếp?"))return;
 var MA=maNop();if(!MA)return;var b=$("n-xlsx");b.disabled=true;b.textContent="Đang tạo…";
 napXlsx().then(function(){XLSX.writeFile(dungBang(S,MA),MA+"_CuoiKy_SoLieu.xlsx")}).catch(baoLoi).finally(function(){b.disabled=false;b.textContent="Xuất XLSX"})}
