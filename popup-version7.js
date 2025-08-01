(function () {
  // --- BƯỚC 1: Định nghĩa chuỗi HTML chứa nội dung popup và overlay ---
  const popupHTML = `
<style>
/* CSS cho overlay nền mờ phía sau popup */
#popup-overlay {
position: fixed;
top: 0;
left: 0;
width: 100vw;
height: 100vh;
background-color: rgba(0, 0, 0, 0.8); /* Màu đen mờ 50% */
z-index: 10000; /* Đặt dưới popup */
opacity: 0; /* Ban đầu ẩn */
animation: overlayFadeIn 0.4s ease forwards; /* Hiệu ứng xuất hiện */
}
/* CSS cho popup chính */
#popup-wrapper {
position: fixed;
top: 10%;
left: 50%;
transform: translateX(-50%);
width: 1300px;
max-height: 85vh;
overflow-y: auto;
background: linear-gradient(rgba(210, 235, 255, 0.97), rgba(210, 235, 255, 0.97)), 
          url('https://res.cloudinary.com/dbklfvslq/image/upload/v1754020292/234_o1ptp4.jpg');
background-size: cover;
background-position: center;
background-repeat: no-repeat;
border: 1px solid #ccc;
box-shadow: 0 0 10px rgba(0,0,0,0.2);
padding: 20px;
font-family: 'Times New Roman', Times, serif;
z-index: 10001; /* Đặt trên overlay */
font-size: 17px;
box-sizing: border-box;
opacity: 0; /* Ban đầu ẩn */
transform: translate(-50%, -20%);
animation: popupFadeIn 0.4s ease forwards; /* Hiệu ứng xuất hiện */
}

/* Keyframes cho animation xuất hiện và biến mất của popup */
@keyframes popupFadeIn {
from { opacity: 0; transform: translate(-50%, -20%); }
to { opacity: 1; transform: translate(-50%, 0); }
}
@keyframes popupFadeOut {
from { opacity: 1; transform: translate(-50%, 0); }
to { opacity: 0; transform: translate(-50%, -20%); }
}
/* Keyframes cho animation xuất hiện và biến mất của overlay */
@keyframes overlayFadeIn {
from { opacity: 0; }
to { opacity: 1; }
}
@keyframes overlayFadeOut {
from { opacity: 1; }
to { opacity: 0; }
}

/* Định dạng tiêu đề và đoạn văn trong popup */
#popup-wrapper h3{
text-align: center;
margin: 5px 0;
}
#popup-wrapper p {
text-align: left;
margin: 5px 0;
text-indent: 40px;
}
/* Thanh điều khiển: chứa tiêu đề và nút Đóng (X) */
.popup-controls {
display: flex;
justify-content: space-between;
align-items: center;
//  margin-bottom: 10px;
position: relative;
height: 30px;
}
/* Nút Đóng */
#popup-close {
position: absolute;
right: 0;
top: 0;
width: 20px;
height: 20px;
font-size: 12px;
line-height: 20px;
padding: 0;
text-align: center;
background: #1d3480;
color: white;
border: none;
border-radius: 3px;
cursor: pointer;
}
/* Thanh điều hướng cho các slide (nút Trước và Sau) */
.popup-nav {
//  display: flex;
display: none !important;
justify-content: center;
gap: 10px;
margin-top: 20px;
flex-wrap: wrap;
}
.popup-btn {
padding: 6px 10px;
font-size: 14px;
cursor: pointer;
background: #1d3480;
color: #fff;
border: none;
border-radius: 6px;
min-width: 90px;
text-align: center;
}
.popup-btn:disabled {
background: #aaa;
}
/* Định dạng bảng nội dung - chỉ áp dụng trong popup */
#popup-wrapper table {
width: 100%;
border-collapse: collapse;
table-layout: fixed;
}
#popup-wrapper th, #popup-wrapper td {
border: 1px solid #000;
padding: 5px;
text-align: center;
vertical-align: middle;
word-wrap: break-word;
}
#popup-wrapper th:nth-child(1), #popup-wrapper td:nth-child(1) { width: 50px; }
#popup-wrapper th:nth-child(2), #popup-wrapper td:nth-child(2),
#popup-wrapper th:nth-child(3), #popup-wrapper td:nth-child(3),
#popup-wrapper th:nth-child(4), #popup-wrapper td:nth-child(4) {
width: calc((100% - 40px) / 3);
}
/* Responsive: Điều chỉnh kích cỡ trên màn hình nhỏ */
@media (max-width: 820px) {
#popup-wrapper {
width: 95vw;
font-size: 16px;
}
.popup-nav {
justify-content: center;
gap: 5px;
}
.popup-btn {
padding: 5px 8px;
font-size: 13px;
min-width: 70px;
}
#popup-close {
width: 18px;
height: 18px;
font-size: 10px;
}
}
.popup-heading {
display: flex;
align-items: center;
justify-content: center;
gap: 12px;
flex-wrap: wrap;
//    margin-bottom: 20px;
text-align: center;
}

.popup-heading img {
height: 60px;
object-fit: contain;
padding-left:35px;
}

.popup-heading h3 {
margin: 0;
font-size: 18px;
text-align: center;
flex: 1;
}

@media (max-width: 600px) {
.popup-heading {
flex-direction: column;
align-items: center;
justify-content: center;
gap: 8px;
text-align: center;
}

.popup-heading img {
height: 50px;
padding-left: 0 !important;      /* Xóa padding để logo vào giữa */
display: block;
margin: 0 auto;        /* Căn giữa ảnh */
}

.popup-heading h3 {
font-size: 16px;
text-align: center;
}

#popup-wrapper table th {
font-size: 14px;
}
}


@media (max-width: 1300px) {
#popup-wrapper {
width: 90vw;
font-size: 16px;
}
.popup-heading img {
height: 50px;
padding-left:35px;
}
.popup-heading h3 {
font-size: 16px;
}
#popup-wrapper table th {
font-size: 14px;
}
}
</style>

<!-- Overlay nền mờ -->
<div id="popup-overlay"></div>
<!-- Popup chính -->
<div id="popup-wrapper">
<div class="popup-controls">
<h3 style="margin:0; flex: 1; text-align: center;">&nbsp;</h3>
<button id="popup-close">X</button>
</div>
<div id="popup-slide"></div>
<div class="popup-nav">
<button id="popup-prev" class="popup-btn" disabled>Trước</button>
<button id="popup-next" class="popup-btn">Sau</button>
</div>
</div>
  `;

  // --- BƯỚC 2: Định nghĩa nội dung của các slide ---
  // Mỗi phần tử trong mảng slides chứa HTML của một trang bảng.
  const slides = [
    `
<div class="popup-heading">
<img src="https://res.cloudinary.com/dbklfvslq/image/upload/v1754021047/logo_2019_dpoulf.png" alt="Logo" />
<h3 style="font-weight:bold;color:black;">RÚT NGẮN THỜI GIAN GIẢI QUYẾT DỊCH VỤ CÔNG<br>TRONG HOẠT ĐỘNG CUNG CẤP NƯỚC SẠCH</h3>
</div>
<p style="font-weight: bold;color: red;"><strong>Từ 01/8/2025, Công ty Nước sạch Hà Nội sẽ triển khai thực hiện rút ngắn 30% thời gian giải quyết dịch vụ công trong hoạt động cung cấp nước sạch.</strong></p>
<p style="font-weight: bold;color: black;"p><strong>Thời hạn giải quyết các Dịch vụ công thay đổi như sau:</strong></p>
<table>
<thead>
<tr>
<th style="text-align:center;text-transform:uppercase;">Stt</th>
<th style="text-align:center;text-transform:uppercase;">Nội dung</th>
<th style="text-align:center;text-transform:uppercase;">Thời gian giải quyết trước 1/8/2025</th>
<th style="text-align:center;text-transform:uppercase;">Thời gian giải quyết từ 1/8/2025</th>
</tr>
</thead>
<tbody>
<tr>
<td style="font-weight:bold;">1</td>
<td style="text-align:left;font-weight: bold;">DVC 1: Thỏa thuận đấu nối nguồn cấp nước</td>
<td style="text-align:left;font-weight: bold;">Thời gian giải quyết: 07 ngày làm việc</td>
<td style="text-align:left;font-weight: bold;">Thời gian giải quyết: 05 ngày làm việc</td>
</tr>
<tr>
<td style="font-weight:bold;">2</td>
<td style="text-align:left;font-weight: bold;">DVC 2: Lắp đặt đồng hồ đo nước</td>
<td style="text-align:left;font-weight: bold;">Thời gian từ chối: 07 ngày làm việc<br>Thời gian giải quyết:<br> Tư nhân: 15 ngày làm việc<br> Cơ quan: 18 ngày làm việc</td>
<td style="text-align:left;font-weight: bold;">Thời gian từ chối: 05 ngày làm việc<br>Thời gian giải quyết:<br> Tư nhân: 10 ngày làm việc<br> Cơ quan: 13 ngày làm việc</td>
</tr>
<tr>
<td style="font-weight:bold;">3</td>
<td style="text-align:left;font-weight: bold;">DVC 3: Di dời, thay đổi đường ống cấp nước, vị trí cụm đồng hồ đo nước</td>
<td style="text-align:left;font-weight: bold;">Thời gian từ chối: 07 ngày làm việc<br> Thời gian giải quyết: 15 ngày làm việc</td>
<td style="text-align:left;font-weight: bold;">Thời gian từ chối: 05 ngày làm việc<br> Thời gian giải quyết: 10 ngày làm việc</td>
</tr>
  <tr>
<td style="font-weight:bold;">4</td>
<td style="text-align:left;font-weight: bold;">DVC 4: Thay đồng hồ đo nước</td>
<td style="text-align:left;font-weight: bold;">Thời gian từ chối: 07 ngày làm việc<br>Thời gian giải quyết: 15 ngày làm việc</td>
<td style="text-align:left;font-weight: bold;">Thời gian từ chối: 05 ngày làm việc<br>Thời gian giải quyết: 10 ngày làm việc</td>
</tr>
<tr>
<td style="font-weight:bold;">5</td>
<td style="text-align:left;font-weight: bold;">DVC 5: Kiểm tra, kiểm định đồng hồ đo nước</td>
<td style="text-align:left;font-weight: bold;">Thời gian giải quyết: DN ≤ 50: 07 ngày làm việc</td>
<td style="text-align:left;font-weight: bold;">Thời gian giải quyết: DN ≤ 50: 05 ngày làm việc</td>
</tr>
<tr>
<td style="font-weight:bold;">6</td>
<td style="text-align:left;font-weight: bold;">DVC 6: Đề nghị tạm ngừng, mở lại nguồn cấp nước</td>
<td style="text-align:left;font-weight: bold;">Thời gian giải quyết: 07 ngày làm việc</td>
<td style="text-align:left;font-weight: bold;">Thời gian giải quyết: 04 ngày làm việc</td>
</tr>
<tr>
<td style="font-weight:bold;">7</td>
<td style="text-align:left;font-weight: bold;">DVC 7: Thay đổi thông tin, ký lại hợp đồng dịch vụ cấp nước, xác định lại đơn giá bán nước theo mục đích sử dụng</td>
<td style="text-align:left;font-weight: bold;">Thời gian giải quyết: 07 ngày làm việc</td>
<td style="text-align:left;font-weight: bold;">Thời gian giải quyết: 06 ngày làm việc</td>
</tr>
</tbody>
</table>`,
    //           `<table>
    //   <thead>
    //     <tr>
    //       <th style="text-align:center;">Stt</th>
    //       <th style="text-align:center;">Nội dung</th>
    //       <th style="text-align:center;">Thời hạn giải quyết hiện hành</th>
    //       <th style="text-align:center;">Thời hạn giải quyết từ 1/8/2025</th>
    //     </tr>
    //   </thead>
    //   <tbody>
    //     <tr>
    //       <td>4</td>
    //       <td style="text-align:left;">DVC 4: Thay đồng hồ đo nước</td>
    //       <td style="text-align:left;">Thời gian từ chối: 07 ngày làm việc<br>Thời gian giải quyết: 15 ngày làm việc</td>
    //       <td style="text-align:left;">Thời gian từ chối: 05 ngày làm việc<br>Thời gian giải quyết: 10 ngày làm việc</td>
    //     </tr>
    //     <tr>
    //       <td>5</td>
    //       <td style="text-align:left;">DVC 5: Kiểm tra, kiểm định đồng hồ đo nước</td>
    //       <td style="text-align:left;">Thời gian giải quyết: DN ≤ 50: 07 ngày làm việc</td>
    //       <td style="text-align:left;">Thời gian giải quyết: DN ≤ 50: 05 ngày làm việc</td>
    //     </tr>
    //     <tr>
    //       <td>6</td>
    //       <td style="text-align:left;">DVC 6: Đề nghị tạm ngừng, mở lại nguồn cấp nước</td>
    //       <td style="text-align:left;">Thời gian giải quyết: 07 ngày làm việc</td>
    //       <td style="text-align:left;">Thời gian giải quyết: 04 ngày làm việc</td>
    //     </tr>
    //     <tr>
    //       <td>7</td>
    //       <td style="text-align:left;">DVC 7: Thay đổi thông tin, ký lại hợp đồng dịch vụ cấp nước, xác định lại đơn giá bán nước theo mục đích sử dụng</td>
    //       <td style="text-align:left;">Thời gian giải quyết: 07 ngày làm việc</td>
    //       <td style="text-align:left;">Thời gian giải quyết: 06 ngày làm việc</td>
    //     </tr>
    //   </tbody>
    // </table>`,
  ];

  // --- BƯỚC 3: Tạo phần tử chứa popup và overlay, thêm vào body ---
  const wrapper = document.createElement("div");
  wrapper.innerHTML = popupHTML;
  document.body.appendChild(wrapper);

  // --- BƯỚC 4: Lấy các thành phần cần thiết từ DOM ---
  const popupOverlay = document.getElementById("popup-overlay");
  const popupWrapper = document.getElementById("popup-wrapper");
  const popupSlide = document.getElementById("popup-slide");
  const btnPrev = document.getElementById("popup-prev");
  const btnNext = document.getElementById("popup-next");
  const btnClose = document.getElementById("popup-close");
  let currentIndex = 0;

  // --- BƯỚC 5: Hàm render slide ---
  // Hiển thị nội dung slide dựa theo currentIndex,
  // đồng thời khóa/mở nút điều hướng phù hợp.
  function renderSlide() {
    popupSlide.innerHTML = slides[currentIndex];
    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === slides.length - 1;
  }

  // --- BƯỚC 6: Gán sự kiện cho nút Trước, Sau và Đóng ---
  btnPrev.onclick = function () {
    if (currentIndex > 0) {
      currentIndex--;
      renderSlide();
    }
  };

  btnNext.onclick = function () {
    if (currentIndex < slides.length - 1) {
      currentIndex++;
      renderSlide();
    }
  };

  btnClose.onclick = function () {
    // Thực hiện animation fade out cho popup và overlay
    popupWrapper.style.animation = "popupFadeOut 0.4s ease forwards";
    popupOverlay.style.animation = "overlayFadeOut 0.4s ease forwards";
    // Sau 0.4s, xóa bỏ popup và overlay khỏi DOM
    setTimeout(function () {
      popupWrapper.remove();
      popupOverlay.remove();
    }, 400);
  };

  // --- BƯỚC 7: Gọi hàm renderSlide() để hiển thị slide đầu tiên ---
  renderSlide();

  // --- Tự động đóng popup sau 120 giây ---
  setTimeout(function () {
    // Kiểm tra popup còn tồn tại thì mới đóng
    if (document.getElementById("popup-wrapper")) {
      popupWrapper.style.animation = "popupFadeOut 0.4s ease forwards";
      popupOverlay.style.animation = "overlayFadeOut 0.4s ease forwards";
      setTimeout(function () {
        popupWrapper.remove();
        popupOverlay.remove();
      }, 400);
    }
  }, 120000); // 60000ms = 60 giây
})();
