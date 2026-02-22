// 1. A small sample of your vocabulary data
const vocabList = [
    // A
    { hanzi: "啊", pinyin: "a", pinyinTones: "a / ā", meaning: "Ah (kata seru)" },
    { hanzi: "矮", pinyin: "ai", pinyinTones: "ǎi", meaning: "Pendek (tinggi badan)" },
    { hanzi: "愛", pinyin: "ai", pinyinTones: "ài", meaning: "Cinta / Suka" },
    { hanzi: "安靜", pinyin: "anjing", pinyinTones: "ānjìng", meaning: "Tenang / Sepi" },

    // B
    { hanzi: "八", pinyin: "ba", pinyinTones: "bā", meaning: "Delapan" },
    { hanzi: "吧", pinyin: "ba", pinyinTones: "ba", meaning: "Kan? / Deh (partikel)" },
    { hanzi: "爸爸", pinyin: "baba", pinyinTones: "bàba", meaning: "Ayah / Papa" },
    { hanzi: "百", pinyin: "bai", pinyinTones: "bǎi", meaning: "Ratus" },
    { hanzi: "百貨公司", pinyin: "baihuogongsi", pinyinTones: "bǎihuò gōngsī", meaning: "Toserba / Mall" },
    { hanzi: "白色", pinyin: "baise", pinyinTones: "báisè", meaning: "Warna putih" },
    { hanzi: "白", pinyin: "bai", pinyinTones: "bái", meaning: "Putih" },
    { hanzi: "班", pinyin: "ban", pinyinTones: "bān", meaning: "Kelas" },
    { hanzi: "半", pinyin: "ban", pinyinTones: "bàn", meaning: "Setengah" },
    { hanzi: "辦法", pinyin: "banfa", pinyinTones: "bànfǎ", meaning: "Cara / Metode" },
    { hanzi: "幫", pinyin: "bang", pinyinTones: "bāng", meaning: "Membantu" },
    { hanzi: "幫忙", pinyin: "bangmang", pinyinTones: "bāngmáng", meaning: "Membantu / Menolong" },
    { hanzi: "辦公室", pinyin: "bangongshi", pinyinTones: "bàngōngshì", meaning: "Kantor" },
    { hanzi: "棒球", pinyin: "bangqiu", pinyinTones: "bàngqiú", meaning: "Bisbol" },
    { hanzi: "報紙", pinyin: "baozhi", pinyinTones: "bàozhǐ", meaning: "Koran" },
    { hanzi: "包子", pinyin: "baozi", pinyinTones: "bāozi", meaning: "Bakpao" },
    { hanzi: "杯", pinyin: "bei", pinyinTones: "bēi", meaning: "Gelas (kata satuan)" },
    { hanzi: "北", pinyin: "bei", pinyinTones: "běi", meaning: "Utara" },
    { hanzi: "杯子", pinyin: "beizi", pinyinTones: "bēizi", meaning: "Gelas / Cangkir" },
    { hanzi: "本", pinyin: "ben", pinyinTones: "běn", meaning: "Jilid (kata satuan buku)" },
    { hanzi: "本來", pinyin: "benlai", pinyinTones: "běnlái", meaning: "Awalnya / Semula" },
    { hanzi: "筆", pinyin: "bi", pinyinTones: "bǐ", meaning: "Pena / Alat tulis" },
    { hanzi: "比", pinyin: "bi", pinyinTones: "bǐ", meaning: "Dibandingkan / Daripada" },
    { hanzi: "邊", pinyin: "bian", pinyinTones: "biān", meaning: "Sisi / Sebelah" },
    { hanzi: "錶", pinyin: "biao", pinyinTones: "biǎo", meaning: "Jam tangan" },
    { hanzi: "表演", pinyin: "biaoyan", pinyinTones: "biǎoyǎn", meaning: "Pertunjukan" },
    { hanzi: "別的", pinyin: "biede", pinyinTones: "biéde", meaning: "Yang lain" },
    { hanzi: "別人", pinyin: "bieren", pinyinTones: "biérén", meaning: "Orang lain" },
    { hanzi: "比較", pinyin: "bijiao", pinyinTones: "bǐjiào", meaning: "Lebih / Membandingkan" },
    { hanzi: "冰淇淋", pinyin: "bingqilin", pinyinTones: "bīngqílín", meaning: "Es krim" },
    { hanzi: "比賽", pinyin: "bisai", pinyinTones: "bǐsài", meaning: "Pertandingan" },
    { hanzi: "畢業", pinyin: "biye", pinyinTones: "bìyè", meaning: "Lulus" },
    { hanzi: "鼻子", pinyin: "bizi", pinyinTones: "bízi", meaning: "Hidung" },
    { hanzi: "博物館", pinyin: "bowuguan", pinyinTones: "bówùguǎn", meaning: "Museum" },
    { hanzi: "部", pinyin: "bu", pinyinTones: "bù", meaning: "Bagian (kata satuan film)" },
    { hanzi: "不", pinyin: "bu", pinyinTones: "bù", meaning: "Tidak" },
    { hanzi: "不錯", pinyin: "bucuo", pinyinTones: "búcuò", meaning: "Bagus / Lumayan" },
    { hanzi: "不好意思", pinyin: "buhaoyisi", pinyinTones: "bùhǎoyìsi", meaning: "Maaf / Permisi" },
    { hanzi: "不客氣", pinyin: "bukeqi", pinyinTones: "bú kèqi", meaning: "Sama-sama" },
    { hanzi: "不要", pinyin: "buyao", pinyinTones: "bùyào", meaning: "Jangan" },
    { hanzi: "不舒服", pinyin: "bushufu", pinyinTones: "bù shūfu", meaning: "Tidak enak badan" },

    // C
    { hanzi: "菜", pinyin: "cai", pinyinTones: "cài", meaning: "Masakan / Sayur" },
    { hanzi: "菜單", pinyin: "caidan", pinyinTones: "càidān", meaning: "Menu" },
    { hanzi: "參觀", pinyin: "canguan", pinyinTones: "cānguān", meaning: "Mengunjungi" },
    { hanzi: "參加", pinyin: "canjia", pinyinTones: "cānjiā", meaning: "Mengikuti / Berpartisipasi" },
    { hanzi: "餐廳", pinyin: "canting", pinyinTones: "cāntīng", meaning: "Restoran" },
    { hanzi: "廁所", pinyin: "cesuo", pinyinTones: "cèsuǒ", meaning: "Toilet" },
    { hanzi: "茶", pinyin: "cha", pinyinTones: "chá", meaning: "Teh" },
    { hanzi: "查", pinyin: "cha", pinyinTones: "chá", meaning: "Memeriksa / Mencari" },
    { hanzi: "差不多", pinyin: "chabuduo", pinyinTones: "chàbùduō", meaning: "Hampir / Kira-kira" },
    { hanzi: "長", pinyin: "chang", pinyinTones: "cháng", meaning: "Panjang" },
    { hanzi: "場", pinyin: "chang", pinyinTones: "chǎng", meaning: "Kata satuan untuk konser" },
    { hanzi: "常", pinyin: "chang", pinyinTones: "cháng", meaning: "Sering" },
    { hanzi: "唱歌", pinyin: "changge", pinyinTones: "chànggē", meaning: "Bernyanyi" },
    { hanzi: "超級市場", pinyin: "chaojishichang", pinyinTones: "chāojí shìchǎng", meaning: "Supermarket" },
    { hanzi: "成績", pinyin: "chengji", pinyinTones: "chéngjī", meaning: "Nilai / Prestasi" },
    { hanzi: "城市", pinyin: "chengshi", pinyinTones: "chéngshì", meaning: "Kota" },
    { hanzi: "車站", pinyin: "chezhan", pinyinTones: "chēzhàn", meaning: "Stasiun" },
    { hanzi: "車子", pinyin: "chezi", pinyinTones: "chēzi", meaning: "Mobil / Kendaraan" },
    { hanzi: "吃", pinyin: "chi", pinyinTones: "chī", meaning: "Makan" },
    { hanzi: "遲到", pinyin: "chidao", pinyinTones: "chídào", meaning: "Terlambat" },
    { hanzi: "出", pinyin: "chu", pinyinTones: "chū", meaning: "Keluar" },
    { hanzi: "穿", pinyin: "chuan", pinyinTones: "chuān", meaning: "Memakai (pakaian)" },
    { hanzi: "床", pinyin: "chuang", pinyinTones: "chuáng", meaning: "Tempat tidur" },
    { hanzi: "窗戶", pinyin: "chuanghu", pinyinTones: "chuānghù", meaning: "Jendela" },
    { hanzi: "廚房", pinyin: "chufang", pinyinTones: "chúfáng", meaning: "Dapur" },
    { hanzi: "春天", pinyin: "chuntian", pinyinTones: "chūntiān", meaning: "Musim semi" },
    { hanzi: "出去", pinyin: "chuqu", pinyinTones: "chūqù", meaning: "Pergi keluar" },
    { hanzi: "出生", pinyin: "chusheng", pinyinTones: "chūshēng", meaning: "Lahir" },
    { hanzi: "次", pinyin: "ci", pinyinTones: "cì", meaning: "Kali (frekuensi)" },
    { hanzi: "從", pinyin: "cong", pinyinTones: "cóng", meaning: "Dari" },
    { hanzi: "聰明", pinyin: "congming", pinyinTones: "cōngmíng", meaning: "Pintar" },

    // D
    { hanzi: "打", pinyin: "da", pinyinTones: "dǎ", meaning: "Memukul / Bermain" },
    { hanzi: "搭", pinyin: "da", pinyinTones: "dā", meaning: "Naik (kendaraan)" },
    { hanzi: "大", pinyin: "da", pinyinTones: "dà", meaning: "Besar" },
    { hanzi: "打電話", pinyin: "dadianhua", pinyinTones: "dǎ diànhuà", meaning: "Menelepon" },
    { hanzi: "帶", pinyin: "dai", pinyinTones: "dài", meaning: "Membawa" },
    { hanzi: "戴", pinyin: "dai", pinyinTones: "dài", meaning: "Memakai (aksesoris)" },
    { hanzi: "代表", pinyin: "daibiao", pinyinTones: "dàibiǎo", meaning: "Mewakili" },
    { hanzi: "大家", pinyin: "dajia", pinyinTones: "dàjiā", meaning: "Semua orang" },
    { hanzi: "打開", pinyin: "dakai", pinyinTones: "dǎkāi", meaning: "Membuka / Menyalakan" },
    { hanzi: "大樓", pinyin: "dalou", pinyinTones: "dàlóu", meaning: "Gedung" },
    { hanzi: "蛋", pinyin: "dan", pinyinTones: "dàn", meaning: "Telur" },
    { hanzi: "當", pinyin: "dang", pinyinTones: "dāng", meaning: "Menjadi" },
    { hanzi: "蛋糕", pinyin: "dangao", pinyinTones: "dàngāo", meaning: "Kue" },
    { hanzi: "但是", pinyin: "danshi", pinyinTones: "dànshì", meaning: "Tetapi" },
    { hanzi: "擔心", pinyin: "danxin", pinyinTones: "dānxīn", meaning: "Khawatir" },
    { hanzi: "到", pinyin: "dao", pinyinTones: "dào", meaning: "Ke / Sampai / Tiba" },
    { hanzi: "大人", pinyin: "daren", pinyinTones: "dàrén", meaning: "Orang dewasa" },
    { hanzi: "大聲", pinyin: "dasheng", pinyinTones: "dàshēng", meaning: "Suara keras" },
    { hanzi: "打算", pinyin: "dasuan", pinyinTones: "dǎsuàn", meaning: "Berencana" },
    { hanzi: "大學", pinyin: "daxue", pinyinTones: "dàxué", meaning: "Universitas" },
    { hanzi: "等", pinyin: "deng", pinyinTones: "děng", meaning: "Menunggu" },
    { hanzi: "燈會", pinyin: "denghui", pinyinTones: "dēnghuì", meaning: "Festival Lampion" },
    { hanzi: "燈籠", pinyin: "denglong", pinyinTones: "dēnglóng", meaning: "Lampion" },
    { hanzi: "第", pinyin: "di", pinyinTones: "dì", meaning: "Ke- (urutan)" },
    { hanzi: "點鐘", pinyin: "dianzhong", pinyinTones: "diǎnzhōng", meaning: "Jam (waktu)" },
    { hanzi: "點", pinyin: "dian", pinyinTones: "diǎn", meaning: "Memesan / Jam" },
    { hanzi: "店", pinyin: "dian", pinyinTones: "diàn", meaning: "Toko" },
    { hanzi: "點菜", pinyin: "diancai", pinyinTones: "diǎncài", meaning: "Memesan makanan" },
    { hanzi: "電話", pinyin: "dianhua", pinyinTones: "diànhuà", meaning: "Telepon" },
    { hanzi: "電腦", pinyin: "diannao", pinyinTones: "diànnǎo", meaning: "Komputer" },
    { hanzi: "電視", pinyin: "dianshi", pinyinTones: "diànshì", meaning: "Televisi" },
    { hanzi: "電梯", pinyin: "dianti", pinyinTones: "diàntī", meaning: "Lift" },
    { hanzi: "點心", pinyin: "dianxin", pinyinTones: "diǎnxīn", meaning: "Camilan" },
    { hanzi: "電影", pinyin: "dianying", pinyinTones: "diànyǐng", meaning: "Film" },
    { hanzi: "電影院", pinyin: "dianyingyuan", pinyinTones: "diànyǐngyuàn", meaning: "Bioskop" },
    { hanzi: "電子郵件", pinyin: "dianziyoujian", pinyinTones: "diànzǐ yóujiàn", meaning: "Email" },
    { hanzi: "弟弟", pinyin: "didi", pinyinTones: "dìdi", meaning: "Adik laki-laki" },
    { hanzi: "地方", pinyin: "difang", pinyinTones: "dìfāng", meaning: "Tempat" },
    { hanzi: "地鐵", pinyin: "ditie", pinyinTones: "dìtiě", meaning: "MRT" },
    { hanzi: "地圖", pinyin: "ditu", pinyinTones: "dìtú", meaning: "Peta" },
    { hanzi: "地址", pinyin: "dizhi", pinyinTones: "dìzhǐ", meaning: "Alamat" },
    { hanzi: "東", pinyin: "dong", pinyinTones: "dōng", meaning: "Timur" },
    { hanzi: "棟", pinyin: "dong", pinyinTones: "dòng", meaning: "Kata satuan bangunan" },
    { hanzi: "懂", pinyin: "dong", pinyinTones: "dǒng", meaning: "Mengerti" },
    { hanzi: "冬天", pinyin: "dongtian", pinyinTones: "dōngtiān", meaning: "Musim dingin" },
    { hanzi: "動物", pinyin: "dongwu", pinyinTones: "dòngwù", meaning: "Hewan" },
    { hanzi: "東西", pinyin: "dongxi", pinyinTones: "dōngxi", meaning: "Barang / Sesuatu" },
    { hanzi: "都", pinyin: "dou", pinyinTones: "dōu", meaning: "Semua" },
    { hanzi: "讀", pinyin: "du", pinyinTones: "dú", meaning: "Belajar / Membaca" },
    { hanzi: "短", pinyin: "duan", pinyinTones: "duǎn", meaning: "Pendek" },
    { hanzi: "對", pinyin: "dui", pinyinTones: "duì", meaning: "Benar / Kepada" },
    { hanzi: "對不起", pinyin: "duibuqi", pinyinTones: "duìbùqǐ", meaning: "Maaf" },
    { hanzi: "對了", pinyin: "duile", pinyinTones: "duìle", meaning: "Ngomong-ngomong" },
    { hanzi: "對面", pinyin: "duimian", pinyinTones: "duìmiàn", meaning: "Seberang / Depan" },
    { hanzi: "多", pinyin: "duo", pinyinTones: "duō", meaning: "Lebih / Banyak" },
    { hanzi: "朵", pinyin: "duo", pinyinTones: "duǒ", meaning: "Kuntum (kata satuan)" },
    { hanzi: "多久", pinyin: "duojiu", pinyinTones: "duōjiǔ", meaning: "Berapa lama" },
    { hanzi: "多少", pinyin: "duoshao", pinyinTones: "duōshǎo", meaning: "Berapa banyak" },
    { hanzi: "讀書", pinyin: "dushu", pinyinTones: "dúshū", meaning: "Belajar" },
    { hanzi: "肚子", pinyin: "duzi", pinyinTones: "dùzi", meaning: "Perut" },

    // E - F
    { hanzi: "餓", pinyin: "e", pinyinTones: "è", meaning: "Lapar" },
    { hanzi: "二", pinyin: "er", pinyinTones: "èr", meaning: "Dua" },
    { hanzi: "耳朵", pinyin: "erduo", pinyinTones: "ěrduo", meaning: "Telinga" },
    { hanzi: "而且", pinyin: "erqie", pinyinTones: "érqiě", meaning: "Terlebih lagi" },
    { hanzi: "兒子", pinyin: "erzi", pinyinTones: "érzi", meaning: "Anak laki-laki" },
    { hanzi: "飯", pinyin: "fan", pinyinTones: "fàn", meaning: "Nasi / Makanan" },
    { hanzi: "飯店", pinyin: "fandian", pinyinTones: "fàndiàn", meaning: "Hotel" },
    { hanzi: "放", pinyin: "fang", pinyinTones: "fàng", meaning: "Menaruh" },
    { hanzi: "方便", pinyin: "fangbian", pinyinTones: "fāngbiàn", meaning: "Praktis / Nyaman" },
    { hanzi: "放假", pinyin: "fangjia", pinyinTones: "fàngjià", meaning: "Libur" },
    { hanzi: "房間", pinyin: "fangjian", pinyinTones: "fángjiān", meaning: "Kamar" },
    { hanzi: "飯館", pinyin: "fanguan", pinyinTones: "fànguǎn", meaning: "Restoran" },
    { hanzi: "方向", pinyin: "fangxiang", pinyinTones: "fāngxiàng", meaning: "Arah" },
    { hanzi: "房子", pinyin: "fangzi", pinyinTones: "fángzi", meaning: "Rumah / Bangunan" },
    { hanzi: "發燒", pinyin: "fashao", pinyinTones: "fāshāo", meaning: "Demam" },
    { hanzi: "飛", pinyin: "fei", pinyinTones: "fēi", meaning: "Terbang" },
    { hanzi: "非常", pinyin: "feichang", pinyinTones: "fēicháng", meaning: "Sangat" },
    { hanzi: "飛機", pinyin: "feiji", pinyinTones: "fēijī", meaning: "Pesawat terbang" },
    { hanzi: "飛機場", pinyin: "feijichang", pinyinTones: "fēijīchǎng", meaning: "Bandara" },
    { hanzi: "菲律賓", pinyin: "feilubin", pinyinTones: "fēilǜbīn", meaning: "Filipina" },
    { hanzi: "份", pinyin: "fen", pinyinTones: "fèn", meaning: "Porsi (kata satuan)" },
    { hanzi: "分", pinyin: "fen", pinyinTones: "fēn", meaning: "Menit" },
    { hanzi: "封", pinyin: "feng", pinyinTones: "fēng", meaning: "Kata satuan surat" },
    { hanzi: "風", pinyin: "feng", pinyinTones: "fēng", meaning: "Angin" },
    { hanzi: "風景", pinyin: "fengjing", pinyinTones: "fēngjǐng", meaning: "Pemandangan" },
    { hanzi: "分鐘", pinyin: "fenzhong", pinyinTones: "fēnzhōng", meaning: "Menit (durasi)" },
    { hanzi: "付", pinyin: "fu", pinyinTones: "fù", meaning: "Membayar" },
    { hanzi: "附近", pinyin: "fujin", pinyinTones: "fùjìn", meaning: "Sekitar / Dekat" },
    { hanzi: "父母", pinyin: "fumu", pinyinTones: "fùmǔ", meaning: "Orang tua" },
    { hanzi: "父親", pinyin: "fuqin", pinyinTones: "fùqīn", meaning: "Ayah" },

    // G
    { hanzi: "剛才", pinyin: "gangcai", pinyinTones: "gāngcái", meaning: "Barusan" },
    { hanzi: "剛剛", pinyin: "ganggang", pinyinTones: "gānggāng", meaning: "Barusan" },
    { hanzi: "乾淨", pinyin: "ganjing", pinyinTones: "gānjìng", meaning: "Bersih" },
    { hanzi: "感冒", pinyin: "ganmao", pinyinTones: "gǎnmào", meaning: "Flu / Pilek" },
    { hanzi: "高", pinyin: "gao", pinyinTones: "gāo", meaning: "Tinggi" },
    { hanzi: "告訴", pinyin: "gaosu", pinyinTones: "gàosù", meaning: "Memberitahu" },
    { hanzi: "高鐵", pinyin: "gaotie", pinyinTones: "gāotiě", meaning: "Kereta Cepat (HSR)" },
    { hanzi: "高興", pinyin: "gaoxing", pinyinTones: "gāoxìng", meaning: "Senang" },
    { hanzi: "高雄", pinyin: "gaoxiong", pinyinTones: "gāoxióng", meaning: "Kaohsiung" },
    { hanzi: "歌", pinyin: "ge", pinyinTones: "gē", meaning: "Lagu" },
    { hanzi: "個", pinyin: "ge", pinyinTones: "ge", meaning: "Buah (kata satuan)" },
    { hanzi: "哥哥", pinyin: "gege", pinyinTones: "gēge", meaning: "Kakak laki-laki" },
    { hanzi: "給", pinyin: "gei", pinyinTones: "gěi", meaning: "Memberi / Kepada" },
    { hanzi: "跟", pinyin: "gen", pinyinTones: "gēn", meaning: "Dan / Dengan" },
    { hanzi: "更", pinyin: "geng", pinyinTones: "gèng", meaning: "Lebih" },
    { hanzi: "工廠", pinyin: "gongchang", pinyinTones: "gōngchǎng", meaning: "Pabrik" },
    { hanzi: "公共汽車", pinyin: "gonggongqiche", pinyinTones: "gōnggòng qìchē", meaning: "Bus" },
    { hanzi: "公尺", pinyin: "gongchi", pinyinTones: "gōngchǐ", meaning: "Meter" },
    { hanzi: "公分", pinyin: "gongfen", pinyinTones: "gōngfēn", meaning: "Sentimeter" },
    { hanzi: "公斤", pinyin: "gongjin", pinyinTones: "gōngjīn", meaning: "Kilogram" },
    { hanzi: "功課", pinyin: "gongke", pinyinTones: "gōngkè", meaning: "PR / Tugas sekolah" },
    { hanzi: "公里", pinyin: "gongli", pinyinTones: "gōnglǐ", meaning: "Kilometer" },
    { hanzi: "工人", pinyin: "gongren", pinyinTones: "gōngrén", meaning: "Pekerja" },
    { hanzi: "公司", pinyin: "gongsi", pinyinTones: "gōngsī", meaning: "Perusahaan" },
    { hanzi: "公園", pinyin: "gongyuan", pinyinTones: "gōngyuán", meaning: "Taman" },
    { hanzi: "工作", pinyin: "gongzuo", pinyinTones: "gōngzuò", meaning: "Bekerja / Pekerjaan" },
    { hanzi: "夠", pinyin: "gou", pinyinTones: "gòu", meaning: "Cukup" },
    { hanzi: "狗", pinyin: "gou", pinyinTones: "gǒu", meaning: "Anjing" },
    { hanzi: "關", pinyin: "guan", pinyinTones: "guān", meaning: "Menutup" },
    { hanzi: "貴", pinyin: "gui", pinyinTones: "guì", meaning: "Mahal" },
    { hanzi: "過", pinyin: "guo", pinyinTones: "guò", meaning: "Pernah / Melewati" },
    { hanzi: "國", pinyin: "guo", pinyinTones: "guó", meaning: "Negara" },
    { hanzi: "國家", pinyin: "guojia", pinyinTones: "guójiā", meaning: "Negara / Bangsa" },
    { hanzi: "果汁", pinyin: "guozhi", pinyinTones: "guǒzhī", meaning: "Jus buah" },
    { hanzi: "故事", pinyin: "gushi", pinyinTones: "gùshì", meaning: "Cerita" },

    // H
    { hanzi: "還", pinyin: "hai", pinyinTones: "hái", meaning: "Masih / Juga" },
    { hanzi: "海", pinyin: "hai", pinyinTones: "hǎi", meaning: "Laut" },
    { hanzi: "海邊", pinyin: "haibian", pinyinTones: "hǎibiān", meaning: "Pantai" },
    { hanzi: "還沒", pinyin: "haimei", pinyinTones: "háiméi", meaning: "Belum" },
    { hanzi: "還是", pinyin: "haishi", pinyinTones: "háishì", meaning: "Atau" },
    { hanzi: "孩子", pinyin: "haizi", pinyinTones: "háizi", meaning: "Anak-anak" },
    { hanzi: "韓國", pinyin: "hanguo", pinyinTones: "hánguó", meaning: "Korea" },
    { hanzi: "好", pinyin: "hao", pinyinTones: "hǎo", meaning: "Baik / Bagus" },
    { hanzi: "號", pinyin: "hao", pinyinTones: "hào", meaning: "Nomor / Tanggal" },
    { hanzi: "好了", pinyin: "haole", pinyinTones: "hǎo le", meaning: "Sembuh / Membaik" },
    { hanzi: "好吃", pinyin: "haochi", pinyinTones: "hǎochī", meaning: "Enak (makanan)" },
    { hanzi: "好喝", pinyin: "haohe", pinyinTones: "hǎohē", meaning: "Enak (minuman)" },
    { hanzi: "好看", pinyin: "haokan", pinyinTones: "hǎokàn", meaning: "Bagus / Cantik" },
    { hanzi: "號碼", pinyin: "haoma", pinyinTones: "hàomǎ", meaning: "Nomor" },
    { hanzi: "好玩", pinyin: "haowan", pinyinTones: "hǎowán", meaning: "Menarik / Seru" },
    { hanzi: "喝", pinyin: "he", pinyinTones: "hē", meaning: "Minum" },
    { hanzi: "河", pinyin: "he", pinyinTones: "hé", meaning: "Sungai" },
    { hanzi: "和", pinyin: "he", pinyinTones: "hé", meaning: "Dan" },
    { hanzi: "合歡山", pinyin: "hehuanshan", pinyinTones: "héhuān shān", meaning: "Gunung Hehuan" },
    { hanzi: "黑", pinyin: "hei", pinyinTones: "hēi", meaning: "Hitam" },
    { hanzi: "黑板", pinyin: "heiban", pinyinTones: "hēibǎn", meaning: "Papan tulis" },
    { hanzi: "黑色", pinyin: "heise", pinyinTones: "hēisè", meaning: "Warna hitam" },
    { hanzi: "荷蘭", pinyin: "helan", pinyinTones: "hélán", meaning: "Belanda" },
    { hanzi: "很", pinyin: "hen", pinyinTones: "hěn", meaning: "Sangat" },
    { hanzi: "紅茶", pinyin: "hongcha", pinyinTones: "hóngchá", meaning: "Teh hitam" },
    { hanzi: "紅色", pinyin: "hongse", pinyinTones: "hóngsè", meaning: "Warna merah" },
    { hanzi: "紅", pinyin: "hong", pinyinTones: "hóng", meaning: "Merah" },
    { hanzi: "後面", pinyin: "houmian", pinyinTones: "hòumiàn", meaning: "Di belakang" },
    { hanzi: "猴子", pinyin: "houzi", pinyinTones: "hóuzi", meaning: "Monyet" },
    { hanzi: "後來", pinyin: "houlai", pinyinTones: "hòulái", meaning: "Kemudian" },
    { hanzi: "後天", pinyin: "houtian", pinyinTones: "hòutiān", meaning: "Lusa" },
    { hanzi: "湖", pinyin: "hu", pinyinTones: "hú", meaning: "Danau" },
    { hanzi: "老虎", pinyin: "laohu", pinyinTones: "lǎohǔ", meaning: "Harimau" },
    { hanzi: "花", pinyin: "hua", pinyinTones: "huā", meaning: "Bunga" },
    { hanzi: "花蓮", pinyin: "hualian", pinyinTones: "huālián", meaning: "Hualien" },
    { hanzi: "換", pinyin: "huan", pinyinTones: "huàn", meaning: "Mengganti" },
    { hanzi: "黃", pinyin: "huang", pinyinTones: "huáng", meaning: "Kuning" },
    { hanzi: "黃色", pinyin: "huangse", pinyinTones: "huángsè", meaning: "Warna kuning" },
    { hanzi: "環境", pinyin: "huanjing", pinyinTones: "huánjìng", meaning: "Lingkungan" },
    { hanzi: "歡迎", pinyin: "huanying", pinyinTones: "huānyíng", meaning: "Selamat datang" },
    { hanzi: "華人", pinyin: "huaren", pinyinTones: "huárén", meaning: "Orang Tionghoa" },
    { hanzi: "華語", pinyin: "huayu", pinyinTones: "huáyǔ", meaning: "Bahasa Mandarin" },
    { hanzi: "會", pinyin: "hui", pinyinTones: "huì", meaning: "Bisa / Akan" },
    { hanzi: "回", pinyin: "hui", pinyinTones: "huí", meaning: "Kembali" },
    { hanzi: "回答", pinyin: "huida", pinyinTones: "huídá", meaning: "Menjawab" },
    { hanzi: "護理師", pinyin: "hulishi", pinyinTones: "hùlǐshī", meaning: "Perawat" },
    { hanzi: "火車", pinyin: "huoche", pinyinTones: "huǒchē", meaning: "Kereta api" },
    { hanzi: "活動", pinyin: "huodong", pinyinTones: "huódòng", meaning: "Kegiatan" },
    { hanzi: "護士", pinyin: "hushi", pinyinTones: "hùshì", meaning: "Perawat" },
    { hanzi: "壞", pinyin: "huai", pinyinTones: "huài", meaning: "Rusak / Buruk" },
    { hanzi: "畫", pinyin: "hua", pinyinTones: "huà", meaning: "Lukisan" },
    { hanzi: "畫畫", pinyin: "huahua", pinyinTones: "huàhuà", meaning: "Menggambar" },

    // J
    { hanzi: "雞", pinyin: "ji", pinyinTones: "jī", meaning: "Ayam" },
    { hanzi: "幾", pinyin: "ji", pinyinTones: "jǐ", meaning: "Beberapa / Berapa" },
    { hanzi: "幾點", pinyin: "jidian", pinyinTones: "jǐdiǎn / jǐ diǎnzhōng", meaning: "Jam berapa" },
    { hanzi: "寄", pinyin: "ji", pinyinTones: "jì", meaning: "Mengirim" },
    { hanzi: "家", pinyin: "jia", pinyinTones: "jiā", meaning: "Rumah" },
    { hanzi: "架", pinyin: "jia", pinyinTones: "jià", meaning: "Kata satuan pesawat" },
    { hanzi: "家具", pinyin: "jiaju", pinyinTones: "jiājù", meaning: "Perabot" },
    { hanzi: "間", pinyin: "jian", pinyinTones: "jiān", meaning: "Kata satuan ruangan" },
    { hanzi: "件", pinyin: "jian", pinyinTones: "jiàn", meaning: "Kata satuan pakaian" },
    { hanzi: "見", pinyin: "jian", pinyinTones: "jiàn", meaning: "Melihat / Bertemu" },
    { hanzi: "簡單", pinyin: "jiandan", pinyinTones: "jiǎndān", meaning: "Sederhana" },
    { hanzi: "講", pinyin: "jiang", pinyinTones: "jiǎng", meaning: "Berbicara" },
    { hanzi: "講話", pinyin: "jianghua", pinyinTones: "jiǎnghuà", meaning: "Berbicara" },
    { hanzi: "健康", pinyin: "jiankang", pinyinTones: "jiànkāng", meaning: "Sehat" },
    { hanzi: "見面", pinyin: "jianmian", pinyinTones: "jiànmiàn", meaning: "Bertemu" },
    { hanzi: "教", pinyin: "jiao", pinyinTones: "jiāo", meaning: "Mengajar" },
    { hanzi: "叫", pinyin: "jiao", pinyinTones: "jiào", meaning: "Bernama / Dipanggil" },
    { hanzi: "教室", pinyin: "jiaoshi", pinyinTones: "jiàoshì", meaning: "Ruang kelas" },
    { hanzi: "腳踏車", pinyin: "jiaotache", pinyinTones: "jiǎotàchē", meaning: "Sepeda" },
    { hanzi: "教堂", pinyin: "jiaotang", pinyinTones: "jiàotáng", meaning: "Gereja" },
    { hanzi: "交通", pinyin: "jiaotong", pinyinTones: "jiāotōng", meaning: "Lalu lintas" },
    { hanzi: "餃子", pinyin: "jiaozi", pinyinTones: "jiǎozi", meaning: "Jiaozi / Dumpling" },
    { hanzi: "家人", pinyin: "jiaren", pinyinTones: "jiārén", meaning: "Anggota keluarga" },
    { hanzi: "機場", pinyin: "jichang", pinyinTones: "jīchǎng", meaning: "Bandara" },
    { hanzi: "計程車", pinyin: "jichengche", pinyinTones: "jìchéngchē", meaning: "Taksi" },
    { hanzi: "記得", pinyin: "jide", pinyinTones: "jìde", meaning: "Ingat" },
    { hanzi: "街", pinyin: "jie", pinyinTones: "jiē", meaning: "Jalan" },
    { hanzi: "接電話", pinyin: "jiedianhua", pinyinTones: "jiē diànhuà", meaning: "Mengangkat telepon" },
    { hanzi: "結婚", pinyin: "jiehun", pinyinTones: "jiéhūn", meaning: "Menikah" },
    { hanzi: "姐姐", pinyin: "jiejie", pinyinTones: "jiějie", meaning: "Kakak perempuan" },
    { hanzi: "節目", pinyin: "jiemu", pinyinTones: "jiémù", meaning: "Acara TV" },
    { hanzi: "介紹", pinyin: "jieshao", pinyinTones: "jièshào", meaning: "Memperkenalkan" },
    { hanzi: "捷運", pinyin: "jieyun", pinyinTones: "jiéyùn", meaning: "MRT" },
    { hanzi: "計畫", pinyin: "jihua", pinyinTones: "jìhuà", meaning: "Rencana" },
    { hanzi: "機會", pinyin: "jihui", pinyinTones: "jīhuì", meaning: "Kesempatan" },
    { hanzi: "斤", pinyin: "jin", pinyinTones: "jīn", meaning: "Kati (satuan berat)" },
    { hanzi: "近", pinyin: "jin", pinyinTones: "jìn", meaning: "Dekat" },
    { hanzi: "進", pinyin: "jin", pinyinTones: "jìn", meaning: "Masuk" },
    { hanzi: "進步", pinyin: "jinbu", pinyinTones: "jìnbù", meaning: "Kemajuan" },
    { hanzi: "警察", pinyin: "jingcha", pinyinTones: "jǐngchá", meaning: "Polisi" },
    { hanzi: "經驗", pinyin: "jingyan", pinyinTones: "jīngyàn", meaning: "Pengalaman" },
    { hanzi: "進來", pinyin: "jinlai", pinyinTones: "jìnlái", meaning: "Masuk (ke sini)" },
    { hanzi: "今年", pinyin: "jinnian", pinyinTones: "jīnnián", meaning: "Tahun ini" },
    { hanzi: "進去", pinyin: "jinqu", pinyinTones: "jìnqù", meaning: "Masuk (ke sana)" },
    { hanzi: "今天", pinyin: "jintian", pinyinTones: "jīntiān", meaning: "Hari ini" },
    { hanzi: "緊張", pinyin: "jinzhang", pinyinTones: "jǐnzhāng", meaning: "Gugup" },
    { hanzi: "九", pinyin: "jiu", pinyinTones: "jiǔ", meaning: "Sembilan" },
    { hanzi: "酒", pinyin: "jiu", pinyinTones: "jiǔ", meaning: "Minuman beralkohol" },
    { hanzi: "久", pinyin: "jiu", pinyinTones: "jiǔ", meaning: "Lama (waktu)" },
    { hanzi: "舊", pinyin: "jiu", pinyinTones: "jiù", meaning: "Tua / Bekas" },
    { hanzi: "就", pinyin: "jiu", pinyinTones: "jiù", meaning: "Maka / Lalu" },
    { hanzi: "就要", pinyin: "jiuyao", pinyinTones: "jiùyào", meaning: "Akan segera" },
    { hanzi: "記者", pinyin: "jizhe", pinyinTones: "jìzhě", meaning: "Wartawan" },
    { hanzi: "覺得", pinyin: "juede", pinyinTones: "juéde", meaning: "Merasa / Berpikir" },
    { hanzi: "決定", pinyin: "jueding", pinyinTones: "juédìng", meaning: "Memutuskan" },
    { hanzi: "句子", pinyin: "juzi", pinyinTones: "jùzi", meaning: "Kalimat" },

    // K
    { hanzi: "咖啡", pinyin: "kafei", pinyinTones: "kāfēi", meaning: "Kopi" },
    { hanzi: "咖啡廳", pinyin: "kafeiting", pinyinTones: "kāfēitīng", meaning: "Kafe" },
    { hanzi: "開", pinyin: "kai", pinyinTones: "kāi", meaning: "Membuka" },
    { hanzi: "開車", pinyin: "kaiche", pinyinTones: "kāichē", meaning: "Menyetir mobil" },
    { hanzi: "開始", pinyin: "kaishi", pinyinTones: "kāishǐ", meaning: "Mulai" },
    { hanzi: "開心", pinyin: "kaixin", pinyinTones: "kāixīn", meaning: "Senang / Bahagia" },
    { hanzi: "看", pinyin: "kan", pinyinTones: "kàn", meaning: "Melihat / Menonton" },
    { hanzi: "看到", pinyin: "kandao", pinyinTones: "kàndào", meaning: "Terlihat / Melihat" },
    { hanzi: "考", pinyin: "kao", pinyinTones: "kǎo", meaning: "Menguji" },
    { hanzi: "考試", pinyin: "kaoshi", pinyinTones: "kǎoshì", meaning: "Ujian" },
    { hanzi: "卡片", pinyin: "kapian", pinyinTones: "kǎpiàn", meaning: "Kartu" },
    { hanzi: "棵", pinyin: "ke", pinyinTones: "kē", meaning: "Kata satuan pohon" },
    { hanzi: "渴", pinyin: "ke", pinyinTones: "kě", meaning: "Haus" },
    { hanzi: "課", pinyin: "ke", pinyinTones: "kè", meaning: "Kelas / Pelajaran" },
    { hanzi: "可愛", pinyin: "keai", pinyinTones: "kě'ài", meaning: "Lucu / Imut" },
    { hanzi: "課本", pinyin: "keben", pinyinTones: "kèběn", meaning: "Buku pelajaran" },
    { hanzi: "可能", pinyin: "keneng", pinyinTones: "kěnéng", meaning: "Mungkin" },
    { hanzi: "可是", pinyin: "keshi", pinyinTones: "kěshì", meaning: "Tetapi" },
    { hanzi: "咳嗽", pinyin: "kesou", pinyinTones: "késòu", meaning: "Batuk" },
    { hanzi: "客廳", pinyin: "keting", pinyinTones: "kètīng", meaning: "Ruang tamu" },
    { hanzi: "科學", pinyin: "kexue", pinyinTones: "kēxué", meaning: "Sains" },
    { hanzi: "課文", pinyin: "kewen", pinyinTones: "kèwén", meaning: "Teks pelajaran" },
    { hanzi: "可以", pinyin: "keyi", pinyinTones: "kěyǐ", meaning: "Boleh / Bisa" },
    { hanzi: "口罩", pinyin: "kouzhao", pinyinTones: "kǒuzhào", meaning: "Masker" },
    { hanzi: "快", pinyin: "kuai", pinyinTones: "kuài", meaning: "Cepat / Akan segera" },
    { hanzi: "塊", pinyin: "kuai", pinyinTones: "kuài", meaning: "Kata satuan uang" },
    { hanzi: "快樂", pinyin: "kuaile", pinyinTones: "kuàilè", meaning: "Bahagia" },
    { hanzi: "快要", pinyin: "kuaiyao", pinyinTones: "kuàiyào", meaning: "Akan segera" },
    { hanzi: "跨年", pinyin: "kuanian", pinyinTones: "kuànián", meaning: "Merayakan Tahun Baru" },
    { hanzi: "褲子", pinyin: "kuzi", pinyinTones: "kùzi", meaning: "Celana" },

    // L
    { hanzi: "來", pinyin: "lai", pinyinTones: "lái", meaning: "Datang" },
    { hanzi: "藍", pinyin: "lan", pinyinTones: "lán", meaning: "Biru" },
    { hanzi: "籃球", pinyin: "lanqiu", pinyinTones: "lánqiú", meaning: "Bola basket" },
    { hanzi: "藍色", pinyin: "lanse", pinyinTones: "lánsè", meaning: "Warna biru" },
    { hanzi: "老", pinyin: "lao", pinyinTones: "lǎo", meaning: "Tua" },
    { hanzi: "老闆", pinyin: "laoban", pinyinTones: "lǎobǎn", meaning: "Bos" },
    { hanzi: "老師", pinyin: "laoshi", pinyinTones: "lǎoshī", meaning: "Guru" },
    { hanzi: "了", pinyin: "le", pinyinTones: "le", meaning: "Partikel (perubahan)" },
    { hanzi: "累", pinyin: "lei", pinyinTones: "lèi", meaning: "Lelah" },
    { hanzi: "冷", pinyin: "leng", pinyinTones: "lěng", meaning: "Dingin" },
    { hanzi: "冷氣機", pinyin: "lengqiji", pinyinTones: "lěngqìjī", meaning: "AC / Pendingin" },
    { hanzi: "離", pinyin: "li", pinyinTones: "lí", meaning: "Jarak dari" },
    { hanzi: "裡面", pinyin: "limian", pinyinTones: "lǐmiàn", meaning: "Di dalam" },
    { hanzi: "臉", pinyin: "lian", pinyinTones: "liǎn", meaning: "Wajah" },
    { hanzi: "兩", pinyin: "liang", pinyinTones: "liǎng", meaning: "Dua (jumlah)" },
    { hanzi: "輛", pinyin: "liang", pinyinTones: "liàng", meaning: "Kata satuan kendaraan" },
    { hanzi: "練習", pinyin: "lianxi", pinyinTones: "liànxí", meaning: "Berlatih" },
    { hanzi: "聊", pinyin: "liao", pinyinTones: "liáo", meaning: "Mengobrol" },
    { hanzi: "聊天", pinyin: "liaotian", pinyinTones: "liáotiān", meaning: "Mengobrol" },
    { hanzi: "禮拜", pinyin: "libai", pinyinTones: "lǐbài", meaning: "Minggu / Pekan" },
    { hanzi: "零", pinyin: "ling", pinyinTones: "líng", meaning: "Nol" },
    { hanzi: "歷史", pinyin: "lishi", pinyinTones: "lìshǐ", meaning: "Sejarah" },
    { hanzi: "六", pinyin: "liu", pinyinTones: "liù", meaning: "Enam" },
    { hanzi: "流行", pinyin: "liuxing", pinyinTones: "liúxíng", meaning: "Populer / Tren" },
    { hanzi: "留言", pinyin: "liuyan", pinyinTones: "liúyán", meaning: "Meninggalkan pesan" },
    { hanzi: "禮物", pinyin: "liwu", pinyinTones: "lǐwù", meaning: "Hadiah" },
    { hanzi: "龍", pinyin: "long", pinyinTones: "lóng", meaning: "Naga" },
    { hanzi: "樓", pinyin: "lou", pinyinTones: "lóu", meaning: "Lantai / Gedung" },
    { hanzi: "樓上", pinyin: "loushang", pinyinTones: "lóushàng", meaning: "Lantai atas" },
    { hanzi: "樓梯", pinyin: "louti", pinyinTones: "lóutī", meaning: "Tangga" },
    { hanzi: "樓下", pinyin: "louxia", pinyinTones: "lóuxià", meaning: "Lantai bawah" },
    { hanzi: "路", pinyin: "lu", pinyinTones: "lù", meaning: "Jalan" },
    { hanzi: "綠茶", pinyin: "lucha", pinyinTones: "lǜchá", meaning: "Teh hijau" },
    { hanzi: "旅館", pinyin: "luguan", pinyinTones: "lǚguǎn", meaning: "Penginapan / Hotel" },
    { hanzi: "路口", pinyin: "lukou", pinyinTones: "lùkǒu", meaning: "Persimpangan" },
    { hanzi: "綠色", pinyin: "luse", pinyinTones: "lǜsè", meaning: "Warna hijau" },
    { hanzi: "綠", pinyin: "lu", pinyinTones: "lǜ", meaning: "Hijau" },
    { hanzi: "旅行", pinyin: "luxing", pinyinTones: "lǚxíng", meaning: "Traveling / Bepergian" },

    // M
    { hanzi: "嗎", pinyin: "ma", pinyinTones: "ma", meaning: "Kah? (partikel tanya)" },
    { hanzi: "馬", pinyin: "ma", pinyinTones: "mǎ", meaning: "Kuda" },
    { hanzi: "買", pinyin: "mai", pinyinTones: "mǎi", meaning: "Membeli" },
    { hanzi: "賣", pinyin: "mai", pinyinTones: "mài", meaning: "Menjual" },
    { hanzi: "馬路", pinyin: "malu", pinyinTones: "mǎlù", meaning: "Jalan raya" },
    { hanzi: "媽媽", pinyin: "mama", pinyinTones: "māma", meaning: "Ibu / Mama" },
    { hanzi: "慢", pinyin: "man", pinyinTones: "màn", meaning: "Lambat" },
    { hanzi: "忙", pinyin: "mang", pinyinTones: "máng", meaning: "Sibuk" },
    { hanzi: "貓", pinyin: "mao", pinyinTones: "māo", meaning: "Kucing" },
    { hanzi: "毛筆", pinyin: "maobi", pinyinTones: "máobǐ", meaning: "Kuas tulis" },
    { hanzi: "馬上", pinyin: "mashang", pinyinTones: "mǎshàng", meaning: "Segera" },
    { hanzi: "沒", pinyin: "mei", pinyinTones: "méi", meaning: "Tidak / Belum" },
    { hanzi: "每", pinyin: "mei", pinyinTones: "měi", meaning: "Setiap" },
    { hanzi: "沒問題", pinyin: "meiwenti", pinyinTones: "méi wèntí", meaning: "Tidak masalah" },
    { hanzi: "沒關係", pinyin: "meiguanxi", pinyinTones: "méiguānxi", meaning: "Tidak apa-apa" },
    { hanzi: "美國", pinyin: "meiguo", pinyinTones: "měiguó", meaning: "Amerika Serikat" },
    { hanzi: "沒有空", pinyin: "meiyoukong", pinyinTones: "méiyǒukòng", meaning: "Tidak ada waktu" },
    { hanzi: "妹妹", pinyin: "meimei", pinyinTones: "mèimei", meaning: "Adik perempuan" },
    { hanzi: "門", pinyin: "men", pinyinTones: "mén", meaning: "Pintu" },
    { hanzi: "門口", pinyin: "menkou", pinyinTones: "ménkǒu", meaning: "Pintu masuk" },
    { hanzi: "麵", pinyin: "mian", pinyinTones: "miàn", meaning: "Mie" },
    { hanzi: "麵包", pinyin: "mianbao", pinyinTones: "miànbāo", meaning: "Roti" },
    { hanzi: "明年", pinyin: "mingnian", pinyinTones: "míngnián", meaning: "Tahun depan" },
    { hanzi: "明天", pinyin: "mingtian", pinyinTones: "míngtiān", meaning: "Besok" },
    { hanzi: "明天見", pinyin: "mingtianjian", pinyinTones: "míngtiān jiàn", meaning: "Sampai jumpa besok" },
    { hanzi: "名字", pinyin: "mingzi", pinyinTones: "míngzi", meaning: "Nama" },
    { hanzi: "母親", pinyin: "muqin", pinyinTones: "mǔqīn", meaning: "Ibu" },

    // N
    { hanzi: "那", pinyin: "na", pinyinTones: "nà", meaning: "Itu" },
    { hanzi: "拿", pinyin: "na", pinyinTones: "ná", meaning: "Mengambil / Memegang" },
    { hanzi: "哪", pinyin: "na", pinyinTones: "nǎ", meaning: "Mana / Yang mana" },
    { hanzi: "那麼", pinyin: "name", pinyinTones: "nàme", meaning: "Kalau begitu" },
    { hanzi: "奶茶", pinyin: "naicha", pinyinTones: "nǎichá", meaning: "Teh susu" },
    { hanzi: "哪裡", pinyin: "nali", pinyinTones: "nǎlǐ", meaning: "Di mana" },
    { hanzi: "那裡", pinyin: "nali", pinyinTones: "nàlǐ", meaning: "Di sana" },
    { hanzi: "那麼", pinyin: "name", pinyinTones: "nàme", meaning: "Begitu / Sangat" },
    { hanzi: "難", pinyin: "nan", pinyinTones: "nán", meaning: "Sulit" },
    { hanzi: "南", pinyin: "nan", pinyinTones: "nán", meaning: "Selatan" },
    { hanzi: "男", pinyin: "nan", pinyinTones: "nán", meaning: "Laki-laki" },
    { hanzi: "男生", pinyin: "nansheng", pinyinTones: "nánshēng", meaning: "Laki-laki (cowok)" },
    { hanzi: "那些", pinyin: "naxie", pinyinTones: "nàxiē / nèixiē", meaning: "Itu (jamak)" },
    { hanzi: "呢", pinyin: "ne", pinyinTones: "ne", meaning: "Bagaimana dengan...?" },
    { hanzi: "能", pinyin: "neng", pinyinTones: "néng", meaning: "Bisa / Mampu" },
    { hanzi: "你", pinyin: "ni", pinyinTones: "nǐ", meaning: "Kamu" },
    { hanzi: "妳", pinyin: "ni", pinyinTones: "nǐ", meaning: "Kamu (perempuan)" },
    { hanzi: "年", pinyin: "nian", pinyinTones: "nián", meaning: "Tahun" },
    { hanzi: "年級", pinyin: "nianji", pinyinTones: "niánjí", meaning: "Tingkat / Kelas" },
    { hanzi: "年輕", pinyin: "nianqing", pinyinTones: "niánqīng", meaning: "Muda" },
    { hanzi: "鳥", pinyin: "niao", pinyinTones: "niǎo", meaning: "Burung" },
    { hanzi: "你好", pinyin: "nihao", pinyinTones: "nǐ hǎo", meaning: "Halo" },
    { hanzi: "你們", pinyin: "nimen", pinyinTones: "nǐmen", meaning: "Kalian" },
    { hanzi: "您", pinyin: "nin", pinyinTones: "nín", meaning: "Anda (sopan)" },
    { hanzi: "牛", pinyin: "niu", pinyinTones: "niú", meaning: "Sapi" },
    { hanzi: "牛奶", pinyin: "niunai", pinyinTones: "niúnǎi", meaning: "Susu" },
    { hanzi: "牛肉麵", pinyin: "niuroumian", pinyinTones: "niúròu miàn", meaning: "Mie daging sapi" },
    { hanzi: "女", pinyin: "nu", pinyinTones: "nǚ", meaning: "Perempuan" },
    { hanzi: "女兒", pinyin: "nuer", pinyinTones: "nǚ'ér", meaning: "Anak perempuan" },
    { hanzi: "女生", pinyin: "nusheng", pinyinTones: "nǚshēng", meaning: "Perempuan (cewek)" },

    // P - Q
    { hanzi: "怕", pinyin: "pa", pinyinTones: "pà", meaning: "Takut" },
    { hanzi: "排", pinyin: "pai", pinyinTones: "pái", meaning: "Menyusun / Berbaris" },
    { hanzi: "排隊", pinyin: "paidui", pinyinTones: "páiduì", meaning: "Mengantre" },
    { hanzi: "牌子", pinyin: "paizi", pinyinTones: "páizi", meaning: "Merek" },
    { hanzi: "盤", pinyin: "pan", pinyinTones: "pán", meaning: "Piring (kata satuan)" },
    { hanzi: "胖", pinyin: "pang", pinyinTones: "pàng", meaning: "Gemuk" },
    { hanzi: "旁邊", pinyin: "pangbian", pinyinTones: "pángbiān", meaning: "Samping" },
    { hanzi: "盤子", pinyin: "panzi", pinyinTones: "pánzi", meaning: "Piring" },
    { hanzi: "跑", pinyin: "pao", pinyinTones: "pǎo", meaning: "Lari" },
    { hanzi: "跑步", pinyin: "paobu", pinyinTones: "pǎobù", meaning: "Lari (olahraga)" },
    { hanzi: "朋友", pinyin: "pengyou", pinyinTones: "péngyǒu", meaning: "Teman" },
    { hanzi: "便宜", pinyin: "pianyi", pinyinTones: "piányí", meaning: "Murah" },
    { hanzi: "票", pinyin: "piao", pinyinTones: "piào", meaning: "Tiket" },
    { hanzi: "漂亮", pinyin: "piaoliang", pinyinTones: "piàoliàng", meaning: "Cantik" },
    { hanzi: "皮包", pinyin: "pibao", pinyinTones: "píbāo", meaning: "Dompet / Tas" },
    { hanzi: "瓶", pinyin: "ping", pinyinTones: "píng", meaning: "Botol (kata satuan)" },
    { hanzi: "平常", pinyin: "pingchang", pinyinTones: "píngcháng", meaning: "Biasanya" },
    { hanzi: "蘋果", pinyin: "pingguo", pinyinTones: "píngguǒ", meaning: "Apel" },
    { hanzi: "瓶子", pinyin: "pingzi", pinyinTones: "píngzi", meaning: "Botol" },
    { hanzi: "七", pinyin: "qi", pinyinTones: "qī", meaning: "Tujuh" },
    { hanzi: "騎", pinyin: "qi", pinyinTones: "qí", meaning: "Mengendarai" },
    { hanzi: "千", pinyin: "qian", pinyinTones: "qiān", meaning: "Seribu" },
    { hanzi: "錢", pinyin: "qian", pinyinTones: "qián", meaning: "Uang" },
    { hanzi: "前面", pinyin: "qianmian", pinyinTones: "qiánmiàn", meaning: "Depan" },
    { hanzi: "錢包", pinyin: "qianbao", pinyinTones: "qiánbāo", meaning: "Dompet" },
    { hanzi: "鉛筆", pinyin: "qianbi", pinyinTones: "qiānbǐ", meaning: "Pensil" },
    { hanzi: "前天", pinyin: "qiantian", pinyinTones: "qiántiān", meaning: "Kemarin lusa" },
    { hanzi: "巧克力", pinyin: "qiaokeli", pinyinTones: "qiǎokèlì", meaning: "Cokelat" },
    { hanzi: "汽車", pinyin: "qiche", pinyinTones: "qìchē", meaning: "Mobil" },
    { hanzi: "起床", pinyin: "qichuang", pinyinTones: "qǐchuáng", meaning: "Bangun tidur" },
    { hanzi: "起飛", pinyin: "qifei", pinyinTones: "qǐfēi", meaning: "Lepas landas" },
    { hanzi: "奇怪", pinyin: "qiguai", pinyinTones: "qíguài", meaning: "Aneh" },
    { hanzi: "請", pinyin: "qing", pinyinTones: "qǐng", meaning: "Silakan / Mentraktir" },
    { hanzi: "請假", pinyin: "qingjia", pinyinTones: "qǐngjià", meaning: "Izin (cuti/sakit)" },
    { hanzi: "請問", pinyin: "qingwen", pinyinTones: "qǐngwèn", meaning: "Permisi tanya" },
    { hanzi: "慶祝", pinyin: "qingzhu", pinyinTones: "qìngzhù", meaning: "Merayakan" },
    { hanzi: "其他", pinyin: "qita", pinyinTones: "qítā", meaning: "Lainnya" },
    { hanzi: "秋天", pinyin: "qiutian", pinyinTones: "qiūtiān", meaning: "Musim gugur" },
    { hanzi: "球", pinyin: "qiu", pinyinTones: "qiú", meaning: "Bola" },
    { hanzi: "期中考", pinyin: "qizhongkao", pinyinTones: "qīzhōngkǎo", meaning: "Ujian tengah semester" },
    { hanzi: "去", pinyin: "qu", pinyinTones: "qù", meaning: "Pergi" },
    { hanzi: "去年", pinyin: "qunian", pinyinTones: "qùnián", meaning: "Tahun lalu" },
    { hanzi: "裙子", pinyin: "qunzi", pinyinTones: "qúnzi", meaning: "Rok" },

    // R - S
    { hanzi: "然後", pinyin: "ranhou", pinyinTones: "ránhòu", meaning: "Kemudian" },
    { hanzi: "熱", pinyin: "re", pinyinTones: "rè", meaning: "Panas" },
    { hanzi: "人", pinyin: "ren", pinyinTones: "rén", meaning: "Orang" },
    { hanzi: "熱鬧", pinyin: "renao", pinyinTones: "rènào", meaning: "Ramai / Meriah" },
    { hanzi: "認識", pinyin: "renshi", pinyinTones: "rènshì", meaning: "Mengenal" },
    { hanzi: "日", pinyin: "ri", pinyinTones: "rì", meaning: "Hari / Tanggal" },
    { hanzi: "日本", pinyin: "riben", pinyinTones: "rìběn", meaning: "Jepang" },
    { hanzi: "日出", pinyin: "richu", pinyinTones: "rìchū", meaning: "Matahari terbit" },
    { hanzi: "日文", pinyin: "riwen", pinyinTones: "rìwén", meaning: "Bahasa Jepang" },
    { hanzi: "日月潭", pinyin: "riyuetan", pinyinTones: "rìyuè tán", meaning: "Danau Sun Moon" },
    { hanzi: "容易", pinyin: "rongyi", pinyinTones: "róngyì", meaning: "Mudah" },
    { hanzi: "肉", pinyin: "rou", pinyinTones: "ròu", meaning: "Daging" },
    { hanzi: "如果", pinyin: "ruguo", pinyinTones: "rúguǒ", meaning: "Jika" },
    { hanzi: "三", pinyin: "san", pinyinTones: "sān", meaning: "Tiga" },
    { hanzi: "沙發", pinyin: "shafa", pinyinTones: "shāfā", meaning: "Sofa" },
    { hanzi: "曬太陽", pinyin: "shaitaiyang", pinyinTones: "shài tàiyáng", meaning: "Berjemur matahari" },
    { hanzi: "山", pinyin: "shan", pinyinTones: "shān", meaning: "Gunung" },
    { hanzi: "上", pinyin: "shang", pinyinTones: "shàng", meaning: "Lalu / Kemarin" },
    { hanzi: "上面", pinyin: "shangmian", pinyinTones: "shàngmiàn", meaning: "Atas" },
    { hanzi: "上班", pinyin: "shangban", pinyinTones: "shàngbān", meaning: "Masuk kerja" },
    { hanzi: "上車", pinyin: "shangche", pinyinTones: "shàngchē", meaning: "Naik kendaraan" },
    { hanzi: "上次", pinyin: "shangci", pinyinTones: "shàng cì", meaning: "Kali lalu" },
    { hanzi: "商店", pinyin: "shangdian", pinyinTones: "shāngdiàn", meaning: "Toko" },
    { hanzi: "上課", pinyin: "shangke", pinyinTones: "shàngkè", meaning: "Masuk kelas" },
    { hanzi: "上網", pinyin: "shangwang", pinyinTones: "shàngwǎng", meaning: "Menggunakan internet" },
    { hanzi: "上午", pinyin: "shangwu", pinyinTones: "shàngwǔ", meaning: "Pagi (menjelang siang)" },
    { hanzi: "上學", pinyin: "shangxue", pinyinTones: "shàngxué", meaning: "Pergi sekolah" },
    { hanzi: "少", pinyin: "shao", pinyinTones: "shǎo", meaning: "Sedikit" },
    { hanzi: "蛇", pinyin: "she", pinyinTones: "shé", meaning: "Ular" },
    { hanzi: "誰", pinyin: "shei", pinyinTones: "shéi", meaning: "Siapa" },
    { hanzi: "生病", pinyin: "shengbing", pinyinTones: "shēngbìng", meaning: "Sakit" },
    { hanzi: "生活", pinyin: "shenghuo", pinyinTones: "shēnghuó", meaning: "Kehidupan" },
    { hanzi: "生日", pinyin: "shengri", pinyinTones: "shēngrì", meaning: "Ulang tahun" },
    { hanzi: "生肖", pinyin: "shengxiao", pinyinTones: "shēngxiào", meaning: "Shio" },
    { hanzi: "聲音", pinyin: "shengyin", pinyinTones: "shēngyīn", meaning: "Suara" },
    { hanzi: "什麼", pinyin: "shenme", pinyinTones: "shénme", meaning: "Apa" },
    { hanzi: "什麼時候", pinyin: "shenmeshihou", pinyinTones: "shénme shíhòu", meaning: "Kapan" },
    { hanzi: "身體", pinyin: "shenti", pinyinTones: "shēntǐ", meaning: "Tubuh" },
    { hanzi: "十", pinyin: "shi", pinyinTones: "shí", meaning: "Sepuluh" },
    { hanzi: "是", pinyin: "shi", pinyinTones: "shì", meaning: "Adalah" },
    { hanzi: "事情", pinyin: "shiqing", pinyinTones: "shìqíng", meaning: "Urusan / Masalah" },
    { hanzi: "市場", pinyin: "shichang", pinyinTones: "shìchǎng", meaning: "Pasar" },
    { hanzi: "時間", pinyin: "shijian", pinyinTones: "shíjiān", meaning: "Waktu" },
    { hanzi: "世界", pinyin: "shijie", pinyinTones: "shìjiè", meaning: "Dunia" },
    { hanzi: "世界上", pinyin: "shijieshang", pinyinTones: "shìjiè shàng", meaning: "Di dunia" },
    { hanzi: "食物", pinyin: "shiwu", pinyinTones: "shíwù", meaning: "Makanan" },
    { hanzi: "十字路口", pinyin: "shizilukou", pinyinTones: "shízì lùkǒu", meaning: "Perempatan" },
    { hanzi: "首", pinyin: "shou", pinyinTones: "shǒu", meaning: "Kata satuan untuk lagu" },
    { hanzi: "瘦", pinyin: "shou", pinyinTones: "shòu", meaning: "Kurus" },
    { hanzi: "手", pinyin: "shou", pinyinTones: "shǒu", meaning: "Tangan" },
    { hanzi: "受歡迎", pinyin: "shouhuanying", pinyinTones: "shòu huānyíng", meaning: "Populer / Disukai" },
    { hanzi: "手錶", pinyin: "shoubiao", pinyinTones: "shǒubiǎo", meaning: "Jam tangan" },
    { hanzi: "手機", pinyin: "shouji", pinyinTones: "shǒujī", meaning: "Ponsel / HP" },
    { hanzi: "受傷", pinyin: "shoushang", pinyinTones: "shòushāng", meaning: "Terluka" },
    { hanzi: "手指", pinyin: "shouzhi", pinyinTones: "shǒuzhǐ", meaning: "Jari" },
    { hanzi: "書", pinyin: "shu", pinyinTones: "shū", meaning: "Buku" },
    { hanzi: "輸", pinyin: "shu", pinyinTones: "shū", meaning: "Kalah" },
    { hanzi: "樹", pinyin: "shu", pinyinTones: "shù", meaning: "Pohon" },
    { hanzi: "屬", pinyin: "shu", pinyinTones: "shǔ", meaning: "Bershio" },
    { hanzi: "老鼠", pinyin: "laoshu", pinyinTones: "lǎoshǔ", meaning: "Tikus" },
    { hanzi: "雙", pinyin: "shuang", pinyinTones: "shuāng", meaning: "Pasang" },
    { hanzi: "書法", pinyin: "shufa", pinyinTones: "shūfǎ", meaning: "Kaligrafi" },
    { hanzi: "舒服", pinyin: "shufu", pinyinTones: "shūfu", meaning: "Nyaman" },
    { hanzi: "水", pinyin: "shui", pinyinTones: "shuǐ", meaning: "Air" },
    { hanzi: "水果", pinyin: "shuiguo", pinyinTones: "shuǐguǒ", meaning: "Buah" },
    { hanzi: "睡覺", pinyin: "shuijiao", pinyinTones: "shuìjiào", meaning: "Tidur" },
    { hanzi: "說", pinyin: "shuo", pinyinTones: "shuō", meaning: "Berkata / Bicara" },
    { hanzi: "說話", pinyin: "shuohua", pinyinTones: "shuōhuà", meaning: "Berbicara" },
    { hanzi: "數學", pinyin: "shuxue", pinyinTones: "shùxué", meaning: "Matematika" },
    { hanzi: "四", pinyin: "si", pinyinTones: "sì", meaning: "Empat" },
    { hanzi: "司機", pinyin: "siji", pinyinTones: "sījī", meaning: "Sopir" },
    { hanzi: "送", pinyin: "song", pinyinTones: "sòng", meaning: "Memberikan / Mengantar" },
    { hanzi: "算", pinyin: "suan", pinyinTones: "suàn", meaning: "Menghitung" },
    { hanzi: "歲", pinyin: "sui", pinyinTones: "suì", meaning: "Tahun (umur)" },
    { hanzi: "所以", pinyin: "suoyi", pinyinTones: "suǒyǐ", meaning: "Oleh karena itu" },
    { hanzi: "宿舍", pinyin: "sushe", pinyinTones: "sùshè", meaning: "Asrama" },

    // T - W
    { hanzi: "他", pinyin: "ta", pinyinTones: "tā", meaning: "Dia (laki-laki)" },
    { hanzi: "她", pinyin: "ta", pinyinTones: "tā", meaning: "Dia (perempuan)" },
    { hanzi: "台", pinyin: "tai", pinyinTones: "tái", meaning: "Kata satuan mesin/komputer" },
    { hanzi: "太", pinyin: "tai", pinyinTones: "tài", meaning: "Terlalu" },
    { hanzi: "台北", pinyin: "taibei", pinyinTones: "táiběi", meaning: "Taipei" },
    { hanzi: "太魯閣", pinyin: "tailuge", pinyinTones: "tàilǔgé", meaning: "Taroko" },
    { hanzi: "太太", pinyin: "taitai", pinyinTones: "tàitai", meaning: "Nyonya / Istri" },
    { hanzi: "台灣", pinyin: "taiwan", pinyinTones: "táiwān", meaning: "Taiwan" },
    { hanzi: "台灣高鐵", pinyin: "taiwangaotie", pinyinTones: "táiwān gāotiě", meaning: "HSR Taiwan" },
    { hanzi: "太陽", pinyin: "taiyang", pinyinTones: "tàiyáng", meaning: "Matahari" },
    { hanzi: "他們", pinyin: "tamen", pinyinTones: "tāmen", meaning: "Mereka" },
    { hanzi: "談", pinyin: "tan", pinyinTones: "tán", meaning: "Berbicara" },
    { hanzi: "湯", pinyin: "tang", pinyinTones: "tāng", meaning: "Sup" },
    { hanzi: "談話", pinyin: "tanhua", pinyinTones: "tánhuà", meaning: "Percakapan" },
    { hanzi: "特別", pinyin: "tebie", pinyinTones: "tèbié", meaning: "Spesial / Khusus" },
    { hanzi: "踢", pinyin: "ti", pinyinTones: "tī", meaning: "Menendang" },
    { hanzi: "天", pinyin: "tian", pinyinTones: "tiān", meaning: "Hari / Langit" },
    { hanzi: "甜", pinyin: "tian", pinyinTones: "tián", meaning: "Manis" },
    { hanzi: "甜點", pinyin: "tiandian", pinyinTones: "tiándiǎn", meaning: "Makanan penutup" },
    { hanzi: "天氣", pinyin: "tianqi", pinyinTones: "tiānqì", meaning: "Cuaca" },
    { hanzi: "條", pinyin: "tiao", pinyinTones: "tiáo", meaning: "Kata satuan benda panjang" },
    { hanzi: "跳舞", pinyin: "tiaowu", pinyinTones: "tiàowǔ", meaning: "Menari" },
    { hanzi: "聽", pinyin: "ting", pinyinTones: "tīng", meaning: "Mendengar" },
    { hanzi: "聽說", pinyin: "tingshuo", pinyinTones: "tīngshuō", meaning: "Dengar-dengar" },
    { hanzi: "痛", pinyin: "tong", pinyinTones: "tòng", meaning: "Sakit" },
    { hanzi: "同事", pinyin: "tongshi", pinyinTones: "tóngshì", meaning: "Rekan kerja" },
    { hanzi: "同學", pinyin: "tongxue", pinyinTones: "tóngxué", meaning: "Teman sekelas" },
    { hanzi: "同意", pinyin: "tongyi", pinyinTones: "tóngyì", meaning: "Setuju" },
    { hanzi: "頭", pinyin: "tou", pinyinTones: "tóu", meaning: "Kepala" },
    { hanzi: "頭髮", pinyin: "toufa", pinyinTones: "tóufa", meaning: "Rambut" },
    { hanzi: "兔子", pinyin: "tuzi", pinyinTones: "tùzi", meaning: "Kelinci" },
    { hanzi: "圖片", pinyin: "tupian", pinyinTones: "túpiàn", meaning: "Gambar" },
    { hanzi: "圖書館", pinyin: "tushuguan", pinyinTones: "túshūguǎn", meaning: "Perpustakaan" },
    { hanzi: "外面", pinyin: "waimian", pinyinTones: "wàimiàn", meaning: "Luar" },
    { hanzi: "外國", pinyin: "waiguo", pinyinTones: "wàiguó", meaning: "Luar negeri" },
    { hanzi: "碗", pinyin: "wan", pinyinTones: "wǎn", meaning: "Mangkuk" },
    { hanzi: "晚", pinyin: "wan", pinyinTones: "wǎn", meaning: "Larut / Malam" },
    { hanzi: "萬", pinyin: "wan", pinyinTones: "wàn", meaning: "Puluh ribu" },
    { hanzi: "玩", pinyin: "wan", pinyinTones: "wán", meaning: "Bermain" },
    { hanzi: "晚安", pinyin: "wanan", pinyinTones: "wǎn'ān", meaning: "Selamat malam" },
    { hanzi: "晚飯", pinyin: "wanfan", pinyinTones: "wǎnfàn", meaning: "Makan malam" },
    { hanzi: "往", pinyin: "wang", pinyinTones: "wǎng", meaning: "Menuju / Ke arah" },
    { hanzi: "忘記", pinyin: "wangji", pinyinTones: "wàngjì", meaning: "Lupa" },
    { hanzi: "忘了", pinyin: "wangle", pinyinTones: "wàngle", meaning: "Lupa" },
    { hanzi: "網路", pinyin: "wanglu", pinyinTones: "wǎnglù", meaning: "Internet" },
    { hanzi: "網球", pinyin: "wangqiu", pinyinTones: "wǎngqiú", meaning: "Tenis" },
    { hanzi: "網站", pinyin: "wangzhan", pinyinTones: "wǎngzhàn", meaning: "Situs web" },
    { hanzi: "網址", pinyin: "wangzhi", pinyinTones: "wǎngzhǐ", meaning: "Alamat web" },
    { hanzi: "晚會", pinyin: "wanhui", pinyinTones: "wǎnhuì", meaning: "Pesta malam" },
    { hanzi: "晚上", pinyin: "wanshang", pinyinTones: "wǎnshàng", meaning: "Malam hari" },
    { hanzi: "襪子", pinyin: "wazi", pinyinTones: "wàzi", meaning: "Kaos kaki" },
    { hanzi: "位", pinyin: "wei", pinyinTones: "wèi", meaning: "Orang (kata satuan sopan)" },
    { hanzi: "喂", pinyin: "wei", pinyinTones: "wéi", meaning: "Halo (di telepon)" },
    { hanzi: "為什麼", pinyin: "weishenme", pinyinTones: "wèishénme", meaning: "Mengapa / Kenapa" },
    { hanzi: "問", pinyin: "wen", pinyinTones: "wèn", meaning: "Bertanya" },
    { hanzi: "問題", pinyin: "wenti", pinyinTones: "wèntí", meaning: "Masalah / Pertanyaan" },
    { hanzi: "文章", pinyin: "wenzhang", pinyinTones: "wénzhāng", meaning: "Artikel" },
    { hanzi: "我", pinyin: "wo", pinyinTones: "wǒ", meaning: "Saya" },
    { hanzi: "我們", pinyin: "women", pinyinTones: "wǒmen", meaning: "Kami / Kita" },
    { hanzi: "五", pinyin: "wu", pinyinTones: "wǔ", meaning: "Lima" },
    { hanzi: "午安", pinyin: "wuan", pinyinTones: "wǔ'ān", meaning: "Selamat siang" },
    { hanzi: "午飯", pinyin: "wufan", pinyinTones: "wǔfàn", meaning: "Makan siang" },

    // X
    { hanzi: "西", pinyin: "xi", pinyinTones: "xī", meaning: "Barat" },
    { hanzi: "洗", pinyin: "xi", pinyinTones: "xǐ", meaning: "Mencuci" },
    { hanzi: "下", pinyin: "xia", pinyinTones: "xià", meaning: "Berikutnya" },
    { hanzi: "下面", pinyin: "xiamian", pinyinTones: "xiàmiàn", meaning: "Bawah" },
    { hanzi: "下班", pinyin: "xiaban", pinyinTones: "xiàbān", meaning: "Pulang kerja" },
    { hanzi: "下車", pinyin: "xiache", pinyinTones: "xiàchē", meaning: "Turun kendaraan" },
    { hanzi: "下課", pinyin: "xiake", pinyinTones: "xiàkè", meaning: "Selesai kelas" },
    { hanzi: "先", pinyin: "xian", pinyinTones: "xiān", meaning: "Dulu / Duluan" },
    { hanzi: "線", pinyin: "xian", pinyinTones: "xiàn", meaning: "Garis / Jalur" },
    { hanzi: "想", pinyin: "xiang", pinyinTones: "xiǎng", meaning: "Berpikir / Ingin" },
    { hanzi: "想要", pinyin: "xiangyao", pinyinTones: "xiǎngyào", meaning: "Ingin / Mau" },
    { hanzi: "香蕉", pinyin: "xiangjiao", pinyinTones: "xiāngjiāo", meaning: "Pisang" },
    { hanzi: "相片", pinyin: "xiangpian", pinyinTones: "xiàngpiàn", meaning: "Foto" },
    { hanzi: "先生", pinyin: "xiansheng", pinyinTones: "xiānshēng", meaning: "Tuan / Suami" },
    { hanzi: "現在", pinyin: "xianzai", pinyinTones: "xiànzài", meaning: "Sekarang" },
    { hanzi: "小", pinyin: "xiao", pinyinTones: "xiǎo", meaning: "Kecil" },
    { hanzi: "笑", pinyin: "xiao", pinyinTones: "xiào", meaning: "Tertawa / Tersenyum" },
    { hanzi: "小孩", pinyin: "xiaohai", pinyinTones: "xiǎohái", meaning: "Anak kecil" },
    { hanzi: "小姐", pinyin: "xiaojie", pinyinTones: "xiǎojiě", meaning: "Nona" },
    { hanzi: "小籠包", pinyin: "xiaolongbao", pinyinTones: "xiǎolóngbāo", meaning: "Xiaolongbao" },
    { hanzi: "小時", pinyin: "xiaoshi", pinyinTones: "xiǎoshí", meaning: "Jam (durasi)" },
    { hanzi: "小心", pinyin: "xiaoxin", pinyinTones: "xiǎoxīn", meaning: "Hati-hati" },
    { hanzi: "小學", pinyin: "xiaoxue", pinyinTones: "xiǎoxué", meaning: "Sekolah Dasar" },
    { hanzi: "下次", pinyin: "xiaci", pinyinTones: "xià cì", meaning: "Lain kali" },
    { hanzi: "夏天", pinyin: "xiatian", pinyinTones: "xiàtiān", meaning: "Musim panas" },
    { hanzi: "下午", pinyin: "xiawu", pinyinTones: "xiàwǔ", meaning: "Sore" },
    { hanzi: "下午茶", pinyin: "xiawucha", pinyinTones: "xiàwǔ chá", meaning: "Teh sore" },
    { hanzi: "下雪", pinyin: "xiaxue", pinyinTones: "xiàxuě", meaning: "Turun salju" },
    { hanzi: "下雨", pinyin: "xiayu", pinyinTones: "xiàyǔ", meaning: "Turun hujan" },
    { hanzi: "寫", pinyin: "xie", pinyinTones: "xiě", meaning: "Menulis" },
    { hanzi: "謝謝", pinyin: "xiexie", pinyinTones: "xièxie", meaning: "Terima kasih" },
    { hanzi: "鞋子", pinyin: "xiezi", pinyinTones: "xiézi", meaning: "Sepatu" },
    { hanzi: "喜歡", pinyin: "xihuan", pinyinTones: "xǐhuān", meaning: "Suka" },
    { hanzi: "信", pinyin: "xin", pinyinTones: "xìn", meaning: "Surat" },
    { hanzi: "新", pinyin: "xin", pinyinTones: "xīn", meaning: "Baru" },
    { hanzi: "信封", pinyin: "xinfeng", pinyinTones: "xìnfēng", meaning: "Amplop" },
    { hanzi: "姓", pinyin: "xing", pinyinTones: "xìng", meaning: "Bermarga" },
    { hanzi: "姓名", pinyin: "xingming", pinyinTones: "xìngmíng", meaning: "Nama lengkap" },
    { hanzi: "星期", pinyin: "xingqi", pinyinTones: "xīngqī", meaning: "Minggu (pekan)" },
    { hanzi: "星期天", pinyin: "xingqitian", pinyinTones: "xīngqī tiān", meaning: "Hari Minggu" },
    { hanzi: "興趣", pinyin: "xingqu", pinyinTones: "xìngqù", meaning: "Minat / Hobi" },
    { hanzi: "辛苦", pinyin: "xinku", pinyinTones: "xīnkǔ", meaning: "Kerja keras / Lelah" },
    { hanzi: "新年", pinyin: "xinnian", pinyinTones: "xīnnián", meaning: "Tahun Baru" },
    { hanzi: "心情", pinyin: "xinqing", pinyinTones: "xīnqíng", meaning: "Perasaan / Mood" },
    { hanzi: "洗手間", pinyin: "xishoujian", pinyinTones: "xǐshǒujiān", meaning: "Toilet" },
    { hanzi: "休息", pinyin: "xiuxi", pinyinTones: "xiūxí", meaning: "Istirahat" },
    { hanzi: "希望", pinyin: "xiwang", pinyinTones: "xīwàng", meaning: "Berharap" },
    { hanzi: "洗澡", pinyin: "xizao", pinyinTones: "xǐzǎo", meaning: "Mandi" },
    { hanzi: "西子灣", pinyin: "xiziwan", pinyinTones: "xīzǐwān", meaning: "Sizihwan" },
    { hanzi: "學", pinyin: "xue", pinyinTones: "xué", meaning: "Belajar" },
    { hanzi: "雪", pinyin: "xue", pinyinTones: "xuě", meaning: "Salju" },
    { hanzi: "學期", pinyin: "xueqi", pinyinTones: "xuéqí", meaning: "Semester" },
    { hanzi: "學生", pinyin: "xuesheng", pinyinTones: "xuéshēng", meaning: "Murid / Siswa" },
    { hanzi: "學習", pinyin: "xuexi", pinyinTones: "xuéxí", meaning: "Belajar" },
    { hanzi: "學校", pinyin: "xuexiao", pinyinTones: "xuéxiào", meaning: "Sekolah" },
    { hanzi: "需要", pinyin: "xuyao", pinyinTones: "xūyào", meaning: "Perlu / Butuh" },

    // Y
    { hanzi: "一", pinyin: "yi", pinyinTones: "yī", meaning: "Satu" },
    { hanzi: "一半", pinyin: "yiban", pinyinTones: "yíbàn", meaning: "Setengah" },
    { hanzi: "一點", pinyin: "yidian", pinyinTones: "yīdiǎn", meaning: "Sedikit" },
    { hanzi: "一定", pinyin: "yiding", pinyinTones: "yídìng", meaning: "Pasti" },
    { hanzi: "衣服", pinyin: "yifu", pinyinTones: "yīfú", meaning: "Baju / Pakaian" },
    { hanzi: "一共", pinyin: "yigong", pinyinTones: "yígòng", meaning: "Total / Seluruhnya" },
    { hanzi: "以後", pinyin: "yihou", pinyinTones: "yǐhòu", meaning: "Di masa depan / Setelah" },
    { hanzi: "已經", pinyin: "yijing", pinyinTones: "yǐjīng", meaning: "Sudah" },
    { hanzi: "贏", pinyin: "ying", pinyinTones: "yíng", meaning: "Menang" },
    { hanzi: "應該", pinyin: "yinggai", pinyinTones: "yīnggāi", meaning: "Seharusnya" },
    { hanzi: "英國", pinyin: "yingguo", pinyinTones: "yīngguó", meaning: "Inggris (UK)" },
    { hanzi: "英文", pinyin: "yingwen", pinyinTones: "yīngwén", meaning: "Bahasa Inggris" },
    { hanzi: "銀行", pinyin: "yinhang", pinyinTones: "yínháng", meaning: "Bank" },
    { hanzi: "飲料", pinyin: "yinliao", pinyinTones: "yǐnliào", meaning: "Minuman" },
    { hanzi: "印尼", pinyin: "yinni", pinyinTones: "yìnní", meaning: "Indonesia" },
    { hanzi: "因為", pinyin: "yinwei", pinyinTones: "yīnwèi", meaning: "Karena" },
    { hanzi: "音樂", pinyin: "yinyue", pinyinTones: "yīnyuè", meaning: "Musik" },
    { hanzi: "一起", pinyin: "yiqi", pinyinTones: "yìqǐ", meaning: "Bersama" },
    { hanzi: "以前", pinyin: "yiqian", pinyinTones: "yǐqián", meaning: "Dulu / Sebelum" },
    { hanzi: "醫生", pinyin: "yisheng", pinyinTones: "yīshēng", meaning: "Dokter" },
    { hanzi: "意思", pinyin: "yisi", pinyinTones: "yìsi", meaning: "Arti / Maksud" },
    { hanzi: "一些", pinyin: "yixie", pinyinTones: "yìxiē", meaning: "Beberapa" },
    { hanzi: "一樣", pinyin: "yiyang", pinyinTones: "yíyàng", meaning: "Sama" },
    { hanzi: "演唱", pinyin: "yanchang", pinyinTones: "yǎnchàng", meaning: "Menyanyi (pertunjukan)" },
    { hanzi: "演唱會", pinyin: "yanchanghui", pinyinTones: "yǎnchànghuì", meaning: "Konser" },
    { hanzi: "羊", pinyin: "yang", pinyinTones: "yáng", meaning: "Kambing / Domba" },
    { hanzi: "眼睛", pinyin: "yanjing", pinyinTones: "yǎnjīng", meaning: "Mata" },
    { hanzi: "眼鏡", pinyin: "yanjing", pinyinTones: "yǎnjìng", meaning: "Kacamata" },
    { hanzi: "顏色", pinyin: "yanse", pinyinTones: "yánsè", meaning: "Warna" },
    { hanzi: "要", pinyin: "yao", pinyinTones: "yào", meaning: "Ingin / Mau" },
    { hanzi: "要是", pinyin: "yaoshi", pinyinTones: "yàoshì", meaning: "Jika / Kalau" },
    { hanzi: "藥", pinyin: "yao", pinyinTones: "yào", meaning: "Obat" },
    { hanzi: "也", pinyin: "ye", pinyinTones: "yě", meaning: "Juga" },
    { hanzi: "也許", pinyin: "yexu", pinyinTones: "yěxǔ", meaning: "Mungkin" },
    { hanzi: "夜", pinyin: "ye", pinyinTones: "yè", meaning: "Malam" },
    { hanzi: "夜市", pinyin: "yeshi", pinyinTones: "yèshì", meaning: "Pasar malam" },
    { hanzi: "醫院", pinyin: "yiyuan", pinyinTones: "yīyuàn", meaning: "Rumah sakit" },
    { hanzi: "椅子", pinyin: "yizi", pinyinTones: "yǐzi", meaning: "Kursi" },
    { hanzi: "用", pinyin: "yong", pinyinTones: "yòng", meaning: "Menggunakan" },
    { hanzi: "又", pinyin: "you", pinyinTones: "yòu", meaning: "Lagi / Dan juga..." },
    { hanzi: "右邊", pinyin: "youbian", pinyinTones: "yòubiān", meaning: "Kanan" },
    { hanzi: "有", pinyin: "you", pinyinTones: "yǒu", meaning: "Ada / Punya" },
    { hanzi: "有的時候", pinyin: "youdeshihou", pinyinTones: "yǒude shíhòu", meaning: "Kadang-kadang" },
    { hanzi: "有一點兒", pinyin: "youyidianr", pinyinTones: "yǒuyīdiǎnr", meaning: "Agak / Sedikit" },
    { hanzi: "有的", pinyin: "youde", pinyinTones: "yǒude", meaning: "Beberapa" },
    { hanzi: "郵件", pinyin: "youjian", pinyinTones: "yóujiàn", meaning: "Surat / Paket pos" },
    { hanzi: "郵局", pinyin: "youju", pinyinTones: "yóujú", meaning: "Kantor pos" },
    { hanzi: "有空", pinyin: "youkong", pinyinTones: "yǒukòng", meaning: "Ada waktu" },
    { hanzi: "有名", pinyin: "youming", pinyinTones: "yǒumíng", meaning: "Terkenal" },
    { hanzi: "有趣", pinyin: "youqu", pinyinTones: "yǒuqù", meaning: "Menarik" },
    { hanzi: "遊戲", pinyin: "youxi", pinyinTones: "yóuxì", meaning: "Permainan / Game" },
    { hanzi: "有意思", pinyin: "youyisi", pinyinTones: "yǒuyìsi", meaning: "Menarik" },
    { hanzi: "游泳", pinyin: "youyong", pinyinTones: "yóuyǒng", meaning: "Berenang" },
    { hanzi: "魚", pinyin: "yu", pinyinTones: "yú", meaning: "Ikan" },
    { hanzi: "雨", pinyin: "yu", pinyinTones: "yǔ", meaning: "Hujan" },
    { hanzi: "元", pinyin: "yuan", pinyinTones: "yuán", meaning: "Yuan / Dollar (mata uang)" },
    { hanzi: "遠", pinyin: "yuan", pinyinTones: "yuǎn", meaning: "Jauh" },
    { hanzi: "原來", pinyin: "yuanlai", pinyinTones: "yuánlái", meaning: "Ternyata / Awalnya" },
    { hanzi: "元宵節", pinyin: "yuanxiaojie", pinyinTones: "yuánxiāojié", meaning: "Festival Lampion" },
    { hanzi: "約", pinyin: "yue", pinyinTones: "yuē", meaning: "Membuat janji temu" },
    { hanzi: "月", pinyin: "yue", pinyinTones: "yuè", meaning: "Bulan" },
    { hanzi: "越南", pinyin: "yuenan", pinyinTones: "yuènán", meaning: "Vietnam" },
    { hanzi: "運動", pinyin: "yundong", pinyinTones: "yùndòng", meaning: "Olahraga" },
    { hanzi: "浴室", pinyin: "yushi", pinyinTones: "yùshì", meaning: "Kamar mandi" },
    { hanzi: "語言", pinyin: "yuyan", pinyinTones: "yǔyán", meaning: "Bahasa" },
    { hanzi: "語言交換", pinyin: "yuyanjiaohuan", pinyinTones: "yǔyán jiāohuàn", meaning: "Pertukaran bahasa" },

    // Z
    { hanzi: "再", pinyin: "zai", pinyinTones: "zài", meaning: "Lagi / Kemudian" },
    { hanzi: "在", pinyin: "zai", pinyinTones: "zài", meaning: "Di / Sedang" },
    { hanzi: "再見", pinyin: "zaijian", pinyinTones: "zàijiàn", meaning: "Sampai jumpa" },
    { hanzi: "早", pinyin: "zao", pinyinTones: "zǎo", meaning: "Pagi / Awal" },
    { hanzi: "早安", pinyin: "zaoan", pinyinTones: "zǎo'ān", meaning: "Selamat pagi" },
    { hanzi: "早飯", pinyin: "zaofan", pinyinTones: "zǎofàn", meaning: "Sarapan" },
    { hanzi: "早上", pinyin: "zaoshang", pinyinTones: "zǎoshàng", meaning: "Pagi hari" },
    { hanzi: "雜誌", pinyin: "zazhi", pinyinTones: "zázhì", meaning: "Majalah" },
    { hanzi: "怎麼", pinyin: "zenme", pinyinTones: "zěnme", meaning: "Bagaimana / Kenapa" },
    { hanzi: "怎麼樣", pinyin: "zenmeyang", pinyinTones: "zěnmeyàng", meaning: "Bagaimana" },
    { hanzi: "展", pinyin: "zhan", pinyinTones: "zhǎn", meaning: "Pameran" },
    { hanzi: "站", pinyin: "zhan", pinyinTones: "zhàn", meaning: "Stasiun / Berdiri" },
    { hanzi: "張", pinyin: "zhang", pinyinTones: "zhāng", meaning: "Lembar (kata satuan)" },
    { hanzi: "找錢", pinyin: "zhaoqian", pinyinTones: "zhǎo qián", meaning: "Memberikan kembalian" },
    { hanzi: "找", pinyin: "zhao", pinyinTones: "zhǎo", meaning: "Mencari / Mengunjungi" },
    { hanzi: "照", pinyin: "zhao", pinyinTones: "zhào", meaning: "Memotret" },
    { hanzi: "照片", pinyin: "zhaopian", pinyinTones: "zhàopiàn", meaning: "Foto" },
    { hanzi: "照相", pinyin: "zhaoxiang", pinyinTones: "zhàoxiàng", meaning: "Memotret" },
    { hanzi: "照相機", pinyin: "zhaoxiangji", pinyinTones: "zhàoxiàngjī", meaning: "Kamera" },
    { hanzi: "這", pinyin: "zhe", pinyinTones: "zhè", meaning: "Ini" },
    { hanzi: "著", pinyin: "zhe", pinyinTones: "zhe", meaning: "(Partikel sedang berlangsung)" },
    { hanzi: "這次", pinyin: "zheci", pinyinTones: "zhè cì", meaning: "Kali ini" },
    { hanzi: "這裡", pinyin: "zheli", pinyinTones: "zhèlǐ", meaning: "Di sini" },
    { hanzi: "這麼", pinyin: "zheme", pinyinTones: "zhème", meaning: "Begitu / Sangat" },
    { hanzi: "真", pinyin: "zhen", pinyinTones: "zhēn", meaning: "Sungguh" },
    { hanzi: "真的", pinyin: "zhende", pinyinTones: "zhēnde", meaning: "Sungguh / Benar-benar" },
    { hanzi: "珍珠奶茶", pinyin: "zhenzhunaicha", pinyinTones: "zhēnzhū nǎichá", meaning: "Bubble tea" },
    { hanzi: "這些", pinyin: "zhexie", pinyinTones: "zhèxiē / zhèixiē", meaning: "Ini (jamak)" },
    { hanzi: "這樣", pinyin: "zheyang", pinyinTones: "zhèyàng", meaning: "Seperti ini / Begini" },
    { hanzi: "枝", pinyin: "zhi", pinyinTones: "zhī", meaning: "Batang (kata satuan)" },
    { hanzi: "隻", pinyin: "zhi", pinyinTones: "zhī", meaning: "Ekor (kata satuan hewan)" },
    { hanzi: "支", pinyin: "zhi", pinyinTones: "zhī", meaning: "Buah (kata satuan HP)" },
    { hanzi: "只", pinyin: "zhi", pinyinTones: "zhǐ", meaning: "Hanya" },
    { hanzi: "紙", pinyin: "zhi", pinyinTones: "zhǐ", meaning: "Kertas" },
    { hanzi: "知道", pinyin: "zhidao", pinyinTones: "zhīdào", meaning: "Tahu" },
    { hanzi: "種", pinyin: "zhong", pinyinTones: "zhǒng", meaning: "Jenis / Macam" },
    { hanzi: "重", pinyin: "zhong", pinyinTones: "zhòng", meaning: "Berat" },
    { hanzi: "中部", pinyin: "zhongbu", pinyinTones: "zhōngbù", meaning: "Bagian tengah" },
    { hanzi: "中國", pinyin: "zhongguo", pinyinTones: "zhōngguó", meaning: "Tiongkok" },
    { hanzi: "中國大陸", pinyin: "zhongguodalu", pinyinTones: "zhōngguó dàlù", meaning: "Tiongkok Daratan" },
    { hanzi: "中間", pinyin: "zhongjian", pinyinTones: "zhōngjiān", meaning: "Tengah / Di antara" },
    { hanzi: "鐘頭", pinyin: "zhongtou", pinyinTones: "zhōngtóu", meaning: "Jam (durasi)" },
    { hanzi: "中文", pinyin: "zhongwen", pinyinTones: "zhōngwén", meaning: "Bahasa Mandarin" },
    { hanzi: "中午", pinyin: "zhongwu", pinyinTones: "zhōngwǔ", meaning: "Siang hari" },
    { hanzi: "中學", pinyin: "zhongxue", pinyinTones: "zhōngxué", meaning: "Sekolah Menengah" },
    { hanzi: "重要", pinyin: "zhongyao", pinyinTones: "zhòngyào", meaning: "Penting" },
    { hanzi: "週末", pinyin: "zhoumo", pinyinTones: "zhōumò", meaning: "Akhir pekan" },
    { hanzi: "豬", pinyin: "zhu", pinyinTones: "zhū", meaning: "Babi" },
    { hanzi: "住", pinyin: "zhu", pinyinTones: "zhù", meaning: "Tinggal" },
    { hanzi: "轉", pinyin: "zhuan", pinyinTones: "zhuǎn", meaning: "Belok" },
    { hanzi: "準備", pinyin: "zhunbei", pinyinTones: "zhǔnbèi", meaning: "Bersiap" },
    { hanzi: "準時", pinyin: "zhunshi", pinyinTones: "zhǔnshí", meaning: "Tepat waktu" },
    { hanzi: "桌子", pinyin: "zhuozi", pinyinTones: "zhuōzi", meaning: "Meja" },
    { hanzi: "注意", pinyin: "zhuyi", pinyinTones: "zhùyì", meaning: "Memperhatikan" },
    { hanzi: "字", pinyin: "zi", pinyinTones: "zì", meaning: "Huruf / Karakter" },
    { hanzi: "自己", pinyin: "ziji", pinyinTones: "zìjǐ", meaning: "Diri sendiri" },
    { hanzi: "自我介紹", pinyin: "ziwojieshao", pinyinTones: "zìwǒ jièshào", meaning: "Perkenalan diri" },
    { hanzi: "自行車", pinyin: "zixingche", pinyinTones: "zìxíngchē", meaning: "Sepeda" },
    { hanzi: "走", pinyin: "zou", pinyinTones: "zǒu", meaning: "Jalan" },
    { hanzi: "走路", pinyin: "zoulu", pinyinTones: "zǒulù", meaning: "Berjalan kaki" },
    { hanzi: "最", pinyin: "zui", pinyinTones: "zuì", meaning: "Paling" },
    { hanzi: "嘴巴", pinyin: "zuiba", pinyinTones: "zuǐba", meaning: "Mulut" },
    { hanzi: "最後", pinyin: "zuihou", pinyinTones: "zuìhòu", meaning: "Terakhir" },
    { hanzi: "最近", pinyin: "zuijin", pinyinTones: "zuìjìn", meaning: "Akhir-akhir ini" },
    { hanzi: "左邊", pinyin: "zuobian", pinyinTones: "zuǒbiān", meaning: "Kiri" },
    { hanzi: "做", pinyin: "zuo", pinyinTones: "zuò", meaning: "Melakukan / Membuat" },
    { hanzi: "坐", pinyin: "zuo", pinyinTones: "zuò", meaning: "Duduk / Naik (transportasi)" },
    { hanzi: "做飯", pinyin: "zuofan", pinyinTones: "zuòfàn", meaning: "Memasak" },
    { hanzi: "昨天", pinyin: "zuotian", pinyinTones: "zuótiān", meaning: "Kemarin" },
    { hanzi: "作業", pinyin: "zuoye", pinyinTones: "zuòyè", meaning: "PR / Tugas" },
    { hanzi: "足球", pinyin: "zuqiu", pinyinTones: "zúqiú", meaning: "Sepak bola" }
];

let currentWord = {};
let shuffledIndices = [];

// 2. Grab HTML elements
const playBtn = document.getElementById('playBtn');
const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const revealBtn = document.getElementById('revealBtn');
const playSlowBtn = document.getElementById('playSlowBtn');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const voiceSelect = document.getElementById('voiceSelect');
let voices = [];

const streakDisplay = document.getElementById('streakDisplay'); // Add this
let currentStreak = 0;

const welcomeModal = document.getElementById('welcomeModal');
const closeModalBtn = document.getElementById('closeModalBtn');

welcomeModal.style.display = 'flex';

// When they click the 'X', close the modal
closeModalBtn.addEventListener('click', () => {
    welcomeModal.style.display = 'none';
    guessInput.focus(); // Instantly puts their cursor in the box so they can type
});

function shuffleDeck() {
    // 1. Fill the array with numbers [0, 1, 2, ..., N]
    for (let i = 0; i < vocabList.length; i++) {
        shuffledIndices.push(i);
    }
    
    // 2. Shuffle them using the Fisher-Yates algorithm
    for (let i = shuffledIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledIndices[i], shuffledIndices[j]] = [shuffledIndices[j], shuffledIndices[i]]; // Swap elements
    }
    
    console.log("Deck reshuffled! Words remaining: " + shuffledIndices.length);
}

// 3. Pick a random word from the list
function loadNextWord() {
    if (shuffledIndices.length === 0) {
        shuffleDeck();
    }
    
    // Take the last index from our shuffled array and remove it
    const nextIndex = shuffledIndices.pop();
    currentWord = vocabList[nextIndex];
    
    // Reset the UI
    guessInput.value = '';
    feedback.innerHTML = '';
    nextBtn.style.display = 'none';
    revealBtn.style.display = 'inline-block'; 
    
    guessInput.focus();
    playAudio();
}

// 4. The Text-to-Speech function
function playAudio(speed = 0.8) {
    window.speechSynthesis.cancel(); 
    
    const utterance = new SpeechSynthesisUtterance(currentWord.hanzi);
    
    // 1. Set our safe, reliable baseline first
    utterance.lang = 'zh-TW'; 
    utterance.rate = speed;
    
    // 2. Only override the voice if they picked a specific, non-default option
    const selectedVoiceIndex = voiceSelect.value;
    if (selectedVoiceIndex !== "default" && voices[selectedVoiceIndex]) {
        utterance.voice = voices[selectedVoiceIndex];
    }
    
    window.speechSynthesis.speak(utterance);
    guessInput.focus();
}

// 5. Check the user's guess
function checkAnswer() {
    const userGuess = guessInput.value.trim().toLowerCase();
    
    // Check if guess matches pinyin OR the Indonesian meaning
    if (userGuess === currentWord.pinyin.toLowerCase() || userGuess === currentWord.meaning.toLowerCase()) {
        currentStreak++;
        streakDisplay.textContent = `🔥 Streak: ${currentStreak}`;
        streakDisplay.className = ''; 
        
        void streakDisplay.offsetWidth; 
        
        // Trigger the pop animation
        streakDisplay.classList.add('pop-effect');
        
        // Apply milestone colors!
        if (currentStreak >= 50) {
            streakDisplay.classList.add('streak-epic');
            streakDisplay.textContent = `⚡ Epic Streak: ${currentStreak}`;
        } else if (currentStreak >= 10) {
            streakDisplay.classList.add('streak-hot');
        }
        // We use innerHTML here so we can inject the <br> and <span> tags
        feedback.innerHTML = `Benar!<br><span class="reveal-text">${currentWord.hanzi} (${currentWord.pinyinTones}) - ${currentWord.meaning}</span>`;
        feedback.style.color = "#27ae60"; // A nice green
        nextBtn.style.display = "inline-block"; 
        revealBtn.style.display = "none";
    } else {
        currentStreak = 0;
        streakDisplay.textContent = `🔥 Streak: ${currentStreak}`;
        streakDisplay.className = '';
        feedback.innerHTML = "Salah, Coba dengar lagi!";
        feedback.style.color = "#e74c3c"; // A nice red
        guessInput.value = ''; // Clears the wrong answer
        guessInput.focus();
        playAudio();
    }
}

function populateVoiceList() {
    voices = window.speechSynthesis.getVoices();
    voiceSelect.innerHTML = ''; // Clear out the dropdown
    
    // --- THE NEW TWEAK: Add a safe default option at the top ---
    const defaultOption = document.createElement('option');
    defaultOption.value = "default";
    defaultOption.textContent = "⭐️ Default Browser Voice (zh-TW)";
    voiceSelect.appendChild(defaultOption);

    // Filter for Chinese voices
    const chineseVoices = voices.filter(voice => voice.lang.includes('zh'));
    
    chineseVoices.forEach((voice) => {
        const option = document.createElement('option');
        option.value = voices.indexOf(voice); 
        option.textContent = `${voice.name} (${voice.lang})`;
        voiceSelect.appendChild(option);
    });
}

window.speechSynthesis.onvoiceschanged = populateVoiceList;

// 6. Event Listeners
playBtn.addEventListener('click', () => playAudio(0.8));
playSlowBtn.addEventListener('click', () => playAudio(0.4));
submitBtn.addEventListener('click', checkAnswer);
nextBtn.addEventListener('click', loadNextWord);

// Allow pressing "Enter" to submit
guessInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        // If the 'Next' button is visible, they already answered correctly.
        if (nextBtn.style.display === 'inline-block') {
            loadNextWord();
        } else {
            // Otherwise, they are submitting a guess.
            checkAnswer();
        }
    }
});

function revealAnswer() {
    currentStreak = 0;
    streakDisplay.textContent = `🔥 Streak: ${currentStreak}`;
    streakDisplay.className = '';
    feedback.innerHTML = `Kunci jawaban :<br><span class="reveal-text">${currentWord.hanzi} (${currentWord.pinyinTones}) - ${currentWord.meaning}</span>`;
    feedback.style.color = "#e67e22"; // A nice orange color for a reveal
    
    nextBtn.style.display = "inline-block"; // Show the Next button
    revealBtn.style.display = "none";       // Hide the Reveal button
    guessInput.focus();                     // Keep focus so you can hit Enter!
}

// Don't forget to add the event listener for the click!
revealBtn.addEventListener('click', revealAnswer);

// Initialize the game on load
loadNextWord();

