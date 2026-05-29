/**
 * Ho Chi Minh Trading Card Website - Heritage Cards
 * Dynamic Engine (Gacha, Web Audio Synth, 3D Tilt, Card Album, Phygital Scan QR)
 */

// 1. CARD DATABASE
const cardsData = [
  {
    id: 1,
    name: "KHÔNG CÓ GÌ QUÝ HƠN ĐỘC LẬP TỰ DO",
    rarity: "SSR",
    year: "1966",
    image: "assets/card_1.jpg",
    preRendered: false,
    desc: "Trong giai đoạn kháng chiến chống Mỹ diễn ra ác liệt, Hồ Chí Minh khẳng định chân lý nổi tiếng: “Không có gì quý hơn độc lập tự do.” Câu nói thể hiện ý chí kiên cường của dân tộc Việt Nam trước chiến tranh và sự xâm lược từ bên ngoài. Đây không chỉ là lời kêu gọi kháng chiến mà còn trở thành biểu tượng tinh thần, khẳng định rằng độc lập dân tộc và tự do của nhân dân là giá trị thiêng liêng nhất của đất nước.",
    quote: "Không có gì quý hơn độc lập tự do.",
    trivia: "Câu nói nổi tiếng này được trích trong Lời kêu gọi đồng bào và chiến sĩ cả nước phát sóng ngày 17/7/1966.",
    quiz: {
      question: "Câu nói nổi tiếng này được Bác Hồ kêu gọi trong hoàn cảnh nào?",
      options: [
        "Kháng chiến chống thực dân Pháp xâm lược",
        "Kháng chiến chống Mỹ cứu nước ác liệt",
        "Khi mới giành độc lập năm 1945",
        "Hội nghị thành lập Đảng 1930"
      ],
      answer: 1
    },
    icon: "house" // svg type
  },
  {
    id: 2,
    name: "Người Thanh Niên Rời Bến Nhà Rồng",
    rarity: "SR",
    year: "1911",
    image: "assets/card_2.jpg",
    preRendered: false,
    desc: "Ngày 5/6/1911, Nguyễn Tất Thành rời Bến Nhà Rồng để bắt đầu hành trình tìm đường cứu nước trong bối cảnh các phong trào yêu nước ở Việt Nam đều thất bại. Người nhận ra rằng muốn giải phóng dân tộc cần phải tìm một con đường mới thay vì đi theo lối cũ của phong kiến hay cải cách tư sản. Sự kiện này mở đầu cho hành trình hơn 30 năm hoạt động cách mạng và trở thành bước ngoặt lớn trong lịch sử Việt Nam hiện đại.",
    quote: "Tôi muốn đi ra nước ngoài, xem nước Pháp và các nước khác làm thế nào, rồi trở về giúp đồng bào.",
    trivia: "Người ra đi trên con tàu buôn Đô đốc Latouche-Tréville của Pháp với cái tên Văn Ba.",
    quiz: {
      question: "Bác Hồ đã ra đi tìm đường cứu nước với tên gọi là gì?",
      options: ["Nguyễn Ái Quốc", "Văn Ba", "Hồ Chí Minh", "Thầu Chín"],
      answer: 1
    },
    icon: "quill"
  },
  {
    id: 3,
    name: "Luận Cương Của Lênin",
    rarity: "SR",
    year: "1920",
    image: "assets/card_3.jpg",
    preRendered: false,
    desc: "Khi đọc “Luận cương về vấn đề dân tộc và thuộc địa” của Lênin, Nguyễn Ái Quốc đã tìm thấy lời giải cho con đường cứu nước của dân tộc Việt Nam. Người nhận ra rằng cách mạng giải phóng dân tộc phải gắn liền với cách mạng vô sản và phong trào công nhân quốc tế. Đây là bước chuyển biến lớn từ chủ nghĩa yêu nước sang lập trường cộng sản, đặt nền móng cho sự hình thành tư tưởng Hồ Chí Minh.",
    quote: "Hỡi đồng bào bị đọa đày đau khổ! Đây là cái cần thiết cho chúng ta, đây là con đường giải phóng chúng ta!",
    trivia: "Người đọc tác phẩm lịch sử này tại số nhà 9 ngõ Compoint, Paris khi đăng trên báo Nhân Đạo.",
    quiz: {
      question: "Sự kiện đọc Luận cương của Lênin đánh dấu bước chuyển biến gì trong tư tưởng của Người?",
      options: [
        "Từ chủ nghĩa yêu nước sang lập trường cộng sản",
        "Từ lập trường phong kiến sang tư sản",
        "Rời nước Pháp sang Liên Xô",
        "Thành lập Mặt trận Việt Minh"
      ],
      answer: 0
    },
    icon: "document"
  },
  {
    id: 4,
    name: "Tuyên Ngôn Độc Lập",
    rarity: "SR",
    year: "1945",
    image: "assets/card_4.jpg",
    preRendered: false,
    desc: "Ngày 2/9/1945 tại quảng trường Ba Đình, Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa. Văn kiện này khẳng định quyền tự do, độc lập của dân tộc Việt Nam trước toàn thế giới và chấm dứt chế độ thực dân phong kiến kéo dài hàng thế kỷ. Đây là dấu mốc mở ra kỷ nguyên mới — kỷ nguyên độc lập dân tộc gắn với quyền làm chủ của nhân dân.",
    quote: "Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do độc lập.",
    trivia: "Bản Tuyên ngôn Độc lập lịch sử được Người viết tại tầng 2, số nhà 48 phố Hàng Ngang, Hà Nội.",
    quiz: {
      question: "Bản Tuyên ngôn Độc lập được đọc tại quảng trường nào?",
      options: ["Quảng trường Đông Kinh Nghĩa Thục", "Quảng trường Ba Đình", "Quảng trường Cách mạng Tháng Tám", "Dinh Độc Lập"],
      answer: 1
    },
    icon: "book"
  },
  {
    id: 5,
    name: "Đại Đoàn Kết",
    rarity: "SR",
    year: "Chiến Lược",
    image: "assets/card_5.jpg",
    preRendered: false,
    desc: "Hồ Chí Minh luôn xem đại đoàn kết dân tộc là chiến lược quan trọng quyết định thành công của cách mạng Việt Nam. Người cho rằng mọi tầng lớp nhân dân, không phân biệt tôn giáo, dân tộc hay giai cấp, đều cần chung sức vì mục tiêu độc lập và phát triển đất nước. Tư tưởng này đã tạo nên sức mạnh to lớn giúp Việt Nam vượt qua chiến tranh và vẫn còn giá trị trong công cuộc xây dựng đất nước hiện nay.",
    quote: "Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.",
    trivia: "Tư tưởng này dựa trên truyền thống quý báu 'Bầu ơi thương lấy bí cùng' và triết lý đoàn kết của dân tộc.",
    quiz: {
      question: "Khẩu hiệu nổi tiếng nhất của Bác Hồ về đoàn kết là gì?",
      options: [
        "Đoàn kết là sức mạnh vô địch",
        "Đoàn kết, đoàn kết, đại đoàn kết. Thành công, thành công, đại thành công.",
        "Dân ta phải biết sử ta",
        "Đoàn kết toàn dân tộc làm nên lịch sử"
      ],
      answer: 1
    },
    icon: "hands"
  },
  {
    id: 6,
    name: "UNESCO Vinh Danh Hồ Chí Minh",
    rarity: "SR",
    year: "1987",
    image: "assets/card_6.jpg",
    preRendered: false,
    desc: "Năm 1987, UNESCO ra nghị quyết vinh danh Hồ Chí Minh là “Anh hùng giải phóng dân tộc, nhà văn hóa kiệt xuất.” Sự kiện này thể hiện sự ghi nhận của cộng đồng quốc tế đối với những đóng góp của Người cho hòa bình, độc lập dân tộc và văn hóa nhân loại. Đây cũng là minh chứng cho tầm ảnh hưởng vượt ra ngoài biên giới Việt Nam của tư tưởng và nhân cách Hồ Chí Minh.",
    quote: "Hồ Chí Minh là một biểu tượng xuất sắc về sự tự khẳng định dân tộc, đã cống hiến cả cuộc đời mình cho sự nghiệp giải phóng dân tộc...",
    trivia: "Nghị quyết số 24C/18.65 vinh danh Bác được thông qua tại Đại hội đồng lần thứ 24 của UNESCO ở Paris.",
    quiz: {
      question: "UNESCO đã vinh danh Hồ Chí Minh với danh hiệu kép nào?",
      options: [
        "Danh nhân thế giới và Anh hùng quân đội",
        "Anh hùng giải phóng dân tộc và Nhà văn hóa kiệt xuất",
        "Chiến sĩ hòa bình và Danh nhân văn hóa",
        "Lãnh tụ vĩ đại và Nhà thơ kiệt xuất"
      ],
      answer: 1
    },
    icon: "lotus"
  },
  {
    id: 7,
    name: "Làng Sen",
    rarity: "R",
    year: "Quê Hương",
    image: "assets/card_7.jpg",
    preRendered: false,
    desc: "Làng Sen, quê hương của Hồ Chí Minh tại Nghệ An, là nơi nuôi dưỡng tuổi thơ và hình thành lòng yêu nước của Người. Trong môi trường giàu truyền thống hiếu học và tinh thần chống ngoại xâm, Nguyễn Sinh Cung sớm chứng kiến nỗi khổ của nhân dân dưới ách thực dân phong kiến. Chính quê hương này đã góp phần tạo nên nhân cách giản dị, gần gũi và ý chí cứu nước của Hồ Chí Minh.",
    quote: "Quê hương nghĩa trọng tình thâm...",
    trivia: "Làng Sen (Kim Liên) là quê nội của Bác Hồ, cách làng Chùa (quê ngoại) khoảng 2km.",
    quiz: {
      question: "Quê nội của Bác Hồ nằm ở xã nào thuộc tỉnh Nghệ An?",
      options: ["Xã Kim Liên, huyện Nam Đàn", "Xã Hưng Thông, huyện Hưng Nguyên", "Xã Mỹ Lộc, huyện Can Lộc", "Xã Trù Sơn, huyện Đô Lương"],
      answer: 0
    },
    icon: "house"
  },
  {
    id: 8,
    name: "Nguyễn Ái Quốc",
    rarity: "R",
    year: "Hoạt Động",
    image: "assets/card_8.jpg",
    preRendered: false,
    desc: "Trong thời gian hoạt động tại Pháp, Hồ Chí Minh sử dụng tên gọi Nguyễn Ái Quốc để đấu tranh cho quyền tự do của dân tộc Việt Nam. Cái tên này gắn liền với các bài viết, bài phát biểu tố cáo chế độ thực dân trước dư luận quốc tế. Nguyễn Ái Quốc dần trở thành biểu tượng của phong trào giải phóng dân tộc Việt Nam đầu thế kỷ XX.",
    quote: "Dù có phải đốt cháy cả dãy Trường Sơn cũng phải kiên quyết giành cho được độc lập!",
    trivia: "Cái tên 'Nguyễn Ái Quốc' lần đầu tiên xuất hiện công khai dưới Bản yêu sách 8 điểm năm 1919.",
    quiz: {
      question: "Cái tên 'Nguyễn Ái Quốc' lần đầu tiên xuất hiện trong sự kiện nào?",
      options: [
        "Đại hội Tours năm 1920",
        "Gửi Bản yêu sách 8 điểm đến Hội nghị Versailles năm 1919",
        "Thành lập Đảng Cộng sản năm 1930",
        "Thành lập Việt Nam Độc lập Đồng minh hội"
      ],
      answer: 1
    },
    icon: "quill"
  },
  {
    id: 9,
    name: "Bản Yêu Sách 8 Điểm",
    rarity: "R",
    year: "1919",
    image: "assets/card_9.jpg",
    preRendered: false,
    desc: "Năm 1919, Nguyễn Ái Quốc gửi “Bản yêu sách của nhân dân An Nam” tới Hội nghị Versailles nhằm đòi quyền tự do và bình đẳng cho nhân dân Việt Nam. Dù không được chấp nhận, bản yêu sách đã đánh dấu lần đầu tiên tiếng nói của người Việt xuất hiện trên diễn đàn quốc tế. Sự kiện này cho thấy bước trưởng thành trong tư duy chính trị và tinh thần đấu tranh của Nguyễn Ái Quốc.",
    quote: "Đòi các quyền tự do, bình đẳng, tự quyết tối thiểu cho nhân dân An Nam.",
    trivia: "Bản yêu sách viết bằng tiếng Pháp với tiêu đề 'Revendications du peuple annamite'.",
    quiz: {
      question: "Bản Yêu Sách của nhân dân An Nam được gửi đến hội nghị quốc tế nào?",
      options: ["Hội nghị Versailles", "Hội nghị Geneva", "Hội nghị Paris", "Hội nghị Yalta"],
      answer: 0
    },
    icon: "document"
  },
  {
    id: 10,
    name: "Đường Kách Mệnh",
    rarity: "R",
    year: "1927",
    image: "assets/card_10.jpg",
    preRendered: false,
    desc: "Tác phẩm “Đường Kách Mệnh” được Hồ Chí Minh biên soạn nhằm truyền bá lý luận cách mạng cho thanh niên Việt Nam. Nội dung nhấn mạnh vai trò của tổ chức, tinh thần đoàn kết và sự cần thiết của con đường cách mạng vô sản. Đây được xem là một trong những nền tảng tư tưởng đầu tiên cho cách mạng Việt Nam hiện đại.",
    quote: "Cách mệnh trước hết phải có cái gì? Trước hết phải có đảng cách mệnh...",
    trivia: "Tác phẩm tập hợp các bài giảng của Người tại Quảng Châu (Trung Quốc) cho các học viên Thanh niên Cách mạng Đồng chí Hội.",
    quiz: {
      question: "Tác phẩm 'Đường Kách Mệnh' được xuất bản lần đầu tiên tại đâu?",
      options: ["Paris, Pháp", "Quảng Châu, Trung Quốc", "Hà Nội, Việt Nam", "Moskva, Liên Xô"],
      answer: 1
    },
    icon: "book"
  },
  {
    id: 11,
    name: "Thành Lập Đảng 1930",
    rarity: "R",
    year: "1930",
    image: "assets/card_11.jpg",
    preRendered: false,
    desc: "Năm 1930, Hồ Chí Minh chủ trì hội nghị hợp nhất các tổ chức cộng sản để thành lập Đảng Cộng sản Việt Nam. Sự kiện này chấm dứt tình trạng khủng hoảng về đường lối cứu nước kéo dài nhiều năm ở Việt Nam. Từ đây, cách mạng Việt Nam có lực lượng lãnh đạo thống nhất và đường lối rõ ràng hơn.",
    quote: "Đang Cộng sản Việt Nam là nhân tố quyết định mọi thắng lợi của cách mạng Việt Nam.",
    trivia: "Hội nghị thành lập Đảng được tổ chức bí mật tại bán đảo Cửu Long (Hồng Kông) vào đầu năm 1930.",
    quiz: {
      question: "Hội nghị thành lập Đảng được tổ chức tại địa điểm nào?",
      options: ["Cao Bằng", "Quảng Châu (Trung Quốc)", "Cửu Long (Hồng Kông)", "Paris (Pháp)"],
      answer: 2
    },
    icon: "hands"
  },
  {
    id: 12,
    name: "Nhật Ký Trong Tù",
    rarity: "R",
    year: "1942",
    image: "assets/card_12.jpg",
    preRendered: false,
    desc: "Trong thời gian bị giam giữ tại Trung Quốc, Hồ Chí Minh đã viết tập thơ “Nhật ký trong tù.” Những bài thơ vừa phản ánh cuộc sống gian khổ trong nhà lao vừa thể hiện tinh thần lạc quan và ý chí kiên cường của người chiến sĩ cách mạng. Tác phẩm cho thấy vẻ đẹp tâm hồn và nghị lực phi thường của Hồ Chí Minh trước nghịch cảnh.",
    quote: "Thân thể ở trong lao, Tinh thần ở ngoài lao; Muốn nên sự nghiệp lớn, Tinh thần càng phải cao.",
    trivia: "Tập thơ gồm 133 bài viết bằng chữ Hán từ mùa thu 1942 đến mùa thu 1943 trong các nhà lao tỉnh Quảng Tây.",
    quiz: {
      question: "Tập thơ 'Nhật ký trong tù' của Bác Hồ được viết bằng chữ gì?",
      options: ["Chữ Quốc ngữ", "Chữ Nôm", "Chữ Hán", "Tiếng Pháp"],
      answer: 2
    },
    icon: "quill"
  },
  {
    id: 13,
    name: "Dân Là Gốc",
    rarity: "R",
    year: "Tư Tưởng",
    image: "assets/card_13.jpg",
    preRendered: false,
    desc: "Hồ Chí Minh luôn khẳng định nhân dân là nền tảng của đất nước và sức mạnh của cách mạng. Người cho rằng mọi chính sách và hoạt động của nhà nước đều phải xuất phát từ lợi ích của nhân dân. Tư tưởng “dân là gốc” đã trở thành nguyên tắc quan trọng trong xây dựng nhà nước và phát triển xã hội Việt Nam.",
    quote: "Nước lấy dân làm gốc. Trong bầu trời không gì quý bằng nhân dân. Trong thế giới không gì mạnh bằng lực lượng đoàn kết của nhân dân.",
    trivia: "Bác thường nói: 'Dễ vạn lần không dân cũng chịu, khó vạn lần dân liệu cũng xong.'",
    quiz: {
      question: "Bác Hồ đúc kết ý chí dân gian bằng câu thơ nổi tiếng nào về sức mạnh nhân dân?",
      options: [
        "Dân ta phải biết sử ta",
        "Dễ vạn lần không dân cũng chịu, khó vạn lần dân liệu cũng xong.",
        "Không có việc gì khó, chỉ sợ lòng không bền.",
        "Đoàn kết đoàn kết đại đoàn kết."
      ],
      answer: 1
    },
    icon: "hands"
  },
  {
    id: 14,
    name: "Cần Kiệm Liêm Chính",
    rarity: "R",
    year: "Đạo Đức",
    image: "assets/card_14.jpg",
    preRendered: false,
    desc: "Hồ Chí Minh xem “cần, kiệm, liêm, chính” là phẩm chất quan trọng của người cán bộ cách mạng. Người nhấn mạnh rằng cán bộ phải chăm chỉ lao động, sống giản dị, trong sạch và đặt lợi ích tập thể lên trên lợi ích cá nhân. Tư tưởng này góp phần xây dựng chuẩn mực đạo đức cho xã hội và vẫn còn nguyên giá trị hiện nay.",
    quote: "Cần, Kiệm, Liêm, Chính là bồn đức tính của con người. Thiếu một đức thì không thành người.",
    trivia: "Người ví 4 phẩm chất Cần, Kiệm, Liêm, Chính như bốn mùa của đất trời và bốn phương của vũ trụ.",
    quiz: {
      question: "Bác Hồ ví bốn phẩm chất Cần Kiệm Liêm Chính như cái gì của tự nhiên?",
      options: [
        "Bốn mùa của trời đất và bốn phương của vũ trụ",
        "Bốn loại cây quý: Tùng, Cúc, Trúc, Mai",
        "Bốn dòng sông lớn chảy qua đất Việt",
        "Bốn ngọn núi cao linh thiêng"
      ],
      answer: 0
    },
    icon: "document"
  },
  {
    id: 15,
    name: "Tết Trồng Cây",
    rarity: "R",
    year: "1960",
    image: "assets/card_15.jpg",
    preRendered: false,
    desc: "Hồ Chí Minh phát động phong trào “Tết trồng cây” nhằm nâng cao ý thức bảo vệ thiên nhiên và cải thiện môi trường sống. Người cho rằng việc trồng cây không chỉ mang lại lợi ích kinh tế mà còn góp phần xây dựng đất nước xanh sạch đẹp cho các thế hệ sau. Tư tưởng này thể hiện tầm nhìn lâu dài của Hồ Chí Minh về phát triển bền vững.",
    quote: "Vì lợi ích mười năm thì phải trồng cây, Vì lợi ích trăm năm thì phải trồng người.",
    trivia: "Tết trồng cây đầu tiên được Bác Hồ chính thức phát động vào dịp Tết Nguyên Đán năm 1960.",
    quiz: {
      question: "Phong trào 'Tết trồng cây' đầu tiên được Bác Hồ phát động vào năm nào?",
      options: ["1945", "1954", "1960", "1969"],
      answer: 2
    },
    icon: "lotus"
  }
];

// SVG Icon Helpers
const SVG_ICONS = {
  house: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  quill: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>`,
  document: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5v-15z"/></svg>`,
  hands: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0-3-3 3 3 0 0 0-3 3v7a6 6 0 0 0 12 0V8Z"/><path d="M2 10h3a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H2Z"/><path d="M22 10h-3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3Z"/></svg>`,
  lotus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6c-2 3-3 5-3 8a3 3 0 0 0 6 0c0-3-1-5-3-8z"/><path d="M12 11c-2 2-4 3-6 3 0-2 2-4 4-5"/><path d="M12 11c2 2 4 3 6 3 0-2-2-4-4-5"/></svg>`
};


// 2. WEB AUDIO SYNTHESIZER
class SoundSynth {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playSwoosh() {
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playFlip() {
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.12);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.12);
  }

  playRareChime() {
    this.init();
    const now = this.ctx.currentTime;
    
    // Polyphonic majestic chord
    const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Golden major)
    freqs.forEach((f, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + index * 0.05);
      
      gain.gain.setValueAtTime(0.15, now + index * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2 + index * 0.05);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + index * 0.05);
      osc.stop(now + 1.3 + index * 0.05);
    });
  }

  playTear() {
    this.init();
    const now = this.ctx.currentTime;
    
    // Create friction/tear sound using noise generator or white noise
    const bufferSize = this.ctx.sampleRate * 0.3; // 300ms
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    // Bandpass filter to make it sound like paper tearing
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1000, now);
    filter.frequency.exponentialRampToValueAtTime(200, now + 0.3);
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noise.start(now);
    noise.stop(now + 0.3);
    
    // Deep bass hum boom
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.linearRampToValueAtTime(40, now + 0.35);
    oscGain.gain.setValueAtTime(0.3, now);
    oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
    
    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.35);
  }
}

const synth = new SoundSynth();


// 3. STORAGE & COLLECTION TRACKER
class CollectionManager {
  constructor() {
    this.key = "hcm_cards_collected";
    this.collectedIds = this.load();
  }

  load() {
    const data = localStorage.getItem(this.key);
    // Initialize with cards 7, 8, 9, 10, 11 (the ones from the user's image) so they have a head start!
    if (!data) {
      const initial = [7, 8, 9, 10, 11];
      localStorage.setItem(this.key, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(data);
  }

  save() {
    localStorage.setItem(this.key, JSON.stringify(this.collectedIds));
  }

  collect(id) {
    if (!this.collectedIds.includes(id)) {
      this.collectedIds.push(id);
      this.save();
      return true;
    }
    return false;
  }

  has(id) {
    return this.collectedIds.includes(id);
  }

  getProgress() {
    return {
      collected: this.collectedIds.length,
      total: cardsData.length,
      percentage: Math.round((this.collectedIds.length / cardsData.length) * 100)
    };
  }

  reset() {
    this.collectedIds = [7, 8, 9, 10, 11];
    this.save();
  }
}

const collection = new CollectionManager();


// 4. ALBUM RENDER & INTERACTIVITY
class AlbumController {
  constructor() {
    this.grid = document.getElementById("album-grid");
    this.searchBox = document.getElementById("search-input");
    this.filterButtons = document.querySelectorAll(".filter-btn");
    this.sortSelect = document.getElementById("sort-select");
    this.progressText = document.getElementById("collected-count");
    this.progressBar = document.getElementById("progress-bar-fill");
    
    this.activeFilter = "ALL";
    this.activeSort = "CHRONO";
    this.searchQuery = "";
  }

  init() {
    // Event listeners
    this.searchBox.addEventListener("input", (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.render();
    });

    this.filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        this.filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.activeFilter = btn.dataset.rarity;
        synth.playSwoosh();
        this.render();
      });
    });

    this.sortSelect.addEventListener("change", (e) => {
      this.activeSort = e.target.value;
      synth.playSwoosh();
      this.render();
    });

    this.render();
  }

  updateProgress() {
    const prog = collection.getProgress();
    this.progressText.textContent = `${prog.collected}/${prog.total}`;
    this.progressBar.style.width = `${prog.percentage}%`;
  }

  render() {
    this.updateProgress();
    this.grid.innerHTML = "";

    // 1. Filter
    let filtered = cardsData.filter(card => {
      const matchRarity = this.activeFilter === "ALL" || card.rarity === this.activeFilter;
      const matchSearch = card.name.toLowerCase().includes(this.searchQuery) || card.desc.toLowerCase().includes(this.searchQuery);
      return matchRarity && matchSearch;
    });

    // 2. Sort
    filtered.sort((a, b) => {
      if (this.activeSort === "CHRONO") {
        const yearA = parseInt(a.year) || 9999;
        const yearB = parseInt(b.year) || 9999;
        return yearA - yearB;
      } else if (this.activeSort === "RARITY") {
        const rarityWeights = { "SSR": 3, "SR": 2, "R": 1 };
        return rarityWeights[b.rarity] - rarityWeights[a.rarity];
      } else {
        return a.name.localeCompare(b.name, 'vi');
      }
    });

    if (filtered.length === 0) {
      this.grid.innerHTML = `<div class="no-results">Không tìm thấy thẻ bài phù hợp với bộ lọc.</div>`;
      return;
    }

    filtered.forEach(card => {
      const cardEl = this.createCardElement(card);
      this.grid.appendChild(cardEl);
      this.attachTilt(cardEl.querySelector(".card-inner-wrapper"));
    });
  }

  createCardElement(card) {
    const isCollected = collection.has(card.id);
    const container = document.createElement("div");
    container.className = `card-item-container ${isCollected ? 'collected' : 'locked'}`;
    container.dataset.id = card.id;

    // Inside dynamic or pre-rendered template
    let cardFaceHTML = "";
    if (card.preRendered) {
      // Direct image display matching the user's crop perfectly
      cardFaceHTML = `
        <div class="card-front-content pre-rendered">
          <img src="${card.image}" alt="${card.name}" class="pre-rendered-img">
        </div>
      `;
    } else {
      // Dynamic HTML/CSS matching the custom vintage design system
      const iconSVG = SVG_ICONS[card.icon] || SVG_ICONS.house;
      cardFaceHTML = `
        <div class="card-front-content dynamic-face rarity-${card.rarity.toLowerCase()}">
          <div class="card-border-gold"></div>
          
          <div class="card-header-bar">
            <div class="rarity-badge">
              <span class="rarity-star">★</span>
              <span class="rarity-letter">${card.rarity}</span>
            </div>
            
            <div class="card-title-banner">
              <span class="title-text">${card.name}</span>
            </div>
            
            <div class="lotus-badge">
              <div class="lotus-inner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8Z"/><path d="M12 7c-1.5 2-2 3.5-2 5.5a2 2 0 0 0 4 0c0-2-.5-3.5-2-5.5Z"/><path d="M12 10.5c-1.5 1-3 2-4.5 2a3 3 0 0 0 3-3.5"/><path d="M12 10.5c1.5 1 3 2 4.5 2a3 3 0 0 0-3-3.5"/></svg>
              </div>
            </div>
          </div>
          
          <div class="card-art-frame">
            <div class="art-arched-container">
              <img src="${card.image}" alt="${card.name}" class="art-img">
            </div>
          </div>
          
          <div class="card-description-box">
            <p class="desc-text">${card.desc}</p>
            <div class="bottom-theme-icon">
              <div class="icon-circle">
                ${iconSVG}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="card-inner-wrapper">
        <div class="card-face card-front">
          ${cardFaceHTML}
          <div class="holo-shimmer"></div>
        </div>
        <div class="card-face card-back">
          <img src="assets/card_back.jpg" alt="Mặt sau thẻ bài" class="card-back-img">
        </div>
      </div>
    `;

    // Interaction on click
    container.addEventListener("click", () => {
      if (isCollected) {
        inspector.open(card);
      } else {
        // Locked card visual alert
        synth.playFlip();
        container.classList.add("shake-effect");
        setTimeout(() => container.classList.remove("shake-effect"), 500);
      }
    });

    return container;
  }

  // 3D Tilt calculation & dynamic shader position
  attachTilt(cardInner) {
    cardInner.addEventListener("mousemove", (e) => {
      const rect = cardInner.getBoundingClientRect();
      const x = e.clientX - rect.left; //x position within the element.
      const y = e.clientY - rect.top;  //y position within the element.
      
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      
      cardInner.style.setProperty("--mx", px);
      cardInner.style.setProperty("--my", py);
      
      // Calculate rotation angles
      const rotX = (py - 50) * -0.3; // max tilt 15deg
      const rotY = (px - 50) * 0.3;
      
      cardInner.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`;
      
      // Update holo shader position
      const shimmer = cardInner.querySelector(".holo-shimmer");
      if (shimmer) {
        shimmer.style.opacity = "0.7";
        shimmer.style.backgroundPosition = `${px}% ${py}%`;
      }
    });

    cardInner.addEventListener("mouseleave", () => {
      cardInner.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
      const shimmer = cardInner.querySelector(".holo-shimmer");
      if (shimmer) {
        shimmer.style.opacity = "0";
      }
    });
  }
}

const album = new AlbumController();


// 5. BOOSTER PACK OPENING (GACHA SYSTEM)
class GachaController {
  constructor() {
    this.screen = document.getElementById("gacha-screen");
    this.albumScreen = document.getElementById("album-screen");
    this.packContainer = document.getElementById("pack-container");
    this.boosterPack = document.getElementById("booster-pack");
    this.ripLine = document.getElementById("rip-line");
    this.cardsRevealContainer = document.getElementById("cards-reveal-container");
    this.actionButtons = document.getElementById("gacha-action-buttons");
    
    this.btnOpenPack = document.getElementById("btn-open-pack");
    this.btnBackAlbum = document.getElementById("btn-back-album");
    this.btnOpenMore = document.getElementById("btn-open-more");
    this.btnRevealBack = document.getElementById("btn-reveal-back");
    
    this.isOpenAnimating = false;
    this.currentPull = [];
  }

  init() {
    this.btnOpenPack.addEventListener("click", () => {
      this.screen.classList.remove("hidden");
      this.albumScreen.classList.add("hidden");
      this.resetPackState();
      synth.playSwoosh();
    });

    this.btnBackAlbum.addEventListener("click", () => {
      this.screen.classList.add("hidden");
      this.albumScreen.classList.remove("hidden");
      album.render();
      synth.playSwoosh();
    });

    this.boosterPack.addEventListener("click", () => {
      if (this.isOpenAnimating) return;
      this.triggerPackOpening();
    });

    this.btnOpenMore.addEventListener("click", () => {
      this.resetPackState();
      this.triggerPackOpening();
    });

    this.btnRevealBack.addEventListener("click", () => {
      this.screen.classList.add("hidden");
      this.albumScreen.classList.remove("hidden");
      album.render();
      synth.playSwoosh();
    });
  }

  resetPackState() {
    this.isOpenAnimating = false;
    this.packContainer.classList.remove("hidden", "torn");
    this.boosterPack.classList.remove("shake-pack", "fade-out");
    this.ripLine.style.transform = "scaleX(0)";
    this.cardsRevealContainer.classList.add("hidden");
    this.cardsRevealContainer.innerHTML = "";
    this.actionButtons.classList.add("hidden");
  }

  // Draw 3 cards based on a probability model
  drawCards() {
    const drawn = [];
    const ssrPool = cardsData.filter(c => c.rarity === "SSR");
    const srPool = cardsData.filter(c => c.rarity === "SR");
    const rPool = cardsData.filter(c => c.rarity === "R");

    for (let i = 0; i < 3; i++) {
      const roll = Math.random() * 100;
      let card = null;

      if (roll < 5) {
        // 5% chance SSR
        card = ssrPool[Math.floor(Math.random() * ssrPool.length)];
      } else if (roll < 30) {
        // 25% chance SR
        card = srPool[Math.floor(Math.random() * srPool.length)];
      } else {
        // 70% chance Common (R)
        card = rPool[Math.floor(Math.random() * rPool.length)];
      }
      drawn.push(card);
    }
    return drawn;
  }

  triggerPackOpening() {
    this.isOpenAnimating = true;
    synth.playTear();
    
    // Add heavy shaking class to the pack
    this.boosterPack.classList.add("shake-pack");

    setTimeout(() => {
      // Draw the cards
      this.currentPull = this.drawCards();
      
      // Save collected cards
      let hasNewRare = false;
      this.currentPull.forEach(card => {
        const isNew = collection.collect(card.id);
        if (isNew && (card.rarity === "SSR" || card.rarity === "SR")) {
          hasNewRare = true;
        }
      });

      // Tear rip animation
      this.boosterPack.classList.remove("shake-pack");
      this.packContainer.classList.add("torn");
      
      // Background glow burst
      const burstGlow = document.createElement("div");
      burstGlow.className = "gacha-burst-glow";
      this.screen.appendChild(burstGlow);
      
      if (hasNewRare) {
        synth.playRareChime();
      }

      setTimeout(() => {
        burstGlow.remove();
        this.boosterPack.classList.add("fade-out");
        
        setTimeout(() => {
          this.packContainer.classList.add("hidden");
          this.revealCards();
        }, 300);
      }, 800);

    }, 1200);
  }

  revealCards() {
    this.cardsRevealContainer.classList.remove("hidden");
    this.cardsRevealContainer.innerHTML = "";

    this.currentPull.forEach((card, index) => {
      const cardWrapper = document.createElement("div");
      cardWrapper.className = "gacha-reveal-card-wrapper locked-reveal";
      cardWrapper.style.animationDelay = `${index * 0.3}s`;
      
      let cardHTML = "";
      if (card.preRendered) {
        cardHTML = `
          <div class="card-front-content pre-rendered">
            <img src="${card.image}" alt="${card.name}" class="pre-rendered-img">
          </div>
        `;
      } else {
        const iconSVG = SVG_ICONS[card.icon] || SVG_ICONS.house;
        cardHTML = `
          <div class="card-front-content dynamic-face rarity-${card.rarity.toLowerCase()}">
            <div class="card-border-gold"></div>
            <div class="card-header-bar">
              <div class="rarity-badge">
                <span class="rarity-star">★</span>
                <span class="rarity-letter">${card.rarity}</span>
              </div>
              <div class="card-title-banner">
                <span class="title-text">${card.name}</span>
              </div>
              <div class="lotus-badge">
                <div class="lotus-inner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8Z"/><path d="M12 7c-1.5 2-2 3.5-2 5.5a2 2 0 0 0 4 0c0-2-.5-3.5-2-5.5Z"/><path d="M12 10.5c-1.5 1-3 2-4.5 2a3 3 0 0 0 3-3.5"/><path d="M12 10.5c1.5 1 3 2 4.5 2a3 3 0 0 0-3-3.5"/></svg>
                </div>
              </div>
            </div>
            <div class="card-art-frame">
              <div class="art-arched-container">
                <img src="${card.image}" alt="${card.name}" class="art-img">
              </div>
            </div>
            <div class="card-description-box">
              <p class="desc-text">${card.desc}</p>
              <div class="bottom-theme-icon">
                <div class="icon-circle">
                  ${iconSVG}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      cardWrapper.innerHTML = `
        <div class="reveal-card-inner">
          <div class="card-face card-front">
            ${cardHTML}
            <div class="holo-shimmer"></div>
            <div class="new-tag">MỚI!</div>
          </div>
          <div class="card-face card-back">
            <img src="assets/card_back.jpg" alt="Mặt sau thẻ bài" class="card-back-img">
            <div class="tap-reveal-hint">LẬT MỞ</div>
          </div>
        </div>
      `;

      cardWrapper.addEventListener("click", () => {
        if (cardWrapper.classList.contains("locked-reveal")) {
          synth.playFlip();
          cardWrapper.classList.remove("locked-reveal");
          cardWrapper.classList.add("revealed");
          
          // Sparkle trigger
          this.triggerSparkles(cardWrapper, card.rarity);
          
          if (card.rarity === "SSR" || card.rarity === "SR") {
            synth.playRareChime();
          }

          // Check if all cards have been revealed to show actions
          const unrevealed = this.cardsRevealContainer.querySelectorAll(".locked-reveal");
          if (unrevealed.length === 0) {
            setTimeout(() => {
              this.actionButtons.classList.remove("hidden");
            }, 600);
          }
        }
      });

      this.cardsRevealContainer.appendChild(cardWrapper);
      album.attachTilt(cardWrapper.querySelector(".reveal-card-inner"));
    });
  }

  triggerSparkles(element, rarity) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    let count = 20;
    let colors = ["#d4af37", "#ffffff", "#c0c0c0"];
    if (rarity === "SSR") {
      count = 45;
      colors = ["#ffd700", "#ff4500", "#00ffff", "#ff00ff", "#ffffff"];
    } else if (rarity === "SR") {
      count = 30;
      colors = ["#00ffff", "#c0c0c0", "#7df9ff", "#ffffff"];
    }

    for (let i = 0; i < count; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle-particle";
      sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      sparkle.style.left = `${x}px`;
      sparkle.style.top = `${y}px`;
      
      const angle = Math.random() * Math.PI * 2;
      const velocity = 2 + Math.random() * 8;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity;
      
      document.body.appendChild(sparkle);
      
      let px = x;
      let py = y;
      let opacity = 1;
      
      const animate = () => {
        px += vx;
        py += vy + 0.1; // gravity
        opacity -= 0.02;
        sparkle.style.left = `${px}px`;
        sparkle.style.top = `${py}px`;
        sparkle.style.opacity = opacity;
        
        if (opacity > 0) {
          requestAnimationFrame(animate);
        } else {
          sparkle.remove();
        }
      };
      
      requestAnimationFrame(animate);
    }
  }
}

const gacha = new GachaController();


// 6. CARD INSPECTOR MODAL & INTERACTIVE QUIZ
class CardInspector {
  constructor() {
    this.modal = document.getElementById("inspect-modal");
    this.closeBtn = document.getElementById("modal-close-btn");
    
    this.cardRenderArea = document.getElementById("inspect-card-render-area");
    this.infoTitle = document.getElementById("inspect-title");
    this.infoRarity = document.getElementById("inspect-rarity");
    this.infoYear = document.getElementById("inspect-year");
    this.infoDesc = document.getElementById("inspect-desc");
    this.infoTrivia = document.getElementById("inspect-trivia");
    this.infoQuote = document.getElementById("inspect-quote");
    
    this.btnFlip = document.getElementById("inspect-btn-flip");
    this.btnShare = document.getElementById("inspect-btn-share");
    
    // Quiz components
    this.quizContainer = document.getElementById("quiz-container");
    this.quizQuestion = document.getElementById("quiz-question");
    this.quizAnswers = document.getElementById("quiz-answers-grid");
    this.quizResult = document.getElementById("quiz-result");

    this.currentCard = null;
    this.isFlipped = false;
  }

  init() {
    this.closeBtn.addEventListener("click", () => this.close());
    
    // Close modal on background click
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    });

    this.btnFlip.addEventListener("click", () => this.toggleFlip());

    this.btnShare.addEventListener("click", () => {
      // Copy current URL containing scan query as sharing link!
      const shareUrl = window.location.origin + window.location.pathname + `?scan=${this.currentCard.id}`;
      navigator.clipboard.writeText(shareUrl);
      const originalText = this.btnShare.innerHTML;
      this.btnShare.innerHTML = `<span>Đã sao chép liên kết quét!</span>`;
      synth.playRareChime();
      setTimeout(() => {
        this.btnShare.innerHTML = originalText;
      }, 1800);
    });
  }

  open(card) {
    this.currentCard = card;
    this.isFlipped = false;
    synth.playFlip();

    // Populate large Card details
    this.infoTitle.textContent = card.name;
    this.infoRarity.textContent = `HẠNG: ${card.rarity}`;
    this.infoRarity.className = `stat-rarity rarity-${card.rarity.toLowerCase()}`;
    this.infoYear.textContent = `NĂM / MỐC: ${card.year}`;
    this.infoDesc.textContent = card.desc;
    this.infoTrivia.textContent = card.trivia || "Mốc son lịch sử hào hùng, kết tinh từ ý chí cứu nước của Người.";
    this.infoQuote.textContent = card.quote ? `“${card.quote}”` : "“Nước độc lập thì dân mới có tự do.”";

    // Setup interactive card preview
    this.cardRenderArea.innerHTML = "";
    
    const wrapper = document.createElement("div");
    wrapper.className = "inspect-card-inner-wrapper";
    
    let cardHTML = "";
    if (card.preRendered) {
      cardHTML = `
        <div class="card-front-content pre-rendered">
          <img src="${card.image}" alt="${card.name}" class="pre-rendered-img">
        </div>
      `;
    } else {
      const iconSVG = SVG_ICONS[card.icon] || SVG_ICONS.house;
      cardHTML = `
        <div class="card-front-content dynamic-face rarity-${card.rarity.toLowerCase()}">
          <div class="card-border-gold"></div>
          <div class="card-header-bar">
            <div class="rarity-badge">
              <span class="rarity-star">★</span>
              <span class="rarity-letter">${card.rarity}</span>
            </div>
            <div class="card-title-banner">
              <span class="title-text">${card.name}</span>
            </div>
            <div class="lotus-badge">
              <div class="lotus-inner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8Z"/><path d="M12 7c-1.5 2-2 3.5-2 5.5a2 2 0 0 0 4 0c0-2-.5-3.5-2-5.5Z"/><path d="M12 10.5c-1.5 1-3 2-4.5 2a3 3 0 0 0 3-3.5"/><path d="M12 10.5c1.5 1 3 2 4.5 2a3 3 0 0 0-3-3.5"/></svg>
              </div>
            </div>
          </div>
          <div class="card-art-frame">
            <div class="art-arched-container">
              <img src="${card.image}" alt="${card.name}" class="art-img">
            </div>
          </div>
          <div class="card-description-box">
            <p class="desc-text">${card.desc}</p>
            <div class="bottom-theme-icon">
              <div class="icon-circle">
                ${iconSVG}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Dynamic QR Code link creation
    const scanUrl = window.location.origin + window.location.pathname + `?scan=${card.id}`;
    const qrImgSrc = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(shareableGitUrl(card.id))}&color=d4af37&bgcolor=180808`;

    wrapper.innerHTML = `
      <div class="card-face card-front">
        ${cardHTML}
        <div class="holo-shimmer"></div>
      </div>
      <div class="card-face card-back">
        <img src="assets/card_back.jpg" alt="Mặt sau thẻ bài" class="card-back-img">
        <div class="inspect-qr-overlay">
          <div class="inspect-qr-frame">
            <img class="inspect-qr-code" src="${qrImgSrc}" alt="QR code để quét nhận thẻ bài">
          </div>
          <span class="inspect-qr-title">QUÉT THU THẬP THẺ VẬT LÝ</span>
        </div>
      </div>
    `;

    this.cardRenderArea.appendChild(wrapper);
    album.attachTilt(wrapper);

    // Load Quiz
    this.loadQuiz(card);

    this.modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  close() {
    synth.playSwoosh();
    this.modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  toggleFlip() {
    synth.playFlip();
    const wrapper = this.cardRenderArea.querySelector(".inspect-card-inner-wrapper");
    if (wrapper) {
      this.isFlipped = !this.isFlipped;
      if (this.isFlipped) {
        wrapper.classList.add("flipped");
      } else {
        wrapper.classList.remove("flipped");
      }
    }
  }

  loadQuiz(card) {
    this.quizResult.classList.add("hidden");
    this.quizAnswers.innerHTML = "";

    const quiz = card.quiz || {
      question: "Chủ tịch Hồ Chí Minh sinh năm bao nhiêu?",
      options: ["1890", "1911", "1945", "1969"],
      answer: 0
    };

    this.quizQuestion.textContent = quiz.question;

    quiz.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65 + idx)}</span> <span class="opt-text">${opt}</span>`;
      
      btn.addEventListener("click", () => {
        const btns = this.quizAnswers.querySelectorAll(".quiz-opt-btn");
        btns.forEach(b => b.disabled = true);
        
        if (idx === quiz.answer) {
          btn.classList.add("correct");
          this.quizResult.className = "quiz-result-msg correct";
          this.quizResult.textContent = "Chính xác! Bạn đã hiểu rất rõ về lịch sử đấu tranh cách mạng của Người.";
          synth.playRareChime();
        } else {
          btn.classList.add("wrong");
          btns[quiz.answer].classList.add("correct");
          this.quizResult.className = "quiz-result-msg wrong";
          this.quizResult.textContent = "Rất tiếc, câu trả lời chưa chính xác. Hãy lật mặt sau thẻ bài để xem thêm phần Lịch sử và Đọc thêm!";
          synth.playFlip();
        }
        this.quizResult.classList.remove("hidden");
      });

      this.quizAnswers.appendChild(btn);
    });
  }
}

const inspector = new CardInspector();


// Helper to generate dynamic correct Git URL for QR Code even when deployed on GitHub Pages
function shareableGitUrl(cardId) {
  let origin = window.location.origin;
  let path = window.location.pathname;
  // If local static file opening
  if (origin === 'null' || !origin.startsWith('http')) {
    return `https://1d3n.github.io/HCM_landingpage/?scan=${cardId}`;
  }
  return origin + path + `?scan=${cardId}`;
}


// 7. PHYGITAL DYNAMIC QR SCAN DETECTOR
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "phygital-toast";
  toast.innerHTML = `
    <div class="toast-glow"></div>
    <div class="toast-content">
      <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span>${message}</span>
    </div>
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 100);
  
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 500);
  }, 4500);
}

function triggerCenterSparkles(rarity) {
  const x = window.innerWidth / 2;
  const y = window.innerHeight / 2;
  // Simulates box coordinates at the center of viewport
  gacha.triggerSparkles({
    getBoundingClientRect: () => ({
      left: x - 5,
      top: y - 5,
      width: 10,
      height: 10
    })
  }, rarity);
}

function detectScanParameter() {
  const urlParams = new URLSearchParams(window.location.search);
  const scanIdStr = urlParams.get('scan');
  
  if (scanIdStr) {
    const cardId = parseInt(scanIdStr);
    const card = cardsData.find(c => c.id === cardId);
    
    if (card) {
      // 1. Collect card locally
      const isNew = collection.collect(cardId);
      
      // 2. Play transition chiming slightly later for screen load
      setTimeout(() => {
        // Wake sound context
        synth.init();
        
        // Show congratulations floating toast alert
        showToast(isNew 
          ? `🎉 Đã quét QR! Nhận thành công thẻ "${card.name}" vào Bộ sưu tập số.`
          : `⚡ Thẻ "${card.name}" đã được thu thập từ trước trong Bộ sưu tập.`
        );
        
        // Open card details immediately
        inspector.open(card);
        
        // Burst stars at the viewport center
        triggerCenterSparkles(card.rarity);
        if (card.rarity === "SSR" || card.rarity === "SR") {
          synth.playRareChime();
        } else {
          synth.playFlip();
        }

        // Clean up URL search parameter so reloading won't trigger scan again
        const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
        window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
      }, 1000);
    }
  }
}


// 8. INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  // Clear any loading indicator
  const loader = document.getElementById("global-loader");
  if (loader) {
    loader.classList.add("fade-out");
    setTimeout(() => loader.remove(), 500);
  }

  // Initialize subsystems
  album.init();
  gacha.init();
  inspector.init();
  
  // Real-time scan detection from physical QR code
  detectScanParameter();

  // Gentle wake synthesized sound on click to start Audio Context
  document.body.addEventListener("click", () => {
    synth.init();
  }, { once: true });
});
