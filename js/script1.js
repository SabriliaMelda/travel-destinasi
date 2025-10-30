function formatNumber(num) {
    return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1.")
}

function ApiTrip(){
	let lokasi = $("#lokasi").text();
	let daerah = $("#daerah").text();
	console.log(lokasi, daerah)
	$.ajax({
		async: true,
		crossDomain: true,
		url: "https://tripadvisor1.p.rapidapi.com/locations/search?location_id=1&limit=30&sort=relevance&offset=0&lang=id_US&currency=USD&units=km&query="+lokasi+" "+daerah+" Indonesia",
		method: "GET",
		headers: {
			"x-rapidapi-host": "tripadvisor1.p.rapidapi.com",
			"x-rapidapi-key": "a460231e1cmsh0f7f9dc0d4871a5p15f384jsn87f0d52e2034"
		},
		success : function(res){
			let idLokasi = res.data[1].result_object.location_id;
			$.ajax({
				async: true,
				crossDomain: true,
				url: "https://tripadvisor1.p.rapidapi.com/reviews/list?limit=5&currency=USD&lang=id_US&location_id="+idLokasi,
				method: "GET",
				headers: {
					"x-rapidapi-host": "tripadvisor1.p.rapidapi.com",
					"x-rapidapi-key": "a460231e1cmsh0f7f9dc0d4871a5p15f384jsn87f0d52e2034"
				},
				success : function(res){
					console.log(res)
					let review = res.data
					$.each(review, function(i, data){
						// formating tanggal
						var d = new Date(data.published_date);
						var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
						var dt = d.getUTCDate()+" "+months[d.getUTCMonth()]+" "+d.getFullYear();

						$('#review-list').append(`
							<div class="row" style="margin-top: 25px;">
								<div class="col-sm-3 col-3">
									<img src="`+data.user.avatar.small.url+`" class="img-fluid rounded-circle" alt="Responsive image" style="display: block; margin-left: auto; margin-right: auto;">
									<p class="text-center oswaldlight" style="font-size: 14px; margin-top: 5px;">`+data.user.username+`</p>
								</div>
								<div class="col-sm-9 col-9">
									<h4 style="font-size: 16px;">`+data.title+`</h4>
									<span><img src="https://static.tacdn.com/img2/ratings/traveler/ss`+data.rating+`.0.gif"></span>
									<span class="oswaldlight" style="font-size: 12px;">Reviewed `+dt+`</span>
									<p class="oswaldlight" style="font-size: 14px; margin-top: 10px;">`+data.text+`</p>
								</div>
								<div style="display: block; background: #FFFFFF; width: 90%; height: 2px; border-radius: 10px; margin-left: auto; margin-right: auto;"></div>
							</div>
						`)
					})
				}
			})
		}
	})
}

function destinasiBanten(){
	let data = [
		{
			title : 'Pantai Sembolo',
			city : 'Banten',
			image : 'img/pantai-sembolo.jpg',
			description : 'Pantai Sambolo merupakan salah satu destinasi pantai favorit di wilayah Serang, Banten. Pantai ini memiliki hamparan pasir putih yang luas dan hempasan ombak yang tidak terlalu besar. Lokasinya yang strategis juga menjadi salah satu daya tarik tempat wisata ini. Tidak hanya pemandangan yang eksotis, di Pantai Sambolo kamu juga bisa menikmati berbagai macam aktivitas olahraga air seperti ATV, speed boat, parasailing, hingga jet ski, lho Toppers!',
			open_gate : 'Kawasan wisata Anyer memiliki waktu operasional selama 24 jam setiap harinya.',
			ticket : 'Harga tiket masuk ke kawasan pantai relatif murah untuk ukuran tempat wisata pantai. Harga tiket masuk mulai dari 10.000 Rupiah. Meski harga tiket masuknya murah, Moms harus membayar biaya parkir sebesar Rp20.000 untuk motor dan Rp75.000 untuk mobil.'
		},
	]
		$.each(data, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-banten.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})
	
	let data1 = [
		{
			title : 'Pantai Cibeureum',
			city : 'Banten',
			image : 'img/pantaic.jpeg',
			description : 'Pantai Cibeureum merupakan salah satu pantai yang indah di daerah Anyer. Pantai ini memiliki pasir berwarna kecoklatan dengan deretan pohon kelapa yang memberikan keteduhan dari sinar matahari. Ombaknya relatif tenang sehingga anak-anak bisa bermain di pantai dengan aman. Pantainya juga bersih dan tidak terlalu ramai sehingga pengunjung akan betah berlama-lama disini.',
			open_gate : 'Pantai Cibeureum memiliki waktu operasional selama 24 jam setiap harinya.',
			ticket : 'Harga Tiket Masuk Roda Dua: Rp 20.000/orang, Harga Tiket Masuk Roda Empat: Rp 50.000/orang, Biaya Berkemah: Rp 150.000/5 orang, Biaya Berkemah: Rp 10.000/orang (Jika lebih dari 10 orang)'
		},
	]
		$.each(data1, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-hutan.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})

	let data2 = [
			{
			title : 'Pulau Dua',
			city : 'Banten',
			image : 'img/dua.jpg',
			description : 'Pulau Dua atau Pulau Burung menjadi destinasi wisata alam di Banten favorit para wisatawan karena di cagar alam seluas 30 Ha ini merupakan rumah bagi banyak burung. Setiap tahunnya, sekitar 60 jenis burung dari berbagai negara akan datang ke pulau ini, tepatnya pada bulan April hingga Agustus. Selain itu, di objek wisata di Banten ini juga terdapat berbagai macam jenis ikan laut, serta memiliki laut yang begitu indah.',
			open_gate : 'Pulau Dua memiliki waktu operasional selama 24 jam setiap harinya.',
			ticket : 'Harga mulai dari Rp 5.000'
		},
	]
		$.each(data2, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-dua.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})

	let data3 = [
			{
			title : 'Cagar Alam Krakatau',
			city : 'Banten',
			image : 'img/alam.jpg',
			description : 'Cagar Alam Krakatau terletak di pulau vulkanik hasil erupsi Gunung Krakatau berlokasi di Selat Sunda. Untuk mencapai tempat ini, kamu dapat menggunakan speedboat dari Pelabuhan Merak, Banten. Dalam cagar alam ini hidup berbagai macam flora dan fauna unik. Sejumlah hewan yang akan sering kamu temui di cagar alam ini adalah ular, kadal, penyu laut, dan kelelawar',
			open_gate : 'Cagar Alama Krakatau memiliki waktu operasional selama 24 jam setiap harinya.',
			ticket : 'Untuk bisa memasuki kawasan Cagar Alam Krakatau, pengunjung akan perlu membayar biaya SIMAKSI. Biaya ini terbilang mahal karena merupakan donasi untuk pengelolaan cagar alam. Ada juga jasa tur pariwisata yang menyediakan biaya paket kegiatan. Namun, tur ini hanya bisa ketika status Krakatau sedang aman. Harga Rp1.000.000'
		},
	]
		$.each(data3, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-cagar.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})
}

function destinasiJakarta(){
	let data = [
		{
			title : 'Monumen Nasional',
			city : 'Jakarta',
			image : 'img/monas.jpg',
			description : 'Monumen Nasional atau yang populer disebut Monas merupakan monumen peringatan yang memiliki tinggi 132 meter atau sekitar 433 kaki dan dibangun diarea seluas 80 Hektar. Monas sendiri memiliki keindahan yang terletak di bagian puncak tugu karena terdapat lidah api yang dilapisi oleh lembaran emas yang menggambarkan sebuah semangat perjuangan Bangsa Indonesia yang menyala-nyala layaknya api.',
			open_gate : 'Kawasan Monas buka pukul 06.00 WIB-16.00 WIB · Tugu Monas buka pukul 08.00 WIB-16.00 WIB (Loket tutup pukul 15.00 WIB).',
			ticket : 'Kunjungan Museum dan Cawan: - Rp2.000,00 (Anak/Pelajar) - Rp3.000,00 (Mahasiswa) - Rp5.000,00 (Dewasa/Umum), Kunjungan hingga Puncak: - Rp4.000,00 (Anak/Pelajar) - Rp8.000,00 (Mahasiswa) - Rp15.000,00 (Dewasa/Umum)'
		},
	]
		$.each(data, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-monas.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})
	
	let data1 = [
		{
			title : 'Taman Mini Indonesia Indah',
			city : 'Jakarta',
			image : 'img/tmii.jpg',
			description : 'Taman Mini Indonesia Indah atau yang biasa disingkat dengan TMII adalah salah satu tempat wisata yang terletak di Jakarta Timur. Dibangun di atas tanah seluas 150 hektar, Taman Mini Indonesia Indah adalah salah satu taman rekreasi terbesar di Indonesia. Taman Mini Indonesia Indah merupakan sebuah taman rekreasi yang berisi gambaran kebudayaan nusantara. Di sini, Anda bisa melihat sebuah danau dengan miniatur kepulauan Indonesia dari Sabang sampai Merauke. Tak hanya itu, masih ada banyak kebudayaan khas tiap provinsi di Indonesia yang dipamerkan di sini mulai dari tarian daerah, pakaian adat, rumah ibadah tiap agama resmi di Indonesia, berbagai museum dan lain-lain. TMII Rencana pembangunan diawali dari pertemuan di rumah Soeharto, mantan presiden Indonesia, di Jalan Cendana Nomor 8, Jakarta, pada tanggal 13 Maret 1970. Dalam pertemuan tersebut, Siti Hartinah atau yang lebih dikenal dengan panggilan Ibu Tien yang merupakan istri mantan Presiden Soeharto mengusulkan akan dibangun sebuah lokasi yang memuat wisata budaya untuk membangkitkan kebanggaan rakyat Indonesia terhadap budaya nusantara. Kemudian dimulailah proyek miniatur Indonesia ‘Indonesia Indah’ di bawah Yayasan Harapan Indah. Pembangunan dimulai pada tahun 1972 dan pada tanggal 20 April 1975, TMII resmi dibuka. Pada tahun 1991, dibuat maskot untuk tempat wisata ini berupa tokoh wayang Hanoman yang diberi nama NITRA (Anjani Putra).',
			open_gate : 'JAM OPERASIONAL DAN HARGA TIKET. Senin - Minggu. 06.00 - 20.00 WIB.',
			ticket : 'TMII menyediakan berbagai fasilitas hiburan yang menarik untuk dikunjungi. Pihak TMII juga menerapkan harga tiket yang berbeda-beda pada setiap tempat hiburan.'
		
		},
	]
		$.each(data1, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-taman.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})

	let data2 = [
			{
				title : 'Dunia Fantasi',
				city : 'Jakarta',
				image : 'img/dufan.jpg',
				description : 'Dunia Fantasi adalah taman hiburan keluarga di area Taman Impian Jaya Ancol. Taman ini menawarkan beragam wahana, mulai dari yang menegangkan seperti Tornado, Halilintar dan Hysteria, hingga yang cocok untuk semua umur seperti Rumah Miring, Poci-Poci, Turangga Rangga, dan Pontang-Pontang. Tempat wisata di Jakarta ini juga menawarkan wahana dengan tema khusus, misalnya Ice Age Arctic Adventure, Treasureland, Dufan Glow, Fantasy Lights: Magic of Dufan, dan Hello Kitty Adventure. Efek suara, cahaya, dan penampilan dari robot animatronik serta aktor akan membuat wahana-wahana ini semakin meriah. Tiket untuk wahana-wahana bertema ini bisa dipesan secara online, untuk menghindari antrean.',
				open_gate : 'Senin-Jumat: 10.00-17.00 WIB; Sabtu, Minggu, dan hari libur nasional: 10.00-17.00 WIB.',
				ticket : 'Dufan membanderol harga tiket masuk reguler senilai Rp 295.000 saat weekday dan weekend.'
			
			},
	]
		$.each(data2, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-dufan.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})

	let data3 = [
			{
			title : 'Kebun Binatang Ragunan',
			city : 'Jakarta',
			image : 'img/ragunan.jpg',
			description : 'Pencinta satwa liar dan alam harus menuju ke Kebun Binatang Ragunan yang tersebar di lahan seluas 185 hektar dan menawarkan lebih dari 3.600 spesies. Di antara tempat terbaik untuk dikunjungi di dekat Jakarta , kebun binatang ini juga merupakan rumah bagi hewan dari belahan dunia lain, serta beberapa bunga dan tanaman asli yang pasti akan mempesona Anda dengan keindahannya',			
			open_gate : 'Kebun Binatang Ragunan buka setiap Selasa-Minggu, mulai pagi hingga sore, tepatnya pukul 07.00-16.00 WIB. Sementara setiap Senin, tempat wisata yang dikelola Dinas Pertamanan dan Hutan Kota DKI ini tutup atau libur satwa.',
			ticket : 'UHarga tiket masuk Kebun Binatang Ragunan tergolong sangat terjangkau untuk masyarakat Jakarta dan sekitarnya.'
		},
	]
		$.each(data3, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-ragunan.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})
}

function destinasiJabar(){
	let data = [
		{
			title : 'Curug Cikaso',
			city : 'Jawa Barat',
			image : 'img/curug.png',
			description : 'Air Terjun Cikaso, adalah merupakan salahsatu air terjun yang terletak di selatan Kabupaten Sukabumi. Air terjun ini juga dikenal sebagai Curug Luhur, tetapi nama Curug Cikaso lebih dikenal masyarakat sekitar dikarenakan aliran airnya berasal dari anak Sungai Cikaso yaitu Sungai Cicurug.',
			open_gate : 'Jam Buka: 06.00 - 17.00',
			ticket : 'Harga Tiket Masuk: Rp5.000-Rp65.000'
		},
	]
		$.each(data, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-curug.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})
	
	let data1 = [
		{
			title : 'Taman Hutan Raya Ir. H. Juanda',
			city : 'Jawa Barat',
			image : 'img/taman.png',
			description : 'Taman Hutan Raya Djuanda merupakan kawasan hutan konservasi yang terletak di Kota Bandung. Orang Bandung pasti udah tau banget wisata yang satu ini ya?',
			open_gate : 'Jam Buka: 08.00 - 16.00 WIB',
			ticket : 'Untuk bisa masuk dan berkeliling setiap wisatawan wajib membayar biaya tiket masuk Tahura Djuanda. Harga tiket masuk Taman Hutan Raya Djuanda sebesar Rp17.000.'
		},
	]
		$.each(data1, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-tamanh.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})

	let data2 = [
			{
			title : 'Green Canyon Pangandaran',
			city : 'Jawa Barat',
			image : 'img/green-canyon.jpg',
			description : 'Salah satu wisata alam Jawa Barat yang paling menarik wisatawan adalah Green Canyon Pangandaran. Kawasan dengan ekosistem batuan kapur yang berpori ini punya keanekaragaman hayati dan kekayaan ekosistem yang sangat indah dan alami. Salah satu ciri yang sangat menonjol dari Green Canyon adalah memiliki banyak gua dari hasil proses bentukan alam dengan pemandangan yang unik. Selain itu, Green Canyon juga memiliki perairan yang masih sangat jernih, berwarna biru kehijauan yang sangat memanjakan mata.',
			open_gate : 'Jam operasional Green Canyon saat weekday mulai pukul 07.30 WIB-16.00 WIB, namun khusus Jumat pukul 13.00-16.00 WIB.',
			ticket : 'Harga masuk ke objek wisata Green Canyon hanya Rp 10 ribu. Namun, jika ingin menikmati wahana body rafting, Green Canyon cukup terjangkau karena double dengan sewa perahu dengan short time track Rp 200 ribu dan long time track Rp 225 ribu.'
		},
	]
		$.each(data2, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-green.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})

	let data3 = [
			{
			title : 'Kebun Raya Cibodas',
			city : 'Jawa Barat',
			image : 'img/cibodas.png',
			description : 'Kebun Raya Cibodas merupakan destinasi wisata alam yang bisa kamu kunjungi untuk mengisi libuan akhir pekanmu. Wisata yang satu ini terletak di kawasan hutan Gunung Gede Pangrango dengan ketinggian sekitar 1.300 sampai 1.425 di atas permukaan laut. Luas dari kebun ini sekitar 85 hektar, dan suhu rata-rata sekitar 20 derajat celcius. Daya Tarik tersendiri dari kawasan ini adalah Taman Sakura. Biasanya pohon Sakura hanya bisa hidup di negara yang memiliki 4 musim. Tapi ajaibnya, pohon Sakura ini bisa tumbuh dengan subur disini. Hal ini terjadi karena kawasan Cibodas ini berada di atas ketinggian 1.500 mdpl dengan cuaca yang cenderung sejuk.',
			open_gate : 'Di mana jam operasional dari Kebun Raya Cibodas untuk hari Senin sampai Jumat adalah pukul 08:00 WIB sampai pukul 16:00 WIB. Akan tetapi, untuk akhir pekan dan hari libur nasional Kebun Raya Cibodas buka lebih pagi, yaitu pukul 07:00 WIB sampai pukul 16:00 WIB.',
			ticket : 'Untuk tiket masuk pegunjung dalam negeri dan luar negeri pada saat weekday adalah Rp15.500 saja. Sementara itu, pada saat weekend adalah Rp25.500. Untuk parkir kendaraan roda dua Rp5.000 dan kendaraan roda empat Rp35.000.'
		},
	]
		$.each(data3, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-cibodas.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})
}

function destinasiJateng(){
	let data = [
		{
			title : 'Lawang Sewu',
			city : 'Jawa Tengah',
			image : 'img/lawang.jpg',
			description : 'Lawang Sewu adalah salah satu landmark Kota Semarang. Dibangun pada 1904, bangunan cagar budaya dengan arsitektur khas Belanda ini berusia lebih dari 100 tahun. Bangunan yang juga pernah digunakan sebagai kantor pusat Perusahaan Kereta Api Hindia Belanda. Setelah kemerdekaan kemudian digunakan sebagai kantor Djawatan Kereta Api RI dan kini dikelola PT KAI. Dimanfaatkan sebagai obyek pariwisata mulai tahun 2005, Lawang Sewu mengundang tingginya antusiasme wisatawan. Jumlah pengunjung selama tahun 2018 mencapai ratusan ribu orang.',
			open_gate : 'Wisatawan bisa berkunjung ke sini setiap hari. Obyek wisata ini buka mulai dari jam 8 pagi hingga jam 08.00 malam.',
			ticket : 'Pengunjung yang berwisata ke bangunan bergaya arsitektur Belanda ini akan dikenakan tiket masuk. Harga tiket masuk ke area ini cukup murah mulai dari Rp10.000 – Rp30.000.'
		},
	]
		$.each(data, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-lawang.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})
	
	let data1 = [
		{
			title : 'Saloka Theme Park',
			city : 'Jawa Tengah',
			image : 'img/saloka.jpg',
			description : 'Saloka Theme Park Semarang merupakan salah satu destinasi wisata Pesona Indonesia yang diwujudkan dalam bentuk taman rekreasi tematik keluarga dengan konsep kearifan lokal. Nama tempat wisata yang berdiri diatas lahan seluas 12 Hektar ini terinspirasi dari legenda Rawa Pening, suatu kawasan yang jaraknya dekat dengan Saloka Theme Park ini. Dengan nama tersebut dan legenda yang ada, tempat ini berharap mampu memberikan kecerian tiada habisnya yang ditampilkan dalam bentuk maskot naga yang bernama “Loka”.',
			open_gate : 'Saloka Semarang buka setiap hari dari Senin-Minggu. Namun, tempat wisata ini menerapkan jam operasional yang berbeda untuk hari kerja (weekday) dan hari libur atau akhir pekan (weekend). Senin-Kamis: 10.00 - 18.00 WIB, Jumat: 12.00 - 20.00 WIB, Sabtu dan Minggu: 10.00-20.00 WIB',
			ticket : 'Reguler ticket weekday (tiket terusan weekday Saloka Theme Park, bebas menaiki semua wahana): Rp120 ribu per orang. Reguler ticket weekend (tiket terusan weekday Saloka Theme Park, bebas menaiki semua wahana): Rp150 ribu per orang. Rombongan weekday (25 orang): Rp96 ribu per orang. Rombongan weekend (25 orang): Rp120 ribu per orang. Saloka at Night (Tiket wahana terusan Saloka Themer Park dengan special show mulai pukul 16.00 WIB): Rp80 ribu per orang.'
		
		},
	]
		$.each(data1, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-saloka.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})

	let data2 = [
			{
				title : 'Museum Kereta Api Ambarawa',
				city : 'Jawa Tengah',
				image : 'img/ambarawa.png',
				description : 'Tempat wisata menarik tak cuma berada di pusat kota saja, di luar pusat Kota Semarang juga masih menyimpan tempat wisata yang patut dikunjungi. Salah satunya adalah Museum Kereta Api Ambarawa ini. Museum ini dulunya merupakan stasiun kereta api yang fungsinya kini dialihkan sebagai museum.',
				open_gate : 'Museum buka mulai pukul 08.00-16.00 WIB.',
				ticket : 'Harga tiket masuk Museum Kereta Api Ambarawa mulai dari Rp10.000 hingga Rp100.000.'
			
			},
	]
		$.each(data2, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-museum.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})

	let data3 = [
			{
			title : 'Taman Bunga Celosia',
			city : 'Jawa Tengah',
			image : 'img/bunga.jpg',
			description : 'Namanya memang Taman Bunga Celosia, tapi taman ini memiliki bunga lain seperti hebras, lavender, ataupun krisan. Taman ini memiliki tiga area yang berlokasi di kaki Gunung Ungaran. Tidak hanya taman bunga, ada juga tempat hiburan lain seperti Celosia Happy & Fun dan Museum Selfie Celosia.',			
			open_gate : 'Sementara jam buka Taman Bunga Celosia adalah setiap hari mulai pukul 08.00-17.00 WIB.',
			ticket : 'Harga tiket Taman Bunga Celosia untuk hari biasa adalah Rp 20.000 per orang, sementara untuk akhir pekan Rp 25.000 per orang.'
		},
	]
		$.each(data3, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-bunga.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})
}

function destinasiJogja(){
	let data = [
		{
			title : 'Candi Borobudur',
			city : 'Yogyakarta',
			image : 'img/candi.jpg',
			description : 'Candi Borobudur adalah sebuah candi Buddha yang terletak di Borobudur, Magelang, Jawa Tengah, Indonesia. Candi ini terletak kurang lebih 100 km di sebelah barat daya Semarang, 86 km di sebelah barat Surakarta, dan 40 km di sebelah barat laut Yogyakarta. ',
			open_gate : 'Candi Borobudur buka setiap hari pk 07:00 sampai pk 17:00.',
			ticket : 'tiket Reguler untuk wisatawan lokal, yakni: Dewasa (>10 tahun): Rp 50.000, Anak (3-10 tahun): Rp 25.000, Anak <3 tahun tidak dikenakan biaya. Sedangkan, regular ticket untuk wisatawan asing, yakni: Adult (>10 tahun): USD 25 (Rp 325.000), Child (3-10 tahun): USD 15 (Rp 225.000), Children under 3 years old are not charged'
		},
	]
		$.each(data, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-candi.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})
	
	let data1 = [
		{
			title : 'Candi Prambanan',
			city : 'Yogyakarta',
			image : 'img/pramb.jpg',
			description : 'Candi Prambanan adalah candi Hindu terbesar di Indonesia. Dikutip dari situs Candi Prambanan, meski belum bisa dipastikan kapan dan atas perintah siapa candi tersebut dibangun, berdasarkan isi Prasasti Syiwagrha kuat dugaan Candi Prambanan dibangun sekitar pertengahan abad ke-9 oleh raja dari Wangsa Sanjaya, yaitu Raja Balitung Maha Sambu.',
			open_gate : 'Operasional tiket masuk candi yang berlokasi di Kabupaten Sleman ini adalah pukul 06.30-17.00 WIB. Namun, gerbang parkir sudah dibuka mulai pukul 06.00-16.30 WIB. Sementara kunjungan di Pelataran atau Halaman Candi Prambanan adalah pukul 07.00-17.30 WIB. Pada pukul 18.00 area candi sudah dikosongkan dari pengunjung atau clear area.',
			ticket : 'Harga tiket tersebut sudah termasuk premi asuransi sebesar Rp 500 per orang: Harga tiket masuk usia 10 tahun ke atas: Rp 50.000 per orang Harga tiket masuk usia 3-10 tahun: Rp 25.000 Harga tiket masuk rombongan (minimal 20 orang): Rp 25.000 Harga tiket rombongan paket Prambanan, Plaosan, dan Sojiwan: Rp 30.000'
		},
	]
		$.each(data1, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-candii.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})

	let data2 = [
			{
			title : 'Pantai Parangtritis',
			city : 'Yogyakarta',
			image : 'img/pantaii.jpg',
			description : 'Pantai Parangtritis merupakan destinasi wisata pantai yang populer di antara pantai-pantai lainnya di Yogyakarta. Pantai yang terkenal dengan mitos Nyi Roro Kidul tersebut berjarak 25 kilometer dari pusat kota. Objek wisata ini menjadi salah satu yang mendapat kunjungan tertinggi di Yogyakarta.',
			open_gate : 'Jam Buka: 24 Jam',
			ticket : 'Untuk memasuki kawasan pantai yang cukup populer di Yogyakarta ini pengunjung tidak perlu mengeluarkan biaya mahal. Harga tiket masuk hanya Rp10.000.'
		},
	]
		$.each(data2, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-pantaii.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})

	let data3 = [
			{
			title : 'Taman Pintar',
			city : 'Yogyakarta',
			image : 'img/tamann.jpg',
			description : 'Taman Pintar Yogyakarta adalah wahana wisata yang terdapat di pusat Kota Yogyakarta, tepatnya di Jalan Panembahan Senopati No. 1-3, Yogyakarta, di kawasan Benteng Vredeburg. Taman ini memadukan tempat wisata rekreasi maupun edukasi dalam satu lokasi. ',
			open_gate : 'Jam buka Taman Pintar Yogyakarta adalah 08.30-16.00. Namun, untuk beberapa wahana seperti Planetarium, dibuka mulai pukul 09.30 untuk hari Senin-Jumat dan 08.45 untuk Sabtu-Minggu.',
			ticket : 'Tiket masuk Taman Pintar Yogyakarta cukup variatif, yaitu Rp3.000-Rp45.000.'
		},
	]
		$.each(data3, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-tamanp.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})
}

function destinasiJatim(){
	let data = [
		{
			title : 'Taman Nasional Bromo Tengger Semeru',
			city : 'Jawa Timur',
			image : 'img/sem.jpg',
			description : 'Taman Nasional Bromo Tengger Semeru terletak di wilayah administratif Kabupaten Pasuruan, Kabupaten Malang, Kabupaten Lumajang dan Kabupaten Probolinggo. Daya tarik taman nasional ini adalah jajaran gunung seperti Semeru, Bromo, Batok, dan masih banyak gunung lainnya.',
			open_gate : 'Kawasan Taman Nasional Bromo Tengger Semeru buka 24 jam',
			ticket : 'Harga tiket ke Bromo Tengger Semeru cukup terjangkau. Pasalnya, harga untuk pelancong dalam negeri hanya dikenakan biaya sebesar Rp29.000 pada weekday dan Rp34.000 untuk weekend. '
		},
	]
		$.each(data, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-nasional.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})
	
	let data1 = [
		{
			title : 'Taman Nasional Baluran',
			city : 'Jawa Timur',
			image : 'img/bal.jpeg',
			description : 'Taman Nasional Baluran berada di wilayah Kabupaten Situbondo dan Banyuwangi. Tempat wisata di Jawa Timur ini memiliki luas total 250 km² menjadikannya taman nasional terkecil di wilayah Jawa Timur. Daya tarik dari Baluran adalah padang savana yang mendominasi wilayahnya.',
			open_gate : 'Taman Nasional Baluran buka setiap hari mulai pukul 07.30-16.30 WIB.',
			ticket : 'Wisatawan nusantara Rp 16.000 saat hari kerja dan Rp 18.500 saat hari libur Wisatawan mancanegara Rp 165.000 saat hari kerja dan Rp 240.000 saat hari libur Biaya kendaraan roda 2 adalah Rp 5.000 saat hari kerja dan hari libur Biaya kendaraan roda 4 adalah Rp 10.000 saat hari kerja dan hari libur Biaya kendaraan roda 6 adalah Rp 50.000 saat hari kerja dan hari libur'
		
		},
	]
		$.each(data1, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-baluran.html">...Baca lebih lanjut</a></p>
						</div>
					</div>
				</div>
			`)
		})

	let data2 = [
			{
				title : 'Museum Angkut Malang',
				city : 'Jawa Timur',
				image : 'img/gam.jpg',
				description : 'Museum Angkut merupakan museum transportasi dan tempat wisata modern yang terletak di Kota Batu, Jawa Timur, sekitar 20 km dari Kota Malang. Museum ini terletak di kawasan seluas 3,8 hektar di lereng Gunung Panderman dan memiliki lebih dari 300 koleksi jenis angkutan tradisional hingga modern. ',
				open_gate : 'Museum Angkut buka setiap hari. Jam buka Museum Angkut adalah pukul 12.00 hingga 20.00 WIB.',
				ticket : 'Tiket Museum Angkut sebesar Rp 110.000 per orang. Dengan harga tiket sebesar itu, pengunjung bisa puas mengenal dan mengetahui ratusan koleksi kendaraan klasik di sini. Selain itu, pengunjung juga bisa benar-benar menikmati sensasi mengendarai mobil superhero. '
			
			},
	]
		$.each(data2, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-malang.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})

	let data3 = [
			{
			title : 'Jatim Park 1',
			city : 'Jawa Timur',
			image : 'img/park.jpg',
			description : 'Jatim Park 1 Malang adalah Taman Hiburan dengan Tema Pameran adat budaya Indonesia yang dilengkapi pembelajaran Science Center yang termasuk salah satu pionir berdirinya hiburan atraktif (Theme Park) yang ada di provinsi Jawa Timur. Jatim Park 1 ini lebih populer sebagai tempat wisata di Malang dari semua destinasi di Batu. Pasalnya sebelum berdiri, kota ini merupakan bagian wilayah Kabupaten Malang.',			
			open_gate : 'Untuk jam operasional Jatim Park 1 dibuka setiap hari Senin-Minggu, mulai pukul 08.30 sampai dengan 16.30 waktu setempat. Loket tiket masuk akan ditutup mulai pukul 15.30.',
			ticket : 'Untuk harga tiket masuk Jatim Park 1 menyediakan berbagai paket harga tiket, berikut ini besaran tiket masuk wahana Jatim park 1 Malang: Hari biasa: Rp 75.000 Akhir pekan ( jumat-minggu) : Rp 120.000 (sudah termasuk tiket ke museum tubuh) Paket terusan hari biasa untuk Jatim Park Satu dan museum tubuh di hari biasa (senin-kamis) : Rp 91.000 Paket sakti untuk masuk 2 hari : Rp 375.000 Paket super sakti untuk masuk 3 hari: Rp 450.000'
		}, 
	]
		$.each(data3, function(i, loc){
			$('#location').append(`
				<div class="col-md-6 col-sm-12">
					<div class="card">
							<img src="`+loc.image+`" class="card-img-top" alt="">
						<div class="card-body">
								<h5 class="card-title">`+loc.title+` - `+loc.city+`</h5>
							</a>
								<p class="card-text">`+loc.description.slice(0,200)+`<a href="detail-park.html">...Baca lebih lanjut</a></p>
						</div>
				</div>
			</div>
		`)
	})
}

$(document).ready(function(){
	ApiTrip();
})