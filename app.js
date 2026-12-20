/* ==========================================================================
   Chạm — Interactive Storefront Application Logic
   ========================================================================== */

(() => {
  'use strict';

  const FALLBACK_DATA = {
    brand: 'Chạm',
    tagline: 'Nghệ thuật Khô Bò & Khô Gà Thủ Công',
    currency: 'VND',
    heroImage: 'https://images.pexels.com/photos/16571601/pexels-photo-16571601/free-photo-of-top-view-of-meat-and-chili.jpeg?auto=compress&cs=tinysrgb&w=1600',
    storyImage: 'https://images.pexels.com/photos/32281630/pexels-photo-32281630/free-photo-of-assorted-spices-in-black-bowls-flat-lay.jpeg?auto=compress&cs=tinysrgb&w=1200',
    storyImageSecondary: 'https://images.pexels.com/photos/36453286/pexels-photo-36453286/free-photo-of-indonesian-spicy-chili-oil-with-garlic.jpeg?auto=compress&cs=tinysrgb&w=1200',
    comboImage: 'https://images.pexels.com/photos/18545156/pexels-photo-18545156/free-photo-of-food-on-a-cutting-board-in-a-rustic-room.jpeg?auto=compress&cs=tinysrgb&w=1200',
    settings: {
      brandName: 'Chạm',
      tagline: 'Khô Bò & Khô Gà Thủ Công',
      hotlineDisplay: '0325 331 020',
      hotlineTel: '0325331020',
      email: 'hello@chamfood.vn',
      address: '68 Thảo Điền, TP. Thủ Đức, TP. Hồ Chí Minh',
      hours: '08:00 – 21:30 (Tất cả các ngày)',
      announcementBadge: 'Ưu đãi hôm nay',
      freeshipThreshold: 300000,
      shippingFee: 30000,
      promoCode: 'CHAM10',
      promoDiscountPercent: 10,
      featuredComboId: 'combo-tiet-kiem',
      featuredComboVariantIdx: 1,
      comboHighlights: [
        '500g Khô Bò Miếng Mềm Cay Thượng Hạng',
        '500g Khô Gà Lá Chanh Truyền Thống',
        'Tặng kèm gói sốt tắc ớt thủ công đặc biệt',
        'Túi zip bạc hút chân không • Freeship toàn quốc'
      ]
    },
    hero: {
      eyebrow: 'Nghệ thuật ẩm thực thủ công Việt Nam',
      titleHtml: 'Đậm vị <em>Khô Bò &amp; Khô Gà</em> chế tác từ tâm người nghệ nhân',
      desc: 'Từng thớ thịt bò thăn và ức gà tươi tuyển chọn mỗi sáng, tẩm ướp thảo mộc gia truyền suốt 12 giờ rồi sấy chậm thủ công — giữ trọn vị ngọt tự nhiên, thơm nồng lá chanh và cay dịu nơi đầu lưỡi.',
      image: 'https://images.pexels.com/photos/16571601/pexels-photo-16571601/free-photo-of-top-view-of-meat-and-chili.jpeg?auto=compress&cs=tinysrgb&w=1600'
    },
    menu: {
      kicker: 'Thực đơn tinh tuyển',
      title: 'Tuyệt phẩm Khô Bò & Khô Gà Thủ Công',
      subtitle: 'Chọn trọng lượng phù hợp cho nhu cầu nhâm nhi, đãi tiệc hoặc biếu tặng. Mua càng nhiều, ưu đãi càng sâu.'
    },
    story: {
      kicker: 'Câu chuyện Chạm',
      title: 'Khi món ăn vặt trở thành tác phẩm thủ công',
      lead: 'Khởi nguồn từ căn bếp gia đình yêu vị cay nồng của sả ớt và hương thơm thanh mát của lá chanh Việt, Chạm nâng tầm khô bò và khô gà truyền thống thành trải nghiệm ẩm thực chỉn chu từ nguyên liệu đến bao bì.',
      quote: '“Một mẻ khô ngon không nằm ở sự vội vã — mà ở sự kiên nhẫn lắng nghe từng thớ thịt thấm đẫm hương sả, ớt và nắng gió.”',
      quoteAuthor: '— Nhà sáng lập Chạm',
      image: 'https://images.pexels.com/photos/32281630/pexels-photo-32281630/free-photo-of-assorted-spices-in-black-bowls-flat-lay.jpeg?auto=compress&cs=tinysrgb&w=1200',
      images: [
        'https://images.pexels.com/photos/32281630/pexels-photo-32281630/free-photo-of-assorted-spices-in-black-bowls-flat-lay.jpeg?auto=compress&cs=tinysrgb&w=1200'
      ],
      steps: [
        {
          num: '01',
          title: 'Tuyển chọn thịt tươi mỗi sáng',
          desc: 'Chỉ chọn phần thịt thăn bò ít gân và ức gà tươi loại 1 có chứng nhận vệ sinh an toàn thực phẩm, sơ chế ngay trong ngày.'
        },
        {
          num: '02',
          title: 'Tẩm ướp thảo mộc suốt 12 giờ',
          desc: 'Phối trộn thủ công ngũ vị hương, mật ong, tỏi Lý Sơn, sả băm và ớt hiểm theo tỷ lệ riêng để gia vị thấm sâu từng thớ thịt.'
        },
        {
          num: '03',
          title: 'Sấy chậm nhiệt độ chuẩn & đóng gói sạch',
          desc: 'Sấy đối lưu chậm giúp khô bò giữ độ mềm dẻo ngọt thịt, khô gà giòn tan ráo dầu, sau đó đóng túi zip hút chân không ngay khi còn thơm.'
        }
      ]
    },
    faq: [
      {
        q: 'Cách bảo quản Khô Bò & Khô Gà để giữ trọn độ ngon?',
        a: 'Sản phẩm Chạm được đóng túi zip/hũ kín chuẩn sạch. Bạn chỉ cần kéo kín miệng túi sau mỗi lần dùng, để nơi khô ráo thoáng mát, tránh ánh nắng trực tiếp. Với khô bò miếng mềm, bạn có thể bảo quản ngăn mát tủ lạnh để giữ vị ngọt lâu hơn.'
      },
      {
        q: 'Hạn sử dụng sản phẩm là bao lâu? Có chất bảo quản không?',
        a: '100% sản phẩm Chạm không dùng chất bảo quản, không phẩm màu công nghiệp. Do sản xuất mới mỗi ngày và sấy đạt chuẩn độ ẩm, hạn sử dụng là 3 tháng kể từ ngày sản xuất (ngon nhất trong 30 ngày đầu sau khi mở túi).'
      },
      {
        q: 'Thời gian giao hàng và phí vận chuyển như thế nào?',
        a: 'Nội thành TP.HCM & Hà Nội giao hỏa tốc 2–4 giờ hoặc trong ngày. Các tỉnh thành khác giao nhanh 2–3 ngày làm việc. Phí ship đồng giá 30.000đ và MIỄN PHÍ VẬN CHUYỂN cho đơn hàng từ 300.000đ trở lên.'
      },
      {
        q: 'Chính sách kiểm tra hàng và đổi trả tại Chạm?',
        a: 'Khách hàng được quyền đồng kiểm khi nhận hàng. Chạm cam kết hoàn tiền 100% hoặc 1 đổi 1 miễn phí trong vòng 7 ngày nếu sản phẩm có lỗi từ nhà sản xuất, bao bì rách hở hoặc không đúng mô tả.'
      },
      {
        q: 'Chạm có nhận gói quà tặng doanh nghiệp & dịp lễ không?',
        a: 'Có! Chúng tôi có sẵn các Set Hộp Quà Nghệ Nhân thiết kế sang trọng, hỗ trợ in thiệp chúc mừng miễn phí và chiết khấu hấp dẫn cho đơn hàng quà tặng số lượng lớn.'
      }
    ],
    products: [
      {
        id: 'kho-bo-mieng-mem',
        name: 'Khô Bò Miếng Mềm Cay',
        category: 'kho-bo',
        badge: 'Bán chạy #1',
        spicyLevel: 2,
        inStock: true,
        shortDesc: '100% thịt bắp bò tươi cắt miếng bản to, ướp sả ớt ngũ vị qua đêm và sấy dẻo giữ trọn độ mềm ngọt tự nhiên.',
        ingredients: 'Thịt bắp bò tươi (100%), sả tươi, tỏi Lý Sơn, ớt xiêm đỏ, ngũ vị hương, mật mía, nước mắm cốt.',
        image: 'https://images.pexels.com/photos/8250275/pexels-photo-8250275.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: '250g', price: 215000, originalPrice: 245000 },
          { weight: '500g', price: 415000, originalPrice: 475000 },
          { weight: '1kg', price: 790000, originalPrice: 920000 }
        ],
        rating: 4.9,
        soldCount: 1480
      },
      {
        id: 'kho-bo-soi-xe-tay',
        name: 'Khô Bò Sợi Xé Tay',
        category: 'kho-bo',
        badge: 'Thủ công',
        spicyLevel: 2,
        inStock: true,
        shortDesc: 'Từng thớ bò thăn xé tay tỉ mỉ, sợi dài bông mềm, thấm đẫm sốt sả gừng cay dịu, vắt thêm tắc cực bắt miệng.',
        ingredients: 'Thịt thăn bò tươi (100%), gừng non, sả băm, ớt bột Hàn Quốc, tiêu đen Phú Quốc, đường thốt nốt.',
        image: 'https://images.pexels.com/photos/32567880/pexels-photo-32567880/free-photo-of-delicious-south-african-biltong-snack.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: '250g', price: 195000, originalPrice: 225000 },
          { weight: '500g', price: 375000, originalPrice: 430000 },
          { weight: '1kg', price: 720000, originalPrice: 840000 }
        ],
        rating: 4.9,
        soldCount: 1120
      },
      {
        id: 'kho-bo-vien-truyen-thong',
        name: 'Khô Bò Viên Truyền Thống',
        category: 'kho-bo',
        badge: 'Đậm vị',
        spicyLevel: 2,
        inStock: true,
        shortDesc: 'Thịt đùi bò thái khối vuông vức vừa ăn, sấy chậm 8 giờ cho bề ngoài săn chắc, bên trong dai mềm thơm nức.',
        ingredients: 'Thịt đùi bò tươi (100%), thảo quả, hoa hồi, quế thanh, ớt hiểm, tỏi phi, mật ong rừng.',
        image: 'https://images.pexels.com/photos/7140429/pexels-photo-7140429.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: '250g', price: 225000, originalPrice: 255000 },
          { weight: '500g', price: 435000, originalPrice: 495000 },
          { weight: '1kg', price: 830000, originalPrice: 960000 }
        ],
        rating: 4.8,
        soldCount: 760
      },
      {
        id: 'kho-bo-que-say-gion',
        name: 'Khô Bò Que Sấy Giòn',
        category: 'kho-bo',
        badge: 'Mới ra mắt',
        spicyLevel: 3,
        inStock: true,
        shortDesc: 'Khô bò cắt thanh dài kiểu artisan, sấy khô giòn rụm kèm mè rang và ớt mảnh cay tê, cực hợp nhâm nhi cuối tuần.',
        ingredients: 'Thịt bò tươi nguyên khối (100%), mè trắng rang, ớt khô nguyên trái, sả, tiêu xanh, dầu điều.',
        image: 'https://images.pexels.com/photos/28902897/pexels-photo-28902897/free-photo-of-delicious-grilled-meat-skewers-on-wooden-stand.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: '250g', price: 205000, originalPrice: 235000 },
          { weight: '500g', price: 395000, originalPrice: 450000 },
          { weight: '1kg', price: 760000, originalPrice: 880000 }
        ],
        rating: 4.8,
        soldCount: 540
      },
      {
        id: 'kho-ga-la-chanh',
        name: 'Khô Gà Lá Chanh Truyền Thống',
        category: 'kho-ga',
        badge: 'Quốc dân',
        spicyLevel: 1,
        inStock: true,
        shortDesc: 'Ức gà ta tươi xé sợi vàng ươm, sấy giòn cùng lá chanh Bắc thái sợi thơm lừng, vị mặn ngọt hài hòa dễ ăn.',
        ingredients: 'Ức gà tươi chọn lọc (100%), lá chanh tươi sấy giòn, ớt trái sấy, sả, tỏi, nước mắm nhĩ, mật mía.',
        image: 'https://images.pexels.com/photos/37052506/pexels-photo-37052506/free-photo-of-indonesian-shredded-chicken-dish-close-up.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: '250g', price: 79000, originalPrice: 95000 },
          { weight: '500g', price: 149000, originalPrice: 180000 },
          { weight: '1kg', price: 285000, originalPrice: 350000 }
        ],
        rating: 4.9,
        soldCount: 2350
      },
      {
        id: 'kho-ga-bo-toi',
        name: 'Khô Gà Bơ Tỏi Giòn Rụm',
        category: 'kho-ga',
        badge: 'Yêu thích',
        spicyLevel: 1,
        inStock: true,
        shortDesc: 'Sợi gà giòn xốp áo đều bơ lạt béo thơm và tỏi Lý Sơn phi vàng giòn tan, không ngấy dầu, ăn là ghiền.',
        ingredients: 'Ức gà tươi (100%), bơ lạt Anchor, tỏi lát phi vàng giòn, ớt bột dịu, mật ong, muối hồng.',
        image: 'https://images.pexels.com/photos/33254639/pexels-photo-33254639/free-photo-of-close-up-of-crispy-fried-chicken-on-plate.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: '250g', price: 89000, originalPrice: 105000 },
          { weight: '500g', price: 169000, originalPrice: 199000 },
          { weight: '1kg', price: 320000, originalPrice: 385000 }
        ],
        rating: 4.9,
        soldCount: 1890
      },
      {
        id: 'kho-ga-cay-ot-hiem',
        name: 'Khô Gà Cay Nồng Ớt Hiểm',
        category: 'kho-ga',
        badge: 'Siêu cay',
        spicyLevel: 3,
        inStock: true,
        shortDesc: 'Dành riêng cho tín đồ ăn cay với sốt ớt hiểm giã tay và tiêu sọ rang thơm, sợi gà đỏ au cay nồng kích thích.',
        ingredients: 'Ức gà tươi (100%), ớt hiểm đỏ sấy nguyên trái, ớt bột, tiêu sọ, sả băm, tỏi, lá chanh.',
        image: 'https://images.pexels.com/photos/6368740/pexels-photo-6368740.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: '250g', price: 85000, originalPrice: 99000 },
          { weight: '500g', price: 159000, originalPrice: 189000 },
          { weight: '1kg', price: 299000, originalPrice: 360000 }
        ],
        rating: 4.8,
        soldCount: 980
      },
      {
        id: 'combo-tiet-kiem',
        name: 'Combo Khô Bò + Khô Gà Tiết Kiệm',
        category: 'combo',
        badge: 'Tiết kiệm 21%',
        spicyLevel: 2,
        inStock: true,
        shortDesc: 'Bộ đôi bán chạy nhất gồm Khô Bò Miếng Mềm Cay và Khô Gà Lá Chanh đóng túi zip bạc hút chân không tiện lợi.',
        ingredients: 'Khô Bò Miếng Mềm Cay + Khô Gà Lá Chanh Truyền Thống (tặng kèm gói sốt tắc ớt thủ công).',
        image: 'https://images.pexels.com/photos/18545156/pexels-photo-18545156/free-photo-of-food-on-a-cutting-board-in-a-rustic-room.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: '500g', price: 269000, originalPrice: 340000 },
          { weight: '1kg', price: 519000, originalPrice: 655000 },
          { weight: '1.5kg', price: 669000, originalPrice: 835000 }
        ],
        rating: 5.0,
        soldCount: 1640
      },
      {
        id: 'hop-qua-cham',
        name: 'Hộp Quà Thủ Công Chạm',
        category: 'combo',
        badge: 'Quà biếu sang trọng',
        spicyLevel: 2,
        inStock: true,
        shortDesc: 'Hộp cứng ép kim thiết kế nghệ thuật kèm túi xách và thiệp chúc, tuyển chọn đủ vị khô bò & khô gà thượng hạng.',
        ingredients: 'Mix Khô Bò Miếng, Khô Bò Sợi, Khô Gà Lá Chanh, Khô Gà Bơ Tỏi trong hũ nắp thiếc sang trọng.',
        image: 'https://images.pexels.com/photos/17878238/pexels-photo-17878238/free-photo-of-can-box-and-cup-in-basket.jpeg?auto=compress&cs=tinysrgb&w=900',
        variants: [
          { weight: 'Set 500g', price: 349000, originalPrice: 420000 },
          { weight: 'Set 1kg', price: 629000, originalPrice: 760000 }
        ],
        rating: 5.0,
        soldCount: 620
      },
      {
        id: 'gio-qua-tet-do-nhung',
        name: 'Set Quà Tết Hồng Phát (Tone Đỏ Nhung)',
        category: 'gio-qua-tet',
        badge: 'Tết 2026',
        spicyLevel: 0,
        inStock: true,
        shortDesc: 'Giỏ mây đan quai tròn viền đen phối hoa đỏ nhung, lá mạ vàng & quạt giấy sang trọng — đầy đủ vang mật ong, sô-cô-la, bánh thiếc ngôi sao, nho khô, cà phê & hạt dinh dưỡng.',
        ingredients: 'Rượu vang Auremiel White (Honey Wine), Sô-cô-la trái tim Ailisha, Hộp bánh thiếc ngôi sao Romantic Flower, Hũ hạt dinh dưỡng Organic Natural Seeds, Nho khô Sandra Raisins, Cà phê Aurea Café, Hộp bánh Wishes & giỏ mây hoa đỏ.',
        image: '/images/tet-do.jpg',
        variants: [
          { weight: 'Set Tiêu Chuẩn', price: 650000, originalPrice: 780000 },
          { weight: 'Set Cao Cấp (Túi & Thiệp)', price: 750000, originalPrice: 890000 }
        ],
        rating: 5.0,
        soldCount: 410
      },
      {
        id: 'gio-qua-tet-xanh-hoang-gia',
        name: 'Set Quà Tết An Khang (Tone Xanh Hoàng Gia)',
        category: 'gio-qua-tet',
        badge: 'Bán chạy Tết',
        spicyLevel: 0,
        inStock: true,
        shortDesc: 'Giỏ mây đan quai tròn viền đen phối hoa xanh dương – trắng – vàng kem tinh tế, sang trọng — món quà biếu đối tác, cấp trên và gia đình dịp Tết.',
        ingredients: 'Rượu vang Auremiel White (Honey Wine), Sô-cô-la trái tim Ailisha, Hộp bánh thiếc ngôi sao Romantic Flower tông xanh, Hũ hạt dinh dưỡng Organic Natural Seeds, Hộp cà phê & bánh kẹo Wishes tông xanh hoàng gia, giỏ mây hoa xanh kem.',
        image: '/images/tet-xanh.jpg',
        variants: [
          { weight: 'Set Tiêu Chuẩn', price: 650000, originalPrice: 780000 },
          { weight: 'Set Cao Cấp (Túi & Thiệp)', price: 750000, originalPrice: 890000 }
        ],
        rating: 5.0,
        soldCount: 295
      },
      {
        id: 'gio-qua-tet-hoang-kim',
        name: 'Set Quà Tết Phú Quý (Tone Vàng Hoàng Kim)',
        category: 'gio-qua-tet',
        badge: 'Quà biếu VIP',
        spicyLevel: 0,
        inStock: true,
        shortDesc: 'Giỏ mây đan quai tròn viền đen phối hoa trắng – đỏ nhung – vàng ánh kim đẳng cấp, kết hợp vang, cà phê Fusion Gold, bánh kẹo nhập khẩu & hạt dinh dưỡng.',
        ingredients: 'Rượu vang Auremiel White (Honey Wine), Sô-cô-la trái tim Ailisha, Hộp bánh thiếc ngôi sao vàng Romantic Flower, Hũ hạt dinh dưỡng Organic Natural Seeds, Cà phê Fusion Gold (Levant), Hộp bánh Wishes vàng kem & giỏ mây hoa trắng đỏ.',
        image: '/images/tet-vang.jpg',
        variants: [
          { weight: 'Set Tiêu Chuẩn', price: 680000, originalPrice: 820000 },
          { weight: 'Set Cao Cấp (Túi & Thiệp)', price: 790000, originalPrice: 950000 }
        ],
        rating: 5.0,
        soldCount: 520
      }
    ],
    reviews: [
      {
        id: 'rev-minh-thu',
        author: 'Minh Thư',
        location: 'Quận 7, TP.HCM',
        rating: 5,
        date: 'Vừa xong',
        product: 'Khô Bò Miếng Mềm Cay (500g)',
        verified: true,
        comment: 'Khô bò Chạm mềm ngọt chuẩn vị thịt bò thật, mùi sả ớt thơm lừng mở túi ra là muốn ăn liền. Giao hàng nhanh, đóng gói sạch sẽ, chắc chắn sẽ ủng hộ dài dài!'
      },
      {
        id: 'rev-yen-nhi',
        author: 'Yến Nhi',
        location: 'Quận Bình Thạnh, TP.HCM',
        rating: 5,
        date: 'Hôm nay',
        product: 'Khô Gà Lá Chanh Truyền Thống (500g)',
        verified: true,
        comment: 'Khô gà lá chanh giòn rụm, lá chanh xanh thơm phức mà không hề bị khô hay mặn gắt. Mình đặt 500g ăn cùng bạn bè chưa tới một buổi đã hết sạch!'
      },
      {
        id: 'rev-anh-duyen',
        author: 'Anh Duyên Đẹp Trai',
        location: 'TP. Thủ Đức, TP.HCM',
        rating: 5,
        date: 'Hôm nay',
        product: 'Combo Khô Bò + Khô Gà Tiết Kiệm (1kg)',
        verified: true,
        comment: 'Quá đỉnh luôn! Khô bò đậm đà, khô gà giòn tan, mồi bén hết sẩy cho mấy buổi tụ tập cuối tuần. Giá combo quá hời, shop tư vấn nhiệt tình 10 điểm không có nhưng!'
      },
      {
        id: 'rev-1',
        author: 'Minh Anh Nguyễn',
        location: 'Quận 3, TP.HCM',
        rating: 5,
        date: '2 ngày trước',
        product: 'Khô Bò Miếng Mềm Cay (500g)',
        verified: true,
        comment: 'Mở túi ra thơm nức mùi sả và ngũ vị luôn! Miếng bò dày, xé ra thấy rõ thớ thịt bò thật, mềm ẩm chứ không bị khô cứng hay pha bột. Cả văn phòng mình ăn thử xong gom đặt thêm 3kg.'
      },
      {
        id: 'rev-2',
        author: 'Hoàng Nam Trần',
        location: 'Cầu Giấy, Hà Nội',
        rating: 5,
        date: '5 ngày trước',
        product: 'Combo Khô Bò + Khô Gà Tiết Kiệm (1kg)',
        verified: true,
        comment: 'Giao ra Hà Nội 2 ngày nhận được, đóng gói hút chân không sạch sẽ lắm. Khô gà lá chanh giòn rụm, lá chanh xanh thơm không bị đắng. Combo giá quá hời so với chất lượng.'
      },
      {
        id: 'rev-3',
        author: 'Thảo Vy Lê',
        location: 'Hải Châu, Đà Nẵng',
        rating: 5,
        date: '1 tuần trước',
        product: 'Khô Gà Bơ Tỏi Giòn Rụm (500g)',
        verified: true,
        comment: 'Mê nhất vị bơ tỏi của Chạm, tỏi phi vàng giòn ngập hũ mà không hề bị hôi dầu. Bé nhà mình không ăn được cay nên vị này vừa vặn cực kỳ.'
      },
      {
        id: 'rev-4',
        author: 'Quốc Bảo Phạm',
        location: 'TP. Thủ Đức, TP.HCM',
        rating: 5,
        date: '1 tuần trước',
        product: 'Hộp Quà Thủ Công Chạm (Set 1kg)',
        verified: true,
        comment: 'Mua làm quà biếu đối tác rất ưng ý. Hộp thiết kế tinh tế, sang trọng, nhìn là thấy tâm huyết của người làm thủ công. Đối tác ăn khen ngon mãi.'
      },
      {
        id: 'rev-5',
        author: 'Ngọc Hân Võ',
        location: 'Ninh Kiều, Cần Thơ',
        rating: 5,
        date: '2 tuần trước',
        product: 'Khô Bò Sợi Xé Tay (250g)',
        verified: true,
        comment: 'Khô bò sợi xé tay vị đậm đà, vắt thêm trái tắc ăn kèm bánh tráng trộn hay nhâm nhi xem phim đều đỉnh. Đã ủng hộ shop lần thứ 4 rồi!'
      }
    ]
  };

  const STORAGE_KEY = 'nienie_artist_cart_v1';
  const LOCAL_STORE_OVERRIDE_KEY = 'cham_store_override_v2';
  const LOCAL_ORDERS_KEY = 'nienie_artist_orders_local_v1';

  const state = {
    data: FALLBACK_DATA,
    activeCategory: 'all',
    selectedVariants: {},
    cart: [],
    promoCode: '',
    quickViewProductId: null,
    quickViewVariantIdx: 0,
    quickViewQty: 1,
    quickViewImageIdx: 0,
    lastOrderSummaryText: ''
  };

  const dom = {
    navbar: document.getElementById('navbar'),
    navLinks: document.getElementById('navLinks'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    announcementBadge: document.getElementById('announcementBadge'),
    announcementText: document.getElementById('announcementText'),
    brandNameHeader: document.getElementById('brandNameHeader'),
    brandTaglineHeader: document.getElementById('brandTaglineHeader'),
    footerBrandName: document.getElementById('footerBrandName'),
    footerBrandTagline: document.getElementById('footerBrandTagline'),
    heroEyebrow: document.getElementById('heroEyebrow'),
    heroTitle: document.getElementById('heroTitle'),
    heroDesc: document.getElementById('heroDesc'),
    heroImage: document.getElementById('heroImage'),
    menuKicker: document.getElementById('menuKicker'),
    menuTitle: document.getElementById('menuTitle'),
    menuSubtitle: document.getElementById('menuSubtitle'),
    comboImage: document.getElementById('comboImage'),
    comboHighlights: document.getElementById('comboHighlights'),
    storyImage: document.getElementById('storyImage'),
    storyGallery: document.getElementById('storyGallery'),
    storyKicker: document.getElementById('storyKicker'),
    storyTitle: document.getElementById('storyTitle'),
    storyLead: document.getElementById('storyLead'),
    storyQuote: document.getElementById('storyQuote'),
    storyQuoteAuthor: document.getElementById('storyQuoteAuthor'),
    craftSteps: document.getElementById('craftSteps'),
    footerHotline: document.getElementById('footerHotline'),
    footerZaloLink: document.getElementById('footerZaloLink'),
    footerEmail: document.getElementById('footerEmail'),
    footerAddress: document.getElementById('footerAddress'),
    footerHours: document.getElementById('footerHours'),
    floatZaloLink: document.getElementById('floatZaloLink'),
    floatPhoneLink: document.getElementById('floatPhoneLink'),
    floatPhoneLabel: document.getElementById('floatPhoneLabel'),
    mobileHotlineLink: document.getElementById('mobileHotlineLink'),
    mobileZaloLink: document.getElementById('mobileZaloLink'),
    productsGrid: document.getElementById('productsGrid'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    reviewsGrid: document.getElementById('reviewsGrid'),
    faqList: document.getElementById('faqList'),
    comboTitle: document.getElementById('comboTitle'),
    comboDesc: document.getElementById('comboDesc'),
    comboPriceCurrent: document.getElementById('comboPriceCurrent'),
    comboPriceOld: document.getElementById('comboPriceOld'),
    comboDiscountTag: document.getElementById('comboDiscountTag'),
    addComboBtn: document.getElementById('addComboBtn'),
    cdHours: document.getElementById('cdHours'),
    cdMins: document.getElementById('cdMins'),
    cdSecs: document.getElementById('cdSecs'),
    openCartBtn: document.getElementById('openCartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartBackdrop: document.getElementById('cartBackdrop'),
    cartBadge: document.getElementById('cartBadge'),
    cartCountLabel: document.getElementById('cartCountLabel'),
    freeshipText: document.getElementById('freeshipText'),
    freeshipFill: document.getElementById('freeshipFill'),
    cartItemsList: document.getElementById('cartItemsList'),
    promoInput: document.getElementById('promoInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    promoFeedback: document.getElementById('promoFeedback'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartDiscountRow: document.getElementById('cartDiscountRow'),
    appliedPromoLabel: document.getElementById('appliedPromoLabel'),
    cartDiscount: document.getElementById('cartDiscount'),
    cartShipping: document.getElementById('cartShipping'),
    cartTotal: document.getElementById('cartTotal'),
    openCheckoutBtn: document.getElementById('openCheckoutBtn'),
    quickViewBackdrop: document.getElementById('quickViewBackdrop'),
    closeQuickViewBtn: document.getElementById('closeQuickViewBtn'),
    quickViewContent: document.getElementById('quickViewContent'),
    checkoutBackdrop: document.getElementById('checkoutBackdrop'),
    closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
    checkoutFormView: document.getElementById('checkoutFormView'),
    orderConfirmView: document.getElementById('orderConfirmView'),
    checkoutForm: document.getElementById('checkoutForm'),
    bankTransferHint: document.getElementById('bankTransferHint'),
    checkoutError: document.getElementById('checkoutError'),
    checkoutItemsMini: document.getElementById('checkoutItemsMini'),
    checkoutTotalsMini: document.getElementById('checkoutTotalsMini'),
    confirmPaymentBox: document.getElementById('confirmPaymentBox'),
    confirmReceipt: document.getElementById('confirmReceipt'),
    confirmZaloBtn: document.getElementById('confirmZaloBtn'),
    finishOrderBtn: document.getElementById('finishOrderBtn'),
    mobileCartBtn: document.getElementById('mobileCartBtn'),
    mobileCartBadge: document.getElementById('mobileCartBadge'),
    mobileCartText: document.getElementById('mobileCartText'),
    backToTopBtn: document.getElementById('backToTopBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  let revealObserver = null;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildZaloUrl(zaloInput, fallbackPhone) {
    const raw = String(zaloInput || '').trim();
    if (/^https?:\/\//i.test(raw)) return raw;
    if (/^zalo\.me\//i.test(raw)) return `https://${raw}`;
    const digits = (raw || String(fallbackPhone || '')).replace(/[^0-9+]/g, '').replace(/^\+84/, '0');
    return digits ? `https://zalo.me/${digits}` : 'https://zalo.me/0325331020';
  }

  function getSettings() {
    const s = state.data.settings || {};
    const d = FALLBACK_DATA.settings;
    const hotlineTel = (s.hotlineTel || s.hotlineDisplay || d.hotlineTel).replace(/\s+/g, '');
    return {
      brandName: s.brandName || d.brandName,
      tagline: s.tagline || d.tagline,
      hotlineDisplay: s.hotlineDisplay || d.hotlineDisplay,
      hotlineTel,
      zaloUrl: buildZaloUrl(s.zalo, hotlineTel),
      email: s.email || d.email,
      address: s.address || d.address,
      hours: s.hours || d.hours,
      announcementBadge: s.announcementBadge || d.announcementBadge,
      freeshipThreshold: Number(s.freeshipThreshold ?? d.freeshipThreshold),
      shippingFee: Number(s.shippingFee ?? d.shippingFee),
      promoCode: String(s.promoCode || d.promoCode).trim().toUpperCase(),
      promoDiscountPercent: Number(s.promoDiscountPercent ?? d.promoDiscountPercent),
      featuredComboId: s.featuredComboId || d.featuredComboId,
      featuredComboVariantIdx: Number(s.featuredComboVariantIdx ?? d.featuredComboVariantIdx),
      comboHighlights: Array.isArray(s.comboHighlights) && s.comboHighlights.length ? s.comboHighlights : d.comboHighlights,
      bank: s.bank || {},
      analytics: s.analytics || {}
    };
  }

  function getProductImages(product) {
    if (!product) return [];
    const out = [];
    const seen = new Set();
    const pushUnique = (u) => {
      const clean = String(u || '').trim();
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
      }
    };
    if (Array.isArray(product.images)) product.images.forEach(pushUnique);
    pushUnique(product.image);
    return out;
  }

  function stripDiacriticsUpper(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/[^A-Za-z0-9 ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toUpperCase();
  }

  function buildVietQrUrl({ bankId, accountNo, accountName, amount, addInfo }) {
    const cleanBank = encodeURIComponent(String(bankId || '').trim().toUpperCase());
    const cleanAcc = encodeURIComponent(String(accountNo || '').replace(/\s+/g, ''));
    if (!cleanBank || !cleanAcc) return '';
    const params = new URLSearchParams();
    if (amount && Number(amount) > 0) params.set('amount', String(Math.round(Number(amount))));
    if (addInfo) params.set('addInfo', stripDiacriticsUpper(addInfo).slice(0, 50));
    if (accountName) params.set('accountName', stripDiacriticsUpper(accountName).slice(0, 50));
    const qs = params.toString();
    return `https://img.vietqr.io/image/${cleanBank}-${cleanAcc}-compact2.png${qs ? `?${qs}` : ''}`;
  }

  function copyTextToClipboard(text) {
    const val = String(text ?? '');
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).catch(() => {});
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = val;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    ta.remove();
  }

  function buildProductShareUrl(productId) {
    try {
      const url = new URL(window.location.href);
      url.search = '';
      url.hash = '';
      if (productId) url.searchParams.set('sp', String(productId));
      return url.toString();
    } catch {
      return `${window.location.origin}/?sp=${encodeURIComponent(String(productId || ''))}`;
    }
  }

  function syncProductUrl(productId) {
    if (!window.history || !window.history.replaceState) return;
    try {
      const url = new URL(window.location.href);
      if (productId) {
        url.searchParams.set('sp', String(productId));
      } else {
        url.searchParams.delete('sp');
        if (url.hash && url.hash.startsWith('#sp=')) url.hash = '';
      }
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch {
      // Ignore history errors on restricted origins
    }
  }

  let analyticsLoadedKey = '';
  function initThirdPartyAnalytics() {
    const cfg = getSettings().analytics || {};
    const ga4Id = String(cfg.ga4Id || '').trim().toUpperCase();
    const fbPixelId = String(cfg.fbPixelId || '').replace(/\D+/g, '');
    const key = `${ga4Id}|${fbPixelId}`;
    if (key === '|' || analyticsLoadedKey === key) return;
    analyticsLoadedKey = key;

    if (/^G-[A-Z0-9]{6,20}$/.test(ga4Id) && !window.__chamGa4Loaded) {
      window.__chamGa4Loaded = true;
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', ga4Id);
    }

    if (/^\d{8,20}$/.test(fbPixelId) && !window.__chamFbPixelLoaded) {
      window.__chamFbPixelLoaded = true;
      /* eslint-disable */
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n; n.loaded = !0; n.version = '2.0';
        n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
      window.fbq('init', fbPixelId);
      window.fbq('track', 'PageView');
    }
  }

  function trackEvent(eventName, params = {}) {
    try {
      if (typeof window.va === 'function') {
        window.va('event', { name: eventName, data: params });
      }
      if (typeof window.gtag === 'function') {
        const gaMap = {
          view_product: 'view_item',
          add_to_cart: 'add_to_cart',
          begin_checkout: 'begin_checkout',
          purchase: 'purchase',
          contact_zalo: 'contact'
        };
        window.gtag('event', gaMap[eventName] || eventName, params);
      }
      if (typeof window.fbq === 'function') {
        if (eventName === 'view_product') {
          window.fbq('track', 'ViewContent', {
            content_ids: [params.product_id],
            content_name: params.product_name,
            content_type: 'product',
            value: Number(params.value || 0),
            currency: 'VND'
          });
        } else if (eventName === 'add_to_cart') {
          window.fbq('track', 'AddToCart', {
            content_ids: [params.product_id],
            content_name: params.product_name,
            content_type: 'product',
            value: Number(params.value || 0),
            currency: 'VND'
          });
        } else if (eventName === 'begin_checkout') {
          window.fbq('track', 'InitiateCheckout', {
            value: Number(params.value || 0),
            currency: 'VND',
            num_items: Number(params.items_count || 1)
          });
        } else if (eventName === 'purchase') {
          window.fbq('track', 'Purchase', {
            value: Number(params.value || 0),
            currency: 'VND',
            order_id: params.order_id
          });
        } else if (eventName === 'contact_zalo') {
          window.fbq('track', 'Contact', { source: params.source || 'web' });
        }
      }
    } catch {
      // Never break UX on analytics failure
    }
  }

  function formatVND(amount) {
    return Number(amount || 0).toLocaleString('vi-VN') + 'đ';
  }

  function calcSavePercent(price, originalPrice) {
    if (!originalPrice || originalPrice <= price) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  function renderSpicyIndicator(level, category) {
    if (Number(level) === 0 || category === 'gio-qua-tet') {
      return '<span class="spicy-indicator" title="Set Quà Tết Cao Cấp">🧧 <span>Quà Tết Cao Cấp</span></span>';
    }
    const labels = { 1: 'Cay nhẹ', 2: 'Cay vừa', 3: 'Cay nồng' };
    let chilies = '';
    for (let i = 1; i <= 3; i++) {
      chilies += `<span class="${i <= level ? '' : 'spicy-dim'}" aria-hidden="true">🌶️</span>`;
    }
    return `<span class="spicy-indicator" title="Độ cay: ${labels[level] || 'Cay vừa'}">${chilies} <span>${labels[level] || 'Cay vừa'}</span></span>`;
  }

  function getBadgeClass(badge) {
    if (!badge) return '';
    const lower = badge.toLowerCase();
    if (lower.includes('hết')) return 'badge-dark';
    if (lower.includes('quà') || lower.includes('tiết kiệm')) return 'badge-gold';
    if (lower.includes('thủ công') || lower.includes('mới')) return 'badge-dark';
    return '';
  }

  function getInitials(name) {
    const parts = String(name || 'KH').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function attachImageFallback(imgEl) {
    if (!imgEl) return;
    imgEl.addEventListener('error', () => {
      imgEl.classList.add('img-fallback');
    }, { once: true });
  }

  function showToast(message) {
    dom.toastContainer.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span aria-hidden="true">✦</span><span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-6px)';
      toast.style.transition = 'opacity 0.22s, transform 0.22s';
      setTimeout(() => toast.remove(), 240);
    }, 2100);
  }

  function setupScrollReveal(root = document) {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = root.querySelectorAll(
      '.hero-content, .hero-visual, .pillar-card, .product-card, .combo-spotlight-card, .story-visual, .craft-step, .review-card'
    );

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('reveal', 'reveal-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('reveal-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
    }

    targets.forEach((el, idx) => {
      if (!el.classList.contains('reveal-visible')) {
        el.classList.add('reveal');
        el.style.setProperty('--reveal-delay', `${(idx % 4) * 75}ms`);
        revealObserver.observe(el);
      }
    });
  }

  function triggerCartBounce() {
    [dom.cartBadge, dom.mobileCartBadge].forEach((badge) => {
      if (!badge) return;
      badge.classList.remove('badge-bounce');
      void badge.offsetWidth;
      badge.classList.add('badge-bounce');
    });
  }

  function spawnFlyToCart(sourceEl) {
    if (!sourceEl) return;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isMobile = window.innerWidth <= 720;
    const targetEl = isMobile && dom.mobileCartBtn ? dom.mobileCartBtn : dom.openCartBtn;
    if (!targetEl) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = targetEl.getBoundingClientRect();
    const orb = document.createElement('span');
    orb.className = 'fly-orb';
    orb.style.left = `${srcRect.left + srcRect.width / 2 - 12}px`;
    orb.style.top = `${srcRect.top + srcRect.height / 2 - 12}px`;
    document.body.appendChild(orb);

    requestAnimationFrame(() => {
      const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
      const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);
      orb.style.transform = `translate(${dx}px, ${dy}px) scale(0.35)`;
      orb.style.opacity = '0.15';
    });

    setTimeout(() => orb.remove(), 650);
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) state.cart = parsed;
      }
    } catch {
      state.cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors
    }
  }

  function syncCartPrices() {
    let changed = false;
    state.cart = state.cart.map((item) => {
      const prod = state.data.products.find((p) => p.id === item.productId);
      if (!prod) return item;
      const variant = prod.variants.find((v) => v.weight === item.weight);
      if (variant && (variant.price !== item.price || prod.name !== item.name || prod.image !== item.image)) {
        changed = true;
        return { ...item, name: prod.name, image: prod.image, price: variant.price };
      }
      return item;
    });
    if (changed) saveCart();
  }

  function getStoryImages(data) {
    const story = data?.story || {};
    if (Array.isArray(story.images)) {
      const cleaned = story.images.map((u) => String(u || '').trim()).filter(Boolean);
      if (cleaned.length > 0) return cleaned;
    }
    const primary = String(story.image || data?.storyImage || '').trim();
    return primary ? [primary] : [];
  }

  function mergeStoreData(incoming) {
    const incomingStory = incoming.story || {};
    const hasIncomingStoryImages = Array.isArray(incomingStory.images) && incomingStory.images.some((u) => String(u || '').trim());
    const fallbackStoryImg = String(incomingStory.image || incoming.storyImage || FALLBACK_DATA.story.image).trim();
    return {
      ...FALLBACK_DATA,
      ...incoming,
      settings: { ...FALLBACK_DATA.settings, ...(incoming.settings || {}) },
      hero: { ...FALLBACK_DATA.hero, ...(incoming.hero || {}) },
      menu: { ...FALLBACK_DATA.menu, ...(incoming.menu || {}) },
      story: {
        ...FALLBACK_DATA.story,
        ...incomingStory,
        images: hasIncomingStoryImages
          ? incomingStory.images.map((u) => String(u || '').trim()).filter(Boolean)
          : (fallbackStoryImg ? [fallbackStoryImg] : FALLBACK_DATA.story.images),
        steps: Array.isArray(incomingStory.steps) && incomingStory.steps.length
          ? incomingStory.steps
          : FALLBACK_DATA.story.steps
      },
      faq: Array.isArray(incoming.faq) && incoming.faq.length ? incoming.faq : FALLBACK_DATA.faq,
      products: Array.isArray(incoming.products) && incoming.products.length ? incoming.products : FALLBACK_DATA.products,
      reviews: Array.isArray(incoming.reviews) && incoming.reviews.length ? incoming.reviews : FALLBACK_DATA.reviews
    };
  }

  const STORE_CACHE_KEY = 'cham_store_cache_v1';

  async function loadStoreData() {
    // 0. Instant paint from last cached cloud store (avoids hydration text/image flash)
    try {
      const cached = localStorage.getItem(STORE_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
          state.data = mergeStoreData(parsed);
          renderSiteContent();
          renderProducts();
          renderReviews();
        }
      }
    } catch {
      // Ignore cache read error
    }

    // 1. Primary: Cloud store (/api/store backed by Vercel Blob)
    try {
      const apiRes = await fetch('/api/store', { cache: 'no-store' });
      if (apiRes.ok) {
        const apiJson = await apiRes.json();
        if (apiJson?.initialized && apiJson?.data && Array.isArray(apiJson.data.products) && apiJson.data.products.length > 0) {
          state.data = mergeStoreData(apiJson.data);
          try {
            localStorage.setItem(STORE_CACHE_KEY, JSON.stringify(apiJson.data));
          } catch {
            // Ignore quota error
          }
          return;
        }
      }
    } catch {
      // Offline or local static server without /api -> continue to fallback
    }

    // 2. Static JSON file fallback
    try {
      const res = await fetch('products-data.json', { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.products) && json.products.length > 0) {
          state.data = mergeStoreData(json);
        }
      }
    } catch {
      // file:// mode -> keep FALLBACK_DATA
    }

    // 3. Local preview override only when cloud store is unavailable
    try {
      const localOverride = localStorage.getItem(LOCAL_STORE_OVERRIDE_KEY);
      if (localOverride) {
        const parsed = JSON.parse(localOverride);
        if (parsed && Array.isArray(parsed.products) && parsed.products.length > 0) {
          state.data = mergeStoreData(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  function renderSiteContent() {
    const settings = getSettings();
    const hero = state.data.hero || FALLBACK_DATA.hero;
    const story = state.data.story || FALLBACK_DATA.story;
    const faq = state.data.faq || FALLBACK_DATA.faq;

    // Brand & Contact
    document.title = `${settings.brandName} — ${settings.tagline}`;
    if (dom.brandNameHeader) dom.brandNameHeader.textContent = settings.brandName;
    if (dom.brandTaglineHeader) dom.brandTaglineHeader.textContent = settings.tagline;
    if (dom.footerBrandName) dom.footerBrandName.textContent = settings.brandName;
    if (dom.footerBrandTagline) dom.footerBrandTagline.textContent = settings.tagline || state.data.tagline;

    const telHref = `tel:${settings.hotlineTel}`;
    if (dom.footerHotline) {
      dom.footerHotline.href = telHref;
      dom.footerHotline.textContent = settings.hotlineDisplay;
    }
    if (dom.footerZaloLink) {
      dom.footerZaloLink.href = settings.zaloUrl;
    }
    if (dom.footerEmail) {
      dom.footerEmail.href = `mailto:${settings.email}`;
      dom.footerEmail.textContent = settings.email;
    }
    if (dom.footerAddress) dom.footerAddress.textContent = settings.address;
    if (dom.footerHours) dom.footerHours.textContent = settings.hours;
    if (dom.floatZaloLink) {
      dom.floatZaloLink.href = settings.zaloUrl;
    }
    if (dom.floatPhoneLink) {
      dom.floatPhoneLink.href = telHref;
      dom.floatPhoneLink.title = `Gọi đặt hàng nhanh: ${settings.hotlineDisplay}`;
      dom.floatPhoneLink.setAttribute('aria-label', `Gọi hotline ${settings.hotlineDisplay}`);
    }
    if (dom.floatPhoneLabel) dom.floatPhoneLabel.textContent = settings.hotlineDisplay;
    if (dom.mobileHotlineLink) dom.mobileHotlineLink.href = telHref;
    if (dom.mobileZaloLink) dom.mobileZaloLink.href = settings.zaloUrl;

    // Announcement Bar
    if (dom.announcementBadge) dom.announcementBadge.textContent = settings.announcementBadge;
    if (dom.announcementText) {
      dom.announcementText.innerHTML = `
        Freeship toàn quốc đơn từ <strong>${formatVND(settings.freeshipThreshold)}</strong> &bull; Nhập mã
        <button type="button" class="promo-copy-pill" id="copyPromoBtn" title="Nhấn để sao chép mã giảm giá">
          ${escapeHtml(settings.promoCode)}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        </button>
        giảm ngay <strong>${settings.promoDiscountPercent}%</strong>
      `;
    }
    if (dom.promoInput) {
      dom.promoInput.placeholder = `Nhập mã giảm giá (VD: ${settings.promoCode})`;
    }

    // Hero
    if (dom.heroEyebrow) {
      dom.heroEyebrow.innerHTML = `<span class="eyebrow-dot"></span>${escapeHtml(hero.eyebrow)}`;
    }
    if (dom.heroTitle && hero.titleHtml) {
      dom.heroTitle.innerHTML = hero.titleHtml;
    }
    if (dom.heroDesc) dom.heroDesc.textContent = hero.desc;
    const heroImgSrc = hero.image || state.data.heroImage;
    if (heroImgSrc && dom.heroImage) {
      dom.heroImage.src = heroImgSrc;
      const heroFrame = dom.heroImage.closest('.hero-image-frame');
      if (heroFrame) {
        heroFrame.style.setProperty('--hero-bg', cssBgUrl(heroImgSrc));
      }
      attachImageFallback(dom.heroImage);
    }

    // Menu Header
    const menu = state.data.menu || FALLBACK_DATA.menu;
    if (dom.menuKicker) {
      dom.menuKicker.textContent = menu.kicker ?? '';
      dom.menuKicker.classList.toggle('hidden', !menu.kicker);
    }
    if (dom.menuTitle) {
      dom.menuTitle.textContent = menu.title || FALLBACK_DATA.menu.title;
    }
    if (dom.menuSubtitle) {
      dom.menuSubtitle.textContent = menu.subtitle ?? '';
      dom.menuSubtitle.classList.toggle('hidden', !menu.subtitle);
    }

    // Combo Spotlight
    const { comboImage, products } = state.data;
    const spotlightCombo =
      products.find((p) => p.id === settings.featuredComboId) ||
      products.find((p) => p.category === 'combo') ||
      products[0];

    if (spotlightCombo) {
      const vIdx = spotlightCombo.variants[settings.featuredComboVariantIdx]
        ? settings.featuredComboVariantIdx
        : 0;
      const featuredVariant = spotlightCombo.variants[vIdx] || spotlightCombo.variants[0];
      const savePct = calcSavePercent(featuredVariant.price, featuredVariant.originalPrice);

      if (dom.comboImage) {
        dom.comboImage.src = spotlightCombo.image || comboImage;
        attachImageFallback(dom.comboImage);
      }
      if (dom.comboTitle) dom.comboTitle.textContent = `${spotlightCombo.name} (${featuredVariant.weight})`;
      if (dom.comboDesc) dom.comboDesc.textContent = spotlightCombo.shortDesc;
      if (dom.comboPriceCurrent) dom.comboPriceCurrent.textContent = formatVND(featuredVariant.price);
      if (dom.comboPriceOld) dom.comboPriceOld.textContent = featuredVariant.originalPrice ? formatVND(featuredVariant.originalPrice) : '';
      if (dom.comboDiscountTag) {
        dom.comboDiscountTag.textContent = savePct > 0 ? `Tiết kiệm ${savePct}%` : 'Ưu đãi đặc biệt';
      }
      if (dom.comboHighlights) {
        dom.comboHighlights.innerHTML = settings.comboHighlights
          .map((line) => String(line || '').replace(/^\s*[•\-✦·]+\s*/, '').trim())
          .filter(Boolean)
          .map((line) => `<li>${escapeHtml(line)}</li>`)
          .join('');
      }
      if (dom.addComboBtn) {
        dom.addComboBtn.dataset.productId = spotlightCombo.id;
        dom.addComboBtn.dataset.variantIdx = String(vIdx);
      }
    }

    // Story
    const storyImages = getStoryImages(state.data);
    if (dom.storyGallery && storyImages.length > 0) {
      const n = storyImages.length;
      const countCls = n <= 3 ? `count-${n}` : `count-many${n % 2 === 1 ? ' is-odd' : ''}`;
      dom.storyGallery.className = `story-gallery ${countCls}`;
      dom.storyGallery.innerHTML = storyImages
        .map(
          (src, idx) => `
            <div class="story-image-wrap">
              <img
                ${idx === 0 ? 'id="storyImage"' : ''}
                src="${escapeHtml(src)}"
                alt="${escapeHtml(story.title || 'Quy trình chế biến thủ công Chạm')} (${idx + 1})"
                class="story-img"
                loading="lazy"
              />
            </div>
          `
        )
        .join('');
      dom.storyGallery.querySelectorAll('img').forEach(attachImageFallback);
      const visualEl = dom.storyGallery.closest('.story-visual');
      if (visualEl) visualEl.classList.toggle('has-multi', n > 1);
    }
    if (dom.storyKicker) dom.storyKicker.textContent = story.kicker;
    if (dom.storyTitle) dom.storyTitle.textContent = story.title;
    if (dom.storyLead) dom.storyLead.textContent = story.lead;
    if (dom.storyQuote) {
      dom.storyQuote.textContent = String(story.quote || '').trim().replace(/\s+([”"»])/g, '$1').replace(/([“"«])\s+/g, '$1');
    }
    if (dom.storyQuoteAuthor) dom.storyQuoteAuthor.textContent = story.quoteAuthor;
    if (dom.craftSteps && Array.isArray(story.steps)) {
      dom.craftSteps.innerHTML = story.steps
        .map(
          (st, i) => `
            <div class="craft-step">
              <span class="step-num">${escapeHtml(st.num || String(i + 1).padStart(2, '0'))}</span>
              <div>
                <h3>${escapeHtml(st.title)}</h3>
                <p>${escapeHtml(st.desc)}</p>
              </div>
            </div>
          `
        )
        .join('');
    }

    // FAQ
    if (dom.faqList && Array.isArray(faq)) {
      dom.faqList.innerHTML = faq
        .map(
          (item, idx) => `
            <div class="faq-item ${idx === 0 ? 'active' : ''}">
              <button type="button" class="faq-question" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                <span>${escapeHtml(item.q)}</span>
                <span class="faq-icon" aria-hidden="true">+</span>
              </button>
              <div class="faq-answer">
                <p>${escapeHtml(item.a)}</p>
              </div>
            </div>
          `
        )
        .join('');
    }
  }

  const CATEGORY_ORDER = {
    'kho-bo': 1,
    'kho-ga': 2,
    'kho-heo': 3,
    combo: 4,
    'gio-qua-tet': 5
  };

  const PRODUCT_SECTIONS = [
    {
      id: 'kho-bo',
      title: 'Khô Bò Thủ Công',
      subtitle: 'Thịt bò tươi tuyển chọn, tẩm ướp đậm vị & sấy chậm mềm ngon',
      categories: ['kho-bo']
    },
    {
      id: 'kho-ga',
      title: 'Khô Gà Thủ Công',
      subtitle: 'Ức gà tươi xé sợi vàng giòn, thơm nồng lá chanh & bơ tỏi',
      categories: ['kho-ga']
    },
    {
      id: 'kho-heo',
      title: 'Khô Heo Thủ Công',
      subtitle: 'Thớ thịt heo săn giòn, áo đều tỏi phi & gia vị cay dịu',
      categories: ['kho-heo']
    },
    {
      id: 'combo',
      title: 'Combo & Hộp Quà Tặng',
      subtitle: 'Tiết kiệm hơn & sẵn sàng biếu tặng tinh tế',
      categories: ['combo']
    },
    {
      id: 'tet',
      title: 'Giỏ Quà Tết Sang Trọng',
      subtitle: 'Tuyển chọn quà biếu doanh nghiệp & gia đình dịp Tết',
      categories: ['gio-qua-tet']
    }
  ];

  function sortProductsByCategory(list) {
    return list
      .map((item, idx) => ({ item, idx }))
      .sort((a, b) => {
        const orderA = CATEGORY_ORDER[a.item.category] ?? 99;
        const orderB = CATEGORY_ORDER[b.item.category] ?? 99;
        if (orderA !== orderB) return orderA - orderB;
        return a.idx - b.idx;
      })
      .map((entry) => entry.item);
  }

  function cssBgUrl(url) {
    const safe = String(url || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\)/g, '\\)');
    return safe ? `url('${safe}')` : 'none';
  }

  function renderProductCard(product) {
    const vIdx = state.selectedVariants[product.id] ?? 0;
    const variant = product.variants[vIdx] || product.variants[0];
    const savePct = calcSavePercent(variant.price, variant.originalPrice);
    const outOfStock = product.inStock === false;
    const badgeText = outOfStock ? 'Tạm hết hàng' : product.badge;
    const images = getProductImages(product);
    const coverImg = images[0] || product.image;

    const variantPills = product.variants
      .map(
        (v, idx) => `
          <button
            type="button"
            class="variant-pill ${idx === vIdx ? 'active' : ''}"
            data-action="select-variant"
            data-product-id="${escapeHtml(product.id)}"
            data-variant-idx="${idx}"
          >${escapeHtml(v.weight)}</button>
        `
      )
      .join('');

    return `
      <article
        class="product-card ${outOfStock ? 'out-of-stock' : ''}"
        data-product-id="${escapeHtml(product.id)}"
        data-category="${escapeHtml(product.category)}"
        role="button"
        tabindex="0"
        aria-label="Xem chi tiết ${escapeHtml(product.name)}"
      >
        <div class="product-media" style="--media-bg: ${escapeHtml(cssBgUrl(coverImg))};">
          <img
            src="${escapeHtml(coverImg)}"
            alt="${escapeHtml(product.name)}"
            class="product-img"
            loading="lazy"
          />
          ${badgeText ? `<span class="product-badge ${getBadgeClass(badgeText)}">${escapeHtml(badgeText)}</span>` : ''}
          ${images.length > 1 ? `<span class="product-photo-count" aria-label="${images.length} hình ảnh">📷 ${images.length}</span>` : ''}
          <span class="quickview-trigger" aria-hidden="true">Xem chi tiết</span>
        </div>
        <div class="product-body">
          <div class="product-meta-top">
            ${renderSpicyIndicator(product.spicyLevel, product.category)}
            <span class="product-rating">★ <strong>${Number(product.rating || 5).toFixed(1)}</strong> (${Number(product.soldCount || 0).toLocaleString('vi-VN')})</span>
          </div>
          <h3 class="product-title">${escapeHtml(product.name)}</h3>
          <p class="product-desc">${escapeHtml(product.shortDesc)}</p>
          <div class="variant-pills" role="group" aria-label="Chọn trọng lượng">
            ${variantPills}
          </div>
          <div class="product-price-row">
            <span class="price-current">${formatVND(variant.price)}</span>
            ${variant.originalPrice ? `<span class="price-original">${formatVND(variant.originalPrice)}</span>` : ''}
            ${savePct > 0 ? `<span class="price-save">-${savePct}%</span>` : ''}
          </div>
          <button
            type="button"
            class="btn btn-primary add-to-cart-btn"
            data-action="add-to-cart"
            data-product-id="${escapeHtml(product.id)}"
            data-variant-idx="${vIdx}"
            ${outOfStock ? 'disabled' : ''}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            ${outOfStock ? 'Tạm hết hàng' : 'Thêm vào giỏ'}
          </button>
        </div>
      </article>
    `;
  }

  function renderProducts() {
    const allProducts = sortProductsByCategory(state.data.products || []);

    if (state.activeCategory === 'all') {
      if (allProducts.length === 0) {
        dom.productsGrid.className = 'products-grid';
        dom.productsGrid.innerHTML =
          '<div class="products-empty"><p>Chưa có sản phẩm nào. Vui lòng quay lại sau hoặc liên hệ hotline để đặt hàng.</p></div>';
        return;
      }

      const assigned = new Set();
      const groups = [];

      PRODUCT_SECTIONS.forEach((sec) => {
        const items = allProducts.filter((p) => {
          if (sec.categories.includes(p.category)) {
            assigned.add(p.id);
            return true;
          }
          return false;
        });
        if (items.length > 0) {
          groups.push({ ...sec, items });
        }
      });

      const otherItems = allProducts.filter((p) => !assigned.has(p.id));
      if (otherItems.length > 0) {
        groups.push({
          id: 'other',
          title: 'Sản Phẩm Khác',
          subtitle: 'Tuyển chọn đặc biệt từ Chạm',
          items: otherItems
        });
      }

      dom.productsGrid.className = 'products-sections';
      dom.productsGrid.innerHTML = groups
        .map(
          (group, idx) => `
            <div class="product-group" data-group="${escapeHtml(group.id)}">
              <div class="product-group-head">
                <div class="product-group-title-wrap">
                  <span class="product-group-tag">${String(idx + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 class="product-group-title">${escapeHtml(group.title)}</h3>
                    <p class="product-group-sub">${escapeHtml(group.subtitle)}</p>
                  </div>
                </div>
                <span class="product-group-count">${group.items.length} sản phẩm</span>
              </div>
              <div class="products-grid">
                ${group.items.map(renderProductCard).join('')}
              </div>
            </div>
          `
        )
        .join('');
    } else {
      const filtered = allProducts.filter((p) => p.category === state.activeCategory);
      dom.productsGrid.className = 'products-grid';

      if (filtered.length === 0) {
        dom.productsGrid.innerHTML =
          '<div class="products-empty"><p>Chưa có sản phẩm nào trong danh mục này. Vui lòng chọn danh mục khác hoặc liên hệ hotline để đặt hàng.</p></div>';
        return;
      }

      dom.productsGrid.innerHTML = filtered.map(renderProductCard).join('');
    }

    dom.productsGrid.querySelectorAll('img').forEach(attachImageFallback);
    setupScrollReveal(dom.productsGrid);
  }

  function updateCardVariant(cardEl, productId, variantIdx) {
    const product = state.data.products.find((p) => p.id === productId);
    if (!product || !cardEl) return;
    const variant = product.variants[variantIdx] || product.variants[0];
    const savePct = calcSavePercent(variant.price, variant.originalPrice);

    state.selectedVariants[productId] = variantIdx;

    cardEl.querySelectorAll('.variant-pill').forEach((pill, idx) => {
      pill.classList.toggle('active', idx === variantIdx);
    });

    const priceRow = cardEl.querySelector('.product-price-row');
    if (priceRow) {
      priceRow.innerHTML = `
        <span class="price-current price-pop">${formatVND(variant.price)}</span>
        ${variant.originalPrice ? `<span class="price-original">${formatVND(variant.originalPrice)}</span>` : ''}
        ${savePct > 0 ? `<span class="price-save">-${savePct}%</span>` : ''}
      `;
    }

    const addBtn = cardEl.querySelector('.add-to-cart-btn');
    if (addBtn) addBtn.dataset.variantIdx = String(variantIdx);
  }

  function renderReviews() {
    const reviews = state.data.reviews || [];
    dom.reviewsGrid.innerHTML = reviews
      .map(
        (rev) => `
          <article class="review-card">
            <div class="review-top-row">
              <div class="review-stars" aria-label="${rev.rating} sao">${'★'.repeat(Math.max(1, Math.min(5, Number(rev.rating || 5))))}</div>
              ${rev.verified ? '<span class="verified-badge">✓ Đã mua hàng</span>' : ''}
            </div>
            <p class="review-comment">“${escapeHtml(rev.comment)}”</p>
            <span class="review-product-tag">${escapeHtml(rev.product)}</span>
            <div class="review-author">
              <div class="review-avatar" aria-hidden="true">${escapeHtml(getInitials(rev.author))}</div>
              <div>
                <strong>${escapeHtml(rev.author)}</strong>
                <span>${escapeHtml(rev.location)} &bull; ${escapeHtml(rev.date)}</span>
              </div>
            </div>
          </article>
        `
      )
      .join('');
    setupScrollReveal(dom.reviewsGrid);
  }

  function getCartTotals() {
    const settings = getSettings();
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const isPromoValid = settings.promoCode && state.promoCode === settings.promoCode;
    const discount = isPromoValid ? Math.round(subtotal * (settings.promoDiscountPercent / 100)) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 || subtotal >= settings.freeshipThreshold ? 0 : settings.shippingFee;
    const total = afterDiscount + shipping;
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    return { subtotal, discount, shipping, total, totalQty, settings };
  }

  function addToCart(productId, variantIdx = 0, qty = 1, sourceEl = null) {
    const product = state.data.products.find((p) => p.id === productId);
    if (!product) return;
    if (product.inStock === false) {
      showToast('Sản phẩm này hiện đang tạm hết hàng');
      return;
    }
    const variant = product.variants[variantIdx] || product.variants[0];

    const existing = state.cart.find(
      (item) => item.productId === product.id && item.weight === variant.weight
    );

    const prodImages = getProductImages(product);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        productId: product.id,
        name: product.name,
        image: prodImages[0] || product.image,
        weight: variant.weight,
        price: variant.price,
        qty
      });
    }

    saveCart();
    renderCart();
    triggerCartBounce();
    spawnFlyToCart(sourceEl);
    trackEvent('add_to_cart', {
      product_id: product.id,
      product_name: product.name,
      variant: variant.weight,
      value: variant.price * qty,
      currency: 'VND',
      quantity: qty
    });
    showToast(`Đã thêm ${product.name} (${variant.weight}) vào giỏ hàng`);
  }

  function updateCartItemQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const { subtotal, discount, shipping, total, totalQty, settings } = getCartTotals();

    dom.cartBadge.textContent = totalQty;
    if (dom.mobileCartBadge) dom.mobileCartBadge.textContent = totalQty;
    if (dom.mobileCartText) {
      dom.mobileCartText.textContent = totalQty > 0 ? `Giỏ hàng • ${formatVND(total)}` : 'Giỏ hàng';
    }
    dom.cartCountLabel.textContent = `${totalQty} sản phẩm`;

    const threshold = Math.max(1, settings.freeshipThreshold);
    const progress = Math.min(100, Math.round((subtotal / threshold) * 100));
    dom.freeshipFill.style.width = `${progress}%`;
    if (subtotal >= settings.freeshipThreshold) {
      dom.freeshipText.className = 'freeship-text achieved';
      dom.freeshipText.innerHTML = '🎉 Chúc mừng! Đơn hàng của bạn đã được <strong>Freeship toàn quốc</strong>';
    } else {
      const remaining = settings.freeshipThreshold - subtotal;
      dom.freeshipText.className = 'freeship-text';
      dom.freeshipText.innerHTML = `Mua thêm <strong>${formatVND(remaining)}</strong> để được <strong>Freeship toàn quốc</strong>`;
    }

    if (state.cart.length === 0) {
      dom.cartItemsList.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon" aria-hidden="true">🛍️</div>
          <p>Giỏ hàng của bạn đang trống.<br />Hãy chọn ngay vài gói khô bò, khô gà, khô heo thơm ngon nhé!</p>
          <button type="button" class="btn btn-primary btn-sm" id="emptyExploreBtn">Khám phá thực đơn</button>
        </div>
      `;
      const exploreBtn = document.getElementById('emptyExploreBtn');
      if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
          closeCart();
          document.getElementById('san-pham')?.scrollIntoView({ behavior: 'smooth' });
        });
      }
      dom.openCheckoutBtn.disabled = true;
      dom.openCheckoutBtn.style.opacity = '0.55';
    } else {
      dom.cartItemsList.innerHTML = state.cart
        .map(
          (item, idx) => `
            <div class="cart-item">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="cart-item-img" />
              <div class="cart-item-info">
                <div class="cart-item-top">
                  <h4 class="cart-item-title">${escapeHtml(item.name)}</h4>
                  <button type="button" class="cart-remove-btn" data-action="remove-cart-item" data-idx="${idx}" aria-label="Xóa sản phẩm">&times;</button>
                </div>
                <p class="cart-item-variant">Trọng lượng: ${escapeHtml(item.weight)}</p>
                <div class="cart-item-bottom">
                  <div class="qty-control">
                    <button type="button" class="qty-btn" data-action="dec-cart-item" data-idx="${idx}" aria-label="Giảm số lượng">−</button>
                    <span class="qty-value">${item.qty}</span>
                    <button type="button" class="qty-btn" data-action="inc-cart-item" data-idx="${idx}" aria-label="Tăng số lượng">+</button>
                  </div>
                  <span class="cart-item-price">${formatVND(item.price * item.qty)}</span>
                </div>
              </div>
            </div>
          `
        )
        .join('');
      dom.cartItemsList.querySelectorAll('img').forEach(attachImageFallback);
      dom.openCheckoutBtn.disabled = false;
      dom.openCheckoutBtn.style.opacity = '1';
    }

    dom.cartSubtotal.textContent = formatVND(subtotal);
    if (discount > 0) {
      dom.cartDiscountRow.classList.remove('hidden');
      dom.appliedPromoLabel.textContent = state.promoCode;
      dom.cartDiscount.textContent = `-${formatVND(discount)}`;
    } else {
      dom.cartDiscountRow.classList.add('hidden');
    }

    dom.cartShipping.textContent = shipping === 0 ? 'Miễn phí' : formatVND(shipping);
    dom.cartTotal.textContent = formatVND(total);
  }

  function openQuickView(productId) {
    const product = state.data.products.find((p) => p.id === productId);
    if (!product) return;

    state.quickViewProductId = productId;
    state.quickViewVariantIdx = state.selectedVariants[productId] ?? 0;
    state.quickViewQty = 1;
    state.quickViewImageIdx = 0;

    syncProductUrl(productId);
    const variant = product.variants[state.quickViewVariantIdx] || product.variants[0];
    trackEvent('view_product', {
      product_id: product.id,
      product_name: product.name,
      category: product.category,
      value: variant?.price || 0,
      currency: 'VND'
    });

    renderQuickView();
    dom.quickViewBackdrop.classList.add('open');
    dom.quickViewBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function renderQuickView() {
    const product = state.data.products.find((p) => p.id === state.quickViewProductId);
    if (!product) return;
    const variant = product.variants[state.quickViewVariantIdx] || product.variants[0];
    const savePct = calcSavePercent(variant.price, variant.originalPrice);
    const outOfStock = product.inStock === false;
    const settings = getSettings();
    const images = getProductImages(product);
    const activeImgIdx = Math.max(0, Math.min(images.length - 1, state.quickViewImageIdx || 0));
    state.quickViewImageIdx = activeImgIdx;
    const activeImgUrl = images[activeImgIdx] || product.image;

    const pills = product.variants
      .map(
        (v, idx) => `
          <button
            type="button"
            class="variant-pill ${idx === state.quickViewVariantIdx ? 'active' : ''}"
            data-action="qv-variant"
            data-variant-idx="${idx}"
          >${escapeHtml(v.weight)}</button>
        `
      )
      .join('');

    const thumbsHtml = images.length > 1
      ? `
        <div class="qv-thumbs" role="tablist" aria-label="Chọn hình ảnh sản phẩm">
          ${images.map((url, idx) => `
            <button
              type="button"
              class="qv-thumb-btn ${idx === activeImgIdx ? 'active' : ''}"
              data-action="qv-img-select"
              data-img-idx="${idx}"
              aria-label="Xem ảnh ${idx + 1}"
              aria-selected="${idx === activeImgIdx}"
            >
              <img src="${escapeHtml(url)}" alt="${escapeHtml(product.name)} - ảnh ${idx + 1}" loading="lazy" />
            </button>
          `).join('')}
        </div>
      `
      : '';

    dom.quickViewContent.innerHTML = `
      <div class="qv-gallery">
        <div class="qv-image-box" style="--media-bg: ${escapeHtml(cssBgUrl(activeImgUrl))};">
          <img src="${escapeHtml(activeImgUrl)}" alt="${escapeHtml(product.name)}" />
          ${images.length > 1 ? `
            <button type="button" class="qv-nav-btn qv-prev" data-action="qv-img-prev" aria-label="Ảnh trước">‹</button>
            <button type="button" class="qv-nav-btn qv-next" data-action="qv-img-next" aria-label="Ảnh tiếp theo">›</button>
            <span class="qv-img-counter" aria-live="polite">${activeImgIdx + 1} / ${images.length}</span>
          ` : ''}
        </div>
        ${thumbsHtml}
      </div>
      <div class="qv-info">
        <div class="product-meta-top">
          ${renderSpicyIndicator(product.spicyLevel, product.category)}
          <span class="product-rating">★ <strong>${Number(product.rating || 5).toFixed(1)}</strong> &bull; Đã bán ${Number(product.soldCount || 0).toLocaleString('vi-VN')}</span>
        </div>
        <h3 id="qvTitle">${escapeHtml(product.name)}</h3>
        <p class="section-subtitle" style="font-size: 0.92rem;">${escapeHtml(product.shortDesc)}</p>
        <div class="qv-ingredients">
          <strong>Thành phần chuẩn sạch:</strong> ${escapeHtml(product.ingredients)}
        </div>
        <div class="variant-pills">${pills}</div>
        <div class="product-price-row" style="margin-bottom: 10px;">
          <span class="price-current price-pop" style="font-size: 1.45rem;">${formatVND(variant.price)}</span>
          ${variant.originalPrice ? `<span class="price-original">${formatVND(variant.originalPrice)}</span>` : ''}
          ${savePct > 0 ? `<span class="price-save">Tiết kiệm ${savePct}%</span>` : ''}
        </div>
        <div class="qv-qty-row">
          <div class="qty-control">
            <button type="button" class="qty-btn" data-action="qv-dec" aria-label="Giảm số lượng">−</button>
            <span class="qty-value" id="qvQtyVal">${state.quickViewQty}</span>
            <button type="button" class="qty-btn" data-action="qv-inc" aria-label="Tăng số lượng">+</button>
          </div>
          <button type="button" class="btn btn-primary btn-md" style="flex: 1;" data-action="qv-add" ${outOfStock ? 'disabled' : ''}>
            ${outOfStock ? 'Tạm hết hàng' : `Thêm vào giỏ &bull; ${formatVND(variant.price * state.quickViewQty)}`}
          </button>
        </div>
        <div class="qv-secondary-actions">
          <a href="${escapeHtml(settings.zaloUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-zalo-outline btn-sm" data-action="qv-zalo">
            Nhắn Zalo tư vấn món này
          </a>
          <button type="button" class="btn btn-secondary btn-sm" data-action="qv-share">
            Sao chép link sản phẩm
          </button>
        </div>
      </div>
    `;

    dom.quickViewContent.querySelectorAll('img').forEach(attachImageFallback);
  }

  function closeQuickView() {
    if (!dom.quickViewBackdrop.classList.contains('open')) return;
    dom.quickViewBackdrop.classList.remove('open');
    dom.quickViewBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    syncProductUrl(null);
  }

  function updateBankTransferHint() {
    if (!dom.bankTransferHint) return;
    const selected = dom.checkoutForm.querySelector('input[name="paymentMethod"]:checked')?.value || 'COD';
    if (selected !== 'BANK') {
      dom.bankTransferHint.classList.add('hidden');
      return;
    }
    const bank = getSettings().bank || {};
    if (bank.bankId && bank.accountNo) {
      dom.bankTransferHint.innerHTML = `💡 Sau khi bấm <strong>Xác nhận đặt hàng</strong>, hệ thống sẽ hiện ngay <strong>mã VietQR ${escapeHtml(bank.bankName || bank.bankId)}</strong> điền sẵn đúng số tiền &amp; mã đơn hàng.`;
    } else {
      dom.bankTransferHint.innerHTML = '💡 Sau khi đặt đơn, bạn bấm nút <strong>Nhắn Zalo</strong> để Chạm gửi số tài khoản ngân hàng &amp; xác nhận nhanh nhé!';
    }
    dom.bankTransferHint.classList.remove('hidden');
  }

  function openCart() {
    renderCart();
    dom.cartBackdrop.classList.add('open');
    dom.cartBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    dom.cartBackdrop.classList.remove('open');
    dom.cartBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openCheckout() {
    if (state.cart.length === 0) {
      showToast('Giỏ hàng đang trống, hãy thêm sản phẩm trước nhé!');
      return;
    }
    closeCart();
    dom.checkoutFormView.classList.remove('hidden');
    dom.orderConfirmView.classList.add('hidden');
    dom.checkoutError.classList.add('hidden');
    if (dom.confirmPaymentBox) dom.confirmPaymentBox.classList.add('hidden');

    const { subtotal, discount, shipping, total, totalQty } = getCartTotals();
    trackEvent('begin_checkout', { value: total, currency: 'VND', items_count: totalQty });

    dom.checkoutItemsMini.innerHTML = state.cart
      .map(
        (item) => `
          <div class="mini-item">
            <div>
              <span class="mini-item-name">${escapeHtml(item.name)}</span>
              <span class="mini-item-meta">${escapeHtml(item.weight)} &times; ${item.qty}</span>
            </div>
            <span class="mini-item-price">${formatVND(item.price * item.qty)}</span>
          </div>
        `
      )
      .join('');

    dom.checkoutTotalsMini.innerHTML = `
      <div class="cart-summary-lines" style="margin-bottom: 0;">
        <div class="summary-line"><span>Tạm tính</span><span>${formatVND(subtotal)}</span></div>
        ${discount > 0 ? `<div class="summary-line discount-line"><span>Mã ${escapeHtml(state.promoCode)}</span><span>-${formatVND(discount)}</span></div>` : ''}
        <div class="summary-line"><span>Phí vận chuyển</span><span>${shipping === 0 ? 'Miễn phí' : formatVND(shipping)}</span></div>
        <div class="summary-line total-line"><span>Tổng thanh toán</span><span>${formatVND(total)}</span></div>
      </div>
    `;

    updateBankTransferHint();
    dom.checkoutBackdrop.classList.add('open');
    dom.checkoutBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckout() {
    dom.checkoutBackdrop.classList.remove('open');
    dom.checkoutBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function startCountdown() {
    let remainingSeconds = 5 * 3600 + 42 * 60 + 18;
    const tick = () => {
      if (remainingSeconds <= 0) remainingSeconds = 6 * 3600;
      const h = Math.floor(remainingSeconds / 3600);
      const m = Math.floor((remainingSeconds % 3600) / 60);
      const s = remainingSeconds % 60;
      if (dom.cdHours) dom.cdHours.textContent = String(h).padStart(2, '0');
      if (dom.cdMins) dom.cdMins.textContent = String(m).padStart(2, '0');
      if (dom.cdSecs) dom.cdSecs.textContent = String(s).padStart(2, '0');
      remainingSeconds -= 1;
    };
    tick();
    setInterval(tick, 1000);
  }

  function bindEvents() {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      dom.navbar.classList.toggle('scrolled', y > 20);
      dom.backToTopBtn.classList.toggle('visible', y > 480);
    }, { passive: true });

    dom.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    dom.mobileMenuBtn.addEventListener('click', () => {
      const isOpen = dom.navLinks.classList.toggle('open');
      dom.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    dom.navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        dom.navLinks.classList.remove('open');
        dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Event delegation on announcement bar so dynamic code re-renders keep copy working
    document.addEventListener('click', (e) => {
      if (e.target.closest('#copyPromoBtn')) {
        const settings = getSettings();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(settings.promoCode).catch(() => {});
        }
        dom.promoInput.value = settings.promoCode;
        showToast(`Đã sao chép mã ${settings.promoCode} — Giảm ngay ${settings.promoDiscountPercent}%!`);
      }
    });

    dom.tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        dom.tabBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        state.activeCategory = btn.dataset.category || 'all';
        renderProducts();
      });
    });

    dom.productsGrid.addEventListener('click', (e) => {
      const actionTarget = e.target.closest('[data-action]');
      if (actionTarget) {
        const action = actionTarget.dataset.action;
        const productId = actionTarget.dataset.productId;
        if (action === 'select-variant') {
          updateCardVariant(actionTarget.closest('.product-card'), productId, Number(actionTarget.dataset.variantIdx));
          return;
        }
        if (action === 'add-to-cart') {
          addToCart(productId, Number(actionTarget.dataset.variantIdx), 1, actionTarget);
          return;
        }
        if (action === 'quick-view') {
          openQuickView(productId);
          return;
        }
      }

      const card = e.target.closest('.product-card');
      if (card && card.dataset.productId) {
        openQuickView(card.dataset.productId);
      }
    });

    dom.productsGrid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target;
      if (card && card.classList && card.classList.contains('product-card') && card.dataset.productId) {
        e.preventDefault();
        openQuickView(card.dataset.productId);
      }
    });

    dom.addComboBtn.addEventListener('click', () => {
      const productId = dom.addComboBtn.dataset.productId || 'combo-tiet-kiem';
      const variantIdx = Number(dom.addComboBtn.dataset.variantIdx || 0);
      addToCart(productId, variantIdx, 1, dom.addComboBtn);
      openCart();
    });

    dom.quickViewContent.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;

      if (action === 'qv-variant') {
        state.quickViewVariantIdx = Number(target.dataset.variantIdx);
        renderQuickView();
      } else if (action === 'qv-dec') {
        state.quickViewQty = Math.max(1, state.quickViewQty - 1);
        renderQuickView();
      } else if (action === 'qv-inc') {
        state.quickViewQty += 1;
        renderQuickView();
      } else if (action === 'qv-add') {
        addToCart(state.quickViewProductId, state.quickViewVariantIdx, state.quickViewQty, target);
        closeQuickView();
      } else if (action === 'qv-img-prev' || action === 'qv-img-next') {
        const product = state.data.products.find((p) => p.id === state.quickViewProductId);
        const images = getProductImages(product);
        if (images.length > 1) {
          const delta = action === 'qv-img-next' ? 1 : -1;
          state.quickViewImageIdx = (state.quickViewImageIdx + delta + images.length) % images.length;
          renderQuickView();
        }
      } else if (action === 'qv-img-select') {
        state.quickViewImageIdx = Number(target.dataset.imgIdx || 0);
        renderQuickView();
      } else if (action === 'qv-share') {
        const shareUrl = buildProductShareUrl(state.quickViewProductId);
        copyTextToClipboard(shareUrl);
        showToast('Đã sao chép link sản phẩm — gửi ngay cho bạn bè/khách nhé!');
        const orig = target.textContent;
        target.textContent = '✓ Đã sao chép link';
        setTimeout(() => { target.textContent = orig; }, 1800);
      } else if (action === 'qv-zalo') {
        const product = state.data.products.find((p) => p.id === state.quickViewProductId);
        if (product) {
          const variant = product.variants[state.quickViewVariantIdx] || product.variants[0];
          const shareUrl = buildProductShareUrl(product.id);
          const msg = `Chào Chạm, mình muốn tư vấn: ${product.name} (${variant.weight} - ${formatVND(variant.price)}). Link: ${shareUrl}`;
          copyTextToClipboard(msg);
          showToast('Đã sao chép tên sản phẩm — bạn dán gửi Zalo cho Chạm nhé!');
          trackEvent('contact_zalo', { source: 'quick_view', product_id: product.id, product_name: product.name });
        }
      }
    });

    let qvTouchStartX = 0;
    dom.quickViewContent.addEventListener('touchstart', (e) => {
      if (e.target.closest('.qv-image-box')) {
        qvTouchStartX = e.changedTouches[0]?.clientX || 0;
      } else {
        qvTouchStartX = 0;
      }
    }, { passive: true });
    dom.quickViewContent.addEventListener('touchend', (e) => {
      if (!qvTouchStartX) return;
      const dx = (e.changedTouches[0]?.clientX || 0) - qvTouchStartX;
      qvTouchStartX = 0;
      if (Math.abs(dx) < 42) return;
      const product = state.data.products.find((p) => p.id === state.quickViewProductId);
      const images = getProductImages(product);
      if (images.length > 1) {
        state.quickViewImageIdx = (state.quickViewImageIdx + (dx < 0 ? 1 : -1) + images.length) % images.length;
        renderQuickView();
      }
    }, { passive: true });

    dom.closeQuickViewBtn.addEventListener('click', closeQuickView);
    dom.quickViewBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.quickViewBackdrop) closeQuickView();
    });

    dom.openCartBtn.addEventListener('click', openCart);
    if (dom.mobileCartBtn) dom.mobileCartBtn.addEventListener('click', openCart);
    dom.closeCartBtn.addEventListener('click', closeCart);

    dom.cartBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.cartBackdrop) closeCart();
    });

    dom.cartItemsList.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const idx = Number(target.dataset.idx);
      const action = target.dataset.action;

      if (action === 'inc-cart-item') updateCartItemQty(idx, 1);
      else if (action === 'dec-cart-item') updateCartItemQty(idx, -1);
      else if (action === 'remove-cart-item') removeCartItem(idx);
    });

    dom.applyPromoBtn.addEventListener('click', () => {
      const settings = getSettings();
      const code = dom.promoInput.value.trim().toUpperCase();
      if (!code) {
        state.promoCode = '';
        dom.promoFeedback.textContent = `Vui lòng nhập mã giảm giá (VD: ${settings.promoCode}).`;
        dom.promoFeedback.className = 'promo-feedback error';
        renderCart();
        return;
      }
      if (code === settings.promoCode) {
        state.promoCode = settings.promoCode;
        dom.promoFeedback.textContent = `✓ Áp dụng mã ${settings.promoCode} thành công — Giảm ${settings.promoDiscountPercent}% đơn hàng!`;
        dom.promoFeedback.className = 'promo-feedback success';
        renderCart();
        showToast(`Đã áp dụng mã ${settings.promoCode} (-${settings.promoDiscountPercent}%)`);
      } else {
        state.promoCode = '';
        dom.promoFeedback.textContent = `Mã không hợp lệ. Hãy thử mã ${settings.promoCode} để được giảm ${settings.promoDiscountPercent}%.`;
        dom.promoFeedback.className = 'promo-feedback error';
        renderCart();
      }
    });

    dom.openCheckoutBtn.addEventListener('click', openCheckout);
    dom.closeCheckoutBtn.addEventListener('click', closeCheckout);
    dom.checkoutBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.checkoutBackdrop) closeCheckout();
    });
    dom.checkoutForm.addEventListener('change', (e) => {
      if (e.target.name === 'paymentMethod') updateBankTransferHint();
    });

    dom.checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const address = document.getElementById('custAddress').value.trim();
      const note = document.getElementById('custNote').value.trim();
      const payment = dom.checkoutForm.querySelector('input[name="paymentMethod"]:checked')?.value || 'COD';

      if (!name || !phone || !address) {
        dom.checkoutError.textContent = 'Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ giao hàng.';
        dom.checkoutError.classList.remove('hidden');
        return;
      }

      const cleanedPhone = phone.replace(/[\s.-]/g, '');
      if (!/^0\d{8,10}$/.test(cleanedPhone)) {
        dom.checkoutError.textContent = 'Số điện thoại chưa đúng định dạng (VD: 0909 123 456).';
        dom.checkoutError.classList.remove('hidden');
        return;
      }

      dom.checkoutError.classList.add('hidden');
      const submitBtn = dom.checkoutForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : 'Xác nhận đặt hàng';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Đang gửi đơn hàng...';
      }

      const { subtotal, total, shipping, discount } = getCartTotals();
      const appliedPromo = discount > 0 ? state.promoCode : '';
      let orderCode = 'CH-' + Math.floor(100000 + Math.random() * 900000);

      const orderPayload = {
        customer: { name, phone, address, note },
        items: state.cart.map((it) => ({
          productId: it.productId,
          name: it.name,
          weight: it.weight,
          price: it.price,
          qty: it.qty
        })),
        subtotal,
        discount,
        promoCode: appliedPromo,
        shipping,
        total,
        paymentMethod: payment
      };

      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderPayload)
        });
        if (res.ok) {
          const json = await res.json();
          if (json?.order?.id) orderCode = json.order.id;
        }
      } catch {
        // Offline fallback: save locally
        try {
          const localOrders = JSON.parse(localStorage.getItem(LOCAL_ORDERS_KEY) || '[]');
          localOrders.unshift({
            ...orderPayload,
            id: orderCode,
            createdAt: new Date().toISOString(),
            status: 'new',
            adminNote: ''
          });
          localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(localOrders.slice(0, 100)));
        } catch {
          // Ignore storage error
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }

      const itemSummary = state.cart
        .map((it) => `${escapeHtml(it.name)} (${escapeHtml(it.weight)}) × ${it.qty}`)
        .join('<br />');
      const itemsPlain = state.cart
        .map((it) => `- ${it.name} (${it.weight}) x${it.qty}`)
        .join('\n');
      const settings = getSettings();
      const paymentLabel = payment === 'COD' ? 'Thanh toán khi nhận hàng (COD)' : 'Chuyển khoản ngân hàng (QR)';
      state.lastOrderSummaryText = [
        `Chào Chạm, mình vừa đặt đơn hàng #${orderCode}:`,
        itemsPlain,
        `Tổng tiền: ${formatVND(total)} (${paymentLabel})`,
        `Người nhận: ${name} - ${phone}`,
        `Địa chỉ: ${address}`
      ].join('\n');

      if (dom.confirmPaymentBox) {
        if (payment === 'BANK') {
          const bank = settings.bank || {};
          const transferNote = `CHAM ${orderCode.replace(/[^A-Za-z0-9]/g, '')}`;
          const qrUrl = bank.bankId && bank.accountNo
            ? buildVietQrUrl({
                bankId: bank.bankId,
                accountNo: bank.accountNo,
                accountName: bank.accountName,
                amount: total,
                addInfo: transferNote
              })
            : '';

          if (qrUrl) {
            dom.confirmPaymentBox.innerHTML = `
              <div class="vietqr-card">
                <div class="vietqr-img-wrap">
                  <img src="${escapeHtml(qrUrl)}" alt="Mã VietQR thanh toán đơn ${escapeHtml(orderCode)}" loading="eager" />
                  <p class="vietqr-scan-tip">Mở app ngân hàng bất kỳ &amp; quét mã QR (đã điền sẵn số tiền &amp; nội dung)</p>
                </div>
                <div class="vietqr-details">
                  <h4>Thông tin chuyển khoản nhanh</h4>
                  <div class="vietqr-row">
                    <span>Ngân hàng</span>
                    <strong>${escapeHtml(bank.bankName || bank.bankId)}</strong>
                  </div>
                  ${bank.accountName ? `
                  <div class="vietqr-row">
                    <span>Chủ tài khoản</span>
                    <strong>${escapeHtml(bank.accountName)}</strong>
                  </div>` : ''}
                  <div class="vietqr-row">
                    <span>Số tài khoản</span>
                    <span class="vietqr-copy-wrap">
                      <strong>${escapeHtml(bank.accountNo)}</strong>
                      <button type="button" class="vietqr-copy-btn" data-copy-text="${escapeHtml(bank.accountNo)}" data-copy-label="số tài khoản">Chép</button>
                    </span>
                  </div>
                  <div class="vietqr-row">
                    <span>Số tiền</span>
                    <span class="vietqr-copy-wrap">
                      <strong class="vietqr-amount">${formatVND(total)}</strong>
                      <button type="button" class="vietqr-copy-btn" data-copy-text="${Math.round(total)}" data-copy-label="số tiền">Chép</button>
                    </span>
                  </div>
                  <div class="vietqr-row">
                    <span>Nội dung CK</span>
                    <span class="vietqr-copy-wrap">
                      <strong>${escapeHtml(transferNote)}</strong>
                      <button type="button" class="vietqr-copy-btn" data-copy-text="${escapeHtml(transferNote)}" data-copy-label="nội dung chuyển khoản">Chép</button>
                    </span>
                  </div>
                  ${bank.note ? `<p class="vietqr-note">${escapeHtml(bank.note)}</p>` : '<p class="vietqr-note">Sau khi chuyển khoản thành công, bạn bấm nút <strong>Gửi ảnh chuyển khoản qua Zalo</strong> bên dưới để Chạm ưu tiên đóng gói nhé!</p>'}
                </div>
              </div>
            `;
          } else {
            dom.confirmPaymentBox.innerHTML = `
              <div class="vietqr-fallback">
                <h4>Chuyển khoản xác nhận đơn #${escapeHtml(orderCode)}</h4>
                <p>Bạn vui lòng bấm <strong>Nhắn Zalo</strong> bên dưới hoặc gọi hotline <a href="tel:${escapeHtml(settings.hotlineTel)}"><strong>${escapeHtml(settings.hotlineDisplay)}</strong></a> để Chạm gửi số tài khoản ngân hàng &amp; xác nhận đơn nhanh nhé!</p>
              </div>
            `;
          }
          dom.confirmPaymentBox.classList.remove('hidden');
        } else {
          dom.confirmPaymentBox.classList.add('hidden');
          dom.confirmPaymentBox.innerHTML = '';
        }
      }

      if (dom.confirmZaloBtn) {
        dom.confirmZaloBtn.href = settings.zaloUrl;
        dom.confirmZaloBtn.textContent = payment === 'BANK'
          ? 'Gửi ảnh chuyển khoản qua Zalo'
          : 'Nhắn xác nhận nhanh qua Zalo';
      }

      dom.confirmReceipt.innerHTML = `
        <div class="receipt-row"><span>Mã đơn hàng</span><strong>${escapeHtml(orderCode)}</strong></div>
        <div class="receipt-row"><span>Người nhận</span><strong>${escapeHtml(name)}</strong></div>
        <div class="receipt-row"><span>Số điện thoại</span><strong>${escapeHtml(phone)}</strong></div>
        <div class="receipt-row"><span>Địa chỉ</span><strong>${escapeHtml(address)}</strong></div>
        <div class="receipt-row"><span>Thanh toán</span><strong>${paymentLabel}</strong></div>
        ${note ? `<div class="receipt-row"><span>Ghi chú</span><strong>${escapeHtml(note)}</strong></div>` : ''}
        <div class="receipt-row"><span>Sản phẩm</span><strong style="text-align:right;">${itemSummary}</strong></div>
        ${discount > 0 ? `<div class="receipt-row"><span>Giảm giá (${escapeHtml(appliedPromo)})</span><strong>-${formatVND(discount)}</strong></div>` : ''}
        <div class="receipt-row"><span>Vận chuyển</span><strong>${shipping === 0 ? 'Miễn phí' : formatVND(shipping)}</strong></div>
        <div class="receipt-row receipt-total"><span>Tổng thanh toán</span><span>${formatVND(total)}</span></div>
      `;

      trackEvent('purchase', {
        order_id: orderCode,
        value: total,
        currency: 'VND',
        payment_method: payment,
        items_count: state.cart.reduce((sum, it) => sum + it.qty, 0)
      });

      state.cart = [];
      state.promoCode = '';
      dom.promoInput.value = '';
      dom.promoFeedback.textContent = '';
      saveCart();
      renderCart();
      dom.checkoutForm.reset();

      dom.checkoutFormView.classList.add('hidden');
      dom.orderConfirmView.classList.remove('hidden');
    });

    if (dom.confirmPaymentBox) {
      dom.confirmPaymentBox.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-copy-text]');
        if (!btn) return;
        const val = btn.dataset.copyText || '';
        const label = btn.dataset.copyLabel || 'thông tin';
        copyTextToClipboard(val);
        showToast(`Đã sao chép ${label}: ${val}`);
        const orig = btn.textContent;
        btn.textContent = '✓ Đã chép';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      });
    }

    if (dom.confirmZaloBtn) {
      dom.confirmZaloBtn.addEventListener('click', () => {
        if (state.lastOrderSummaryText) {
          copyTextToClipboard(state.lastOrderSummaryText);
          showToast('Đã sao chép thông tin đơn hàng — bạn dán gửi Zalo cho Chạm nhé!');
        }
        trackEvent('contact_zalo', { source: 'order_confirm' });
      });
    }

    dom.finishOrderBtn.addEventListener('click', closeCheckout);

    dom.faqList.addEventListener('click', (e) => {
      const btn = e.target.closest('.faq-question');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');

      dom.faqList.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('active');
        el.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeQuickView();
        closeCart();
        closeCheckout();
      } else if (dom.quickViewBackdrop.classList.contains('open') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        const product = state.data.products.find((p) => p.id === state.quickViewProductId);
        const images = getProductImages(product);
        if (images.length > 1) {
          const delta = e.key === 'ArrowRight' ? 1 : -1;
          state.quickViewImageIdx = (state.quickViewImageIdx + delta + images.length) % images.length;
          renderQuickView();
        }
      }
    });
  }

  function initChristmasAtmosphere() {
    const isMobile = window.innerWidth <= 720;

    // 1. Subtle twinkling Christmas fairy lights under navbar
    const lightsEl = document.getElementById('xmasLights');
    if (lightsEl) {
      const bulbCount = isMobile ? 12 : 24;
      const palette = ['gold', 'red', 'green', 'warm'];
      const lightsFrag = document.createDocumentFragment();
      for (let i = 0; i < bulbCount; i += 1) {
        const bulb = document.createElement('span');
        bulb.className = `xmas-bulb xmas-bulb-${palette[i % palette.length]}`;
        const dur = (1.9 + (i % 4) * 0.5).toFixed(2);
        const delay = (-((i * 0.43) % 2.4)).toFixed(2);
        bulb.style.setProperty('--twinkle-dur', `${dur}s`);
        bulb.style.setProperty('--twinkle-delay', `${delay}s`);
        lightsFrag.appendChild(bulb);
      }
      lightsEl.innerHTML = '';
      lightsEl.appendChild(lightsFrag);
    }

    // 2. Crisp falling winter snowflakes (visible on both warm cream & dark backgrounds)
    const snowLayer = document.getElementById('winterSnowLayer');
    if (!snowLayer) return;

    const crystalSvg = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="3.4" y1="7" x2="20.6" y2="17" />
        <line x1="3.4" y1="17" x2="20.6" y2="7" />
        <path d="M9.4 4.8L12 7.2L14.6 4.8M9.4 19.2L12 16.8L14.6 19.2" />
        <path d="M5.4 10.6L8 9.6L7.4 7M18.6 13.4L16 14.4L16.6 17" />
        <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" stroke="currentColor" stroke-width="1.2" />
      </svg>`;

    const softDotSvg = `
      <svg viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6.5" fill="currentColor" opacity="0.4" />
        <circle cx="8" cy="8" r="4.2" fill="#FFFFFF" stroke="currentColor" stroke-width="1.2" />
      </svg>`;

    const count = isMobile ? 12 : 22;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement('span');
      const isCrystal = i % 2 === 0;
      flake.className = `snow-flake ${isCrystal ? 'snow-crystal' : 'snow-dot'}`;

      const x = ((i * 100) / count + ((i % 4) * 2.8 - 4)).toFixed(1);
      const size = isCrystal
        ? (isMobile ? 11 + (i % 3) * 3 : 13 + (i % 4) * 3)
        : (isMobile ? 6 + (i % 3) * 2 : 7 + (i % 3) * 2);
      const fallDur = (isMobile ? 12 : 11) + (i % 6) * 2.1;
      const fallDelay = -((i * 1.55) % fallDur);
      const swayDur = 3.4 + (i % 4) * 0.7;
      const driftX = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10);
      const opacity = isCrystal ? (isMobile ? 0.56 : 0.68) : (isMobile ? 0.5 : 0.62);

      flake.style.setProperty('--snow-x', `${Math.max(2, Math.min(97, Number(x)))}%`);
      flake.style.setProperty('--snow-size', `${size}px`);
      flake.style.setProperty('--fall-dur', `${fallDur}s`);
      flake.style.setProperty('--fall-delay', `${fallDelay.toFixed(2)}s`);
      flake.style.setProperty('--sway-dur', `${swayDur}s`);
      flake.style.setProperty('--sway-delay', `${(-(i * 0.55)).toFixed(2)}s`);
      flake.style.setProperty('--drift-x', `${driftX}px`);
      flake.style.setProperty('--snow-opacity', `${opacity}`);

      const inner = document.createElement('span');
      inner.className = 'snow-flake-inner';
      inner.innerHTML = isCrystal ? crystalSvg : softDotSvg;
      flake.appendChild(inner);
      frag.appendChild(flake);
    }

    snowLayer.innerHTML = '';
    snowLayer.appendChild(frag);
  }

  async function init() {
    loadCart();
    await loadStoreData();
    initThirdPartyAnalytics();
    syncCartPrices();
    renderSiteContent();
    renderProducts();
    renderReviews();
    renderCart();
    initChristmasAtmosphere();
    setupScrollReveal(document);
    startCountdown();
    bindEvents();

    let deepProductId = '';
    try {
      const sp = new URLSearchParams(window.location.search).get('sp');
      if (sp) deepProductId = sp.trim();
      else if (window.location.hash && window.location.hash.startsWith('#sp=')) {
        deepProductId = decodeURIComponent(window.location.hash.slice(4)).trim();
      }
    } catch {
      deepProductId = '';
    }
    if (deepProductId && Array.isArray(state.data.products)) {
      const matched = state.data.products.find((p) => p.id === deepProductId);
      if (matched) openQuickView(matched.id);
    }
  }

  init();
})();