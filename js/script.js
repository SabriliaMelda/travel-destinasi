const navbarMenu = document.querySelector(".navbar .links");
const hamburgerBtn = document.querySelector(".hamburger-btn");
const hideMenuBtn = navbarMenu.querySelector(".close-btn");
const showPopupBtn = document.querySelector(".login-btn");
const formPopup = document.querySelector(".form-popup");
const hidePopupBtn = formPopup.querySelector(".close-btn");
const signupLoginLink = formPopup.querySelectorAll(".bottom-link a");

const purchasePopup = document.querySelector(".purchase-popup");
const showPurchaseBtn = document.querySelector(".cart-btn");
const hidePopPurchaseBtn = purchasePopup.querySelector(".close-btn2");
const hideMenuPurchaseBtn = navbarMenu.querySelector(".close-btn2");

var button = document.getElementById("cart-btn");
// Show mobile menu
hamburgerBtn.addEventListener("click", () => {
  navbarMenu.classList.toggle("show-menu");
});

// Hide mobile menu
hideMenuBtn.addEventListener("click", () => hamburgerBtn.click());

// Show login popup
document.getElementById("login-btn").addEventListener("click", function () {
	var buttonText = document.getElementById("login-btn").innerText.trim();
	if (buttonText === "LOG IN"){
		document.body.classList.toggle("show-popup");
	}

    if (buttonText === "Logout") {
        handleLogout();
    }
});

// Hide login popup
hidePopupBtn.addEventListener("click", () => document.body.classList.toggle("show-popup"));

showPurchaseBtn.addEventListener("click", () => {
	document.body.classList.toggle("show-purchase");
  });
hidePopPurchaseBtn.addEventListener("click", () => showPurchaseBtn.click());  

// Show or hide signup form
signupLoginLink.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    formPopup.classList[link.id === "signup-link" ? "add" : "remove"](
      "show-signup"
    );
  });
});

document.addEventListener('DOMContentLoaded', function () {
  window.addEventListener('scroll', function () {
      var navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
          navbar.style.backgroundColor = '#040a18';
        } else {
          navbar.style.backgroundColor = 'transparent';
      }
  });
});

$(function() {
	$("#datepicker").datepicker({
	  dateFormat: 'yy-mm-dd',
	  showButtonPanel: true,
	  changeMonth: true,
	  changeYear: true
	});
});

// script.js

document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var formData = new FormData(event.target);

    fetch("php/login.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        if (result === "success") {
            Swal.fire({
                title: 'Login Berhasil!',
                icon: 'success',
                showCancelButton: false,
                confirmButtonText: 'OK'
            }).then((result) => {
                if (result.isConfirmed) {
					document.body.classList.toggle("show-popup");
					document.getElementById("login-btn").innerText = "Logout";
					document.getElementById("loginFormBtn").innerText = "Logout";
					document.getElementById("login-btn").removeEventListener("click", handleLogin); 
					document.getElementById("login-btn").addEventListener("click", handleLogout);
					window.location.href = "index.html";
                }
            });
        } else {
            Swal.fire({
                title: 'Login Gagal!',
                text: 'Username atau password salah.',
                icon: 'error',
                confirmButtonText: 'OK'
            });
        }
    })
    .catch(error => {
        console.error('Error:', error);
    });
});

function handleLogout() {
    Swal.fire({
        title: 'Anda akan Logout?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'No'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Logout Berhasil!',
                text: 'Anda akan logout.',
                icon: 'success',
                showConfirmButton: false,
                timer: 1500
            }).then(() => {
                document.getElementById("login-btn").innerText = "LOG IN";
                document.getElementById("login-btn").removeEventListener("click", handleLogout);
                document.getElementById("login-btn").addEventListener("click", handleLogin);
				var button = document.getElementById("cart-btn");
				button.disabled = !button.disabled;
            });
        }
    });
}

function validateAndSubmit() {
	var form = document.getElementById('purchaseForm');
	var isValid = form.checkValidity();

	if (isValid) {
		Swal.fire({
			title: 'Konfirmasi',
			text: 'Apakah Anda yakin ingin melanjutkan pembayaran?',
			icon: 'question',
			showCancelButton: true,
			confirmButtonText: 'Ya, Lanjutkan',
			cancelButtonText: 'Batal'
		}).then((result) => {
			if (result.isConfirmed) {
				Swal.fire({
					title: 'Payment Berhasil!',
					text: 'Pembayaran Anda berhasil diproses.',
					icon: 'success',
					confirmButtonText: 'OK'
				}).then(() => {
					document.body.classList.toggle("show-purchase");
				});
			}
		});
	} else {
		Swal.fire({
			title: 'Error!',
			text: 'Silakan lengkapi semua field sebelum melanjutkan pembayaran.',
			icon: 'error',
			confirmButtonText: 'OK'
		});
	}

	return false;
}

document.getElementById("signupForm").addEventListener("submit", function (event) {
	event.preventDefault();

	var xhr = new XMLHttpRequest();
	xhr.open("POST", "php/signup.php", true);
	xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

	var formData = new FormData(document.getElementById("signupForm"));
	
	xhr.onreadystatechange = function () {
		if (xhr.readyState === XMLHttpRequest.DONE) {
			if (xhr.status === 200) {
				var response = JSON.parse(xhr.responseText);

				if (response.success) {
					Swal.fire({
						title: 'Signup Successful!',
						text: 'You have successfully signed up.',
						icon: 'success',
						confirmButtonText: 'OK'
					}).then(() => {
						window.location.href = 'index.html';
					});
				} else {
					Swal.fire({
						title: 'Error!',
						text: 'Signup failed. Please try again.',
						icon: 'error',
						confirmButtonText: 'OK'
					});
				}
			} else {
				console.error('Signup request failed with status:', xhr.status);
			}
		}
	};

	var encodedFormData = Array.from(formData).map(function (pair) {
		return pair.map(encodeURIComponent).join('=');
	}).join('&');

	xhr.send(encodedFormData);
});

function destinasiBanten(){
	let data = [
		{
			id : 'btn01',
			title : 'Pantai Anyer',
			city : 'Banten',
			image : 'img/pantai-anyer.jpg',
			description : 'Lokasi dari pantai ini adalah Kecamatan Anyer, Serang, Banten. Karena sebagian besar wilayah di daerah ini adalah pantai, maka pantai-pantai di sepanjang kecamatan ini akrab disebut dengan Pantai Anyer. Pantai Anyer bukanlah pantai tunggal, melainkan kumpulan pantai-pantai yang membentang di sepanjang kawasan Anyer itu sendiri. Setidaknya, ada tujuh pantai yang ada di satu garis Pantai Anyer yaitu: Pantai Sambolo: Pantai ini yang paling cocok untuk Anda yang ingin melakukan olahraga air, berenang atau berselancar. Pantai Marbella: Letak pantai ini ada di depan Hotel Marbella. Pantai Cibeureum: Cari tempat untuk bersantai? Pilih saja pantai ini karena udaranya yang paling sejuk. Pantai Marina: Ada permainan air dan olahraga air yang ditawarkan di pantai ini. Variasinya juga lebih banyak dibandingkan Pantai Sambolo. Pantai Pasir Putih Florida: Pantai paling romantis karena hamparan pasirnya yang putih dan halus. Anda bisa jalan-jalan di pantai ini. Pantai Karang Bolong: Letaknya di Jalan Raya Anyer-Carita. Yang unik dari pantai ini adalah karang besar yang bolong alias berlubang karena proses alami terkena deburan ombak. Pantai Karang Suraga: Ombak di pantai ini tidak terlalu besar, cocok untuk anak-anak. Terdapat banyak warung-warung makanan enak di sepanjang tepi pantai ini.',
			open_gate : 'Kawasan wisata Anyer memiliki waktu operasional selama 24 jam setiap harinya.',
			ticket : 'Di kawasan wisata anyer terdapat beberapa pantai. Namun yang paling ramai di kunjungi adalah Pantai Sambolo Anyer. Harga tiket masuk ke kawasan pantai relatif mahal untuk ukuran tempat wisata pantai. Harga tiket masuk mulai dari 25.000 – 800.000 Rupiah tergantung dari paket wisata yang Anda ambil.'
		},
		{
			id : 'btn02',
			title : 'Taman Nasional Ujung Kulon',
			city : 'Banten',
			image : 'img/ujung-kulon.jpg',
			description : 'Gelar sebagai Natural World Heritage Site memang layak disandang Taman Nasional Ujung Kulon. Pasalnya, kawasan wisata ini menyuguhkan tiga ekosistem, yaitu daratan, laut, dan pantai. Wilayah daratan terdiri dari Gunung Honje, Semenanjung Kulon, serta dua pulau kecil. Sementara itu, area laut meliputi terumbu karang dan padang lamun. Kawasan yang tidak kalah menarik adalah pantainya. Di zona ini, Pengunjung bisa menikmati suasana hutan pantai dan mangrove. Eksosistem pesisir tersebut ditumbuhi beberapa jenis vegetasi, antara lain pes-caprae, katang-katang, jukut kiara, tarum laut, serta pandan bidur. Panorama Taman Nasional Ujung Kulon akan semakin menarik jika masuk ke area belantaranya. Pengunjung bisa melihat keunikan badak bercula satu, owa jawa, dan anjing hutan. Tak hanya itu, satwa endemik jenis burung, amfibi, serta insekta pun mendiami kawasan Ujung Kulon.',
			open_gate : 'Kawasan wisata Taman Nasionla Ujung Kulon memiliki waktu operasional selama 24 jam setiap harinya.',
			ticket : 'Supaya bisa masuk ke Taman Nasional Ujung Kulon, Anda harus membeli tiket masuk senilai Rp5.000-7.500 per orang. Biaya tersebut belum termasuk untuk kegiatan di sekitar area, seperti berkemah, menjelajahi hutan, atau memancing. Karena itu, persiapkan tenaga dan bujet secukupnya agar dapat menyusuri seluruh zona yang ditawarkan tempat wisata di Pandeglang ini.'
		},
		{
			id : 'btn03',
			title : 'Pantai Tanjung Lesung',
			city : 'Banten',
			image : 'img/tanjung-lesung.jpg',
			description : 'Tanjung Lesung merupakan sebuah pantai berpasir putih dan berombak kecil. Luas kawasan pantai dengan bentuk melengkung mirip lumpang penumbuk padi ini adalah sekitar 150 hektare. Beberapa bagian dari tempat wisata di Pandeglang ini ditumbuhi pepohonan hijau sehingga menciptakan perpaduan pantai yang indah. Di samping itu, tersedia jembatan kayu yang memanjang ke tengah laut sebagai tempat menikmati pemandangan. Tanjung Lesung memiliki kontur landai dengan garis pantai mencapai 15 km. Kondisi tersebut sangat menguntungkan karena pengunjung bisa melakukan berbagai macam kegiatan. Mulai dari duduk di tepi pantai, voli pantai, memancing, bermain banana boat, hingga menjajal jet ski. Tidak hanya itu, Anda pun diperbolehkan menyelam ke dasar laut untuk melihat keindahannya. Tertarik untuk berkunjung ke Tanjung Lesung? Anda dapat memulai perjalanan dari Kota Serang, Banten. Jika tidak ada hambatan, lama perjalanan hanya akan memakan waktu sekitar 2 jam dengan kendaraan pribadi. Pun bisa menaiki bus yang bertujuan ke Terminal Labuan. Dari sini, pengunjung harus menyewa ojek atau taksi untuk mengantar ke lokasi pantai.',
			open_gate : 'Objek wisata ini dibuka untuk wisatawan setiap hari. Jam bukanya pun selama 24 jam, sehingga pengunjung dapat menikmati banyak waktu di sini.',
			ticket : 'Meskipun berdiri resort mewah di dekatnya, namun tiket masuk objek wisata tetap murah. Untuk menikmati keindahan pantai, harga yang dipatok pun sesuai dengan yang ditawarkan yaitu 30.000. Harga parkir pun tidak terlampau mahal yaitu 5.000.'
		},
		{
			id : 'btn04',
			title : 'Pantai Sawarna',
			city : 'Banten',
			image : 'img/sawarna.jpg',
			description : 'Pantai Sawarna adalah sebuah pantai yang menghadap ke Samudera Hindia, sehingga mempunyai ombak khas pantai selatan yaitu berombak besar dan berarus kuat, menjadikannya sangat cocok untuk wisata selancar. Memang wisata selancar belum terlalu populer di Indonesia, tapi di luar negeri banyak sekali orang yang menyukai kegiatan air ini. Di Pantai Sawarna banyak wisatawan asing yang betah berlama-lama berada di sini untuk berselancar, dan juga berkunjung ke tempat wisata lain di Desa Sawarna. Pantai Sawarna yang mempunyai panjang 65 KM, dengan air laut yang jernih, pasir yang putih, berbukit hijau, dihiasi karang, dan tidak terlalu ramai pengunjung adalah pantai yang paling indah di Banten sehingga anda tidak perlu ragu untuk datang berkunjung dan menikmati pesona wisata yang tersembunyi ini. Berlokasi di sebuah desa pesisir selatan, Pantai Sawarna selalu dihubungkan dengan kisah sang penguasa laut selatan, Nyai Roro Kidul. Pantai Sawarna yang berjarak sekitar 150 KM dari kota Rangkasbitung banyak didatangi wisatawan yang berasal dari Bandung, Jakarta, dan sekitarnya karena dari kota-kota tersebut jaraknya tidak terlalu jauh. Selain itu jalanan menuju Pantai Sawarna juga sudah lumayan baik, dan terus diperbaiki sehingga bisa saya pastikan dalam waktu beberapa tahun ke depan, tempat wisata di Banten ini akan menjadi salah satu primadona wisata bagi warga Bandung, Jakarta, dan sekitarnya. Waktu perjalanan dari Jakarta menuju Pantai Sawarna adalah sekitar 7 jam dengan jarak tempuh sekitar 270 KM.',
			open_gate : 'Pantai terbuka untuk umum dan bisa dikunjungi setiap hari. Buka selama 24 jam.',
			ticket : 'Tiket masuk wisata pantai ini terbilang cukup murah. Cukup dengan beberapa ribu pengunjung sudah bisa menikmati keindahan kawasan pantai.'
		},
	]

	$.each(data, function(i, loc){
		$('#location').append(`
			<div class="col-md-6 col-sm-12">
				<div class="card">
					<a href="#">
				  		<img src="`+loc.image+`" class="card-img-top" alt="">
			  		</a>
				  	<div class="card-body">
				  		<a href="">
				    		<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
				    	</a>
				    		<p class="card-text">`+loc.description.slice(0,200)+`...</p>
				    	<a href="detail-banten.html" class="btn btn-primary">Baca lebih lanjut...</a>
				  	</div>
				</div>
			</div>
		`)
	})
}